import { Router } from "express";
import { db, sponsorshipsTable, insertSponsorshipSchema } from "@workspace/db";
import { desc, eq, getTableColumns } from "drizzle-orm";
import { requireAdmin } from "../middlewares/adminAuth";
import { toCsv } from "../lib/csv";

const router = Router();

router.post("/sponsorships", async (req, res) => {
  const parsed = insertSponsorshipSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid data", details: parsed.error.issues });
  }
  const [row] = await db.insert(sponsorshipsTable).values(parsed.data).returning({ id: sponsorshipsTable.id });
  return res.status(201).json({ id: row.id, message: "Sponsorship application received" });
});

router.get("/admin/sponsorships", requireAdmin, async (req, res) => {
  const rows = await db.select().from(sponsorshipsTable).orderBy(desc(sponsorshipsTable.createdAt));
  return res.json(rows);
});

router.patch("/admin/sponsorships/:id/status", requireAdmin, async (req, res) => {
  const id = Number(req.params["id"]);
  const { status, notes } = req.body as { status: string; notes?: string };
  await db.update(sponsorshipsTable).set({ status, notes }).where(eq(sponsorshipsTable.id, id));
  return res.json({ ok: true });
});

router.get("/admin/sponsorships/export", requireAdmin, async (req, res) => {
  const rows = await db.select().from(sponsorshipsTable).orderBy(desc(sponsorshipsTable.createdAt));
  const columns = Object.keys(getTableColumns(sponsorshipsTable));
  const csv = toCsv(columns, rows as unknown as Record<string, unknown>[]);
  res.setHeader("Content-Type", "text/csv");
  res.setHeader("Content-Disposition", "attachment; filename=sponsorships.csv");
  return res.send(csv);
});

export default router;
