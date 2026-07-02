import { Router } from "express";
import { db, registrationsTable, insertRegistrationSchema } from "@workspace/db";
import { desc, eq, getTableColumns } from "drizzle-orm";
import { requireAdmin } from "../middlewares/adminAuth";
import { toCsv } from "../lib/csv";

const router = Router();

router.post("/registrations", async (req, res) => {
  const parsed = insertRegistrationSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid data", details: parsed.error.issues });
  }
  const [row] = await db.insert(registrationsTable).values(parsed.data).returning({ id: registrationsTable.id });
  return res.status(201).json({ id: row.id, message: "Registration received" });
});

router.get("/admin/registrations", requireAdmin, async (req, res) => {
  const rows = await db.select().from(registrationsTable).orderBy(desc(registrationsTable.createdAt));
  return res.json(rows);
});

router.patch("/admin/registrations/:id/status", requireAdmin, async (req, res) => {
  const id = Number(req.params["id"]);
  const { status, notes } = req.body as { status: string; notes?: string };
  await db.update(registrationsTable).set({ status, notes }).where(eq(registrationsTable.id, id));
  return res.json({ ok: true });
});

router.get("/admin/registrations/export", requireAdmin, async (req, res) => {
  const rows = await db.select().from(registrationsTable).orderBy(desc(registrationsTable.createdAt));
  const columns = Object.keys(getTableColumns(registrationsTable));
  const csv = toCsv(columns, rows as unknown as Record<string, unknown>[]);
  res.setHeader("Content-Type", "text/csv");
  res.setHeader("Content-Disposition", "attachment; filename=registrations.csv");
  return res.send(csv);
});

export default router;
