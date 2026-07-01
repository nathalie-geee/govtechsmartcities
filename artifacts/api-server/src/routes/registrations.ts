import { Router } from "express";
import { db, registrationsTable, insertRegistrationSchema } from "@workspace/db";
import { desc, eq, count } from "drizzle-orm";
import { requireAdmin } from "../middlewares/adminAuth";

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
  const headers = [
    "id","firstName","lastName","email","phone","organization","jobTitle","country","sector",
    "participationType","interestAreas","dietaryRequirements","accessibilityNeeds",
    "networkingOptIn","mediaCredential","status","createdAt"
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
  res.setHeader("Content-Disposition", "attachment; filename=registrations.csv");
  return res.send(csv);
});

export default router;
