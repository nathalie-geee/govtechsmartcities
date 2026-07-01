import { Router } from "express";
import { db, sponsorshipsTable, insertSponsorshipSchema } from "@workspace/db";
import { desc, eq } from "drizzle-orm";
import { requireAdmin } from "../middlewares/adminAuth";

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
  const headers = [
    "id","organizationName","contactName","contactTitle","contactEmail","contactPhone",
    "website","selectedTier","additionalOpportunities","paymentMethod","status","createdAt"
  ];
  const csv = [
    headers.join(","),
    ...rows.map(r => headers.map(h => {
      const val = (r as any)[h];
      const str = Array.isArray(val) ? val.join(";") : String(val ?? "");
      return `"${str.replace(/"/g, '""')}"`;
    }).join(","))
  ].join("\n");
  res.setHeader("Content-Type", "text/csv");
  res.setHeader("Content-Disposition", "attachment; filename=sponsorships.csv");
  return res.send(csv);
});

export default router;
