import { Router } from "express";
import { db, registrationsTable, sponsorshipsTable, logisticsTable, insertLogisticsSchema, speakerProposalsTable, newsletterSubscribersTable } from "@workspace/db";
import { desc, eq, count, sql } from "drizzle-orm";
import { requireAdmin } from "../middlewares/adminAuth";

const router = Router();

router.post("/admin/login", async (req, res) => {
  const { password } = req.body as { password?: string };
  const adminPassword = process.env["ADMIN_PASSWORD"];
  if (!adminPassword) {
    return res.status(500).json({ error: "ADMIN_PASSWORD not configured" });
  }
  if (password !== adminPassword) {
    return res.status(401).json({ error: "Invalid password" });
  }
  (req.session as any).isAdmin = true;
  return res.json({ ok: true });
});

router.post("/admin/logout", (req, res) => {
  req.session.destroy(() => {
    res.json({ ok: true });
  });
});

router.get("/admin/me", (req, res) => {
  const session = req.session as any;
  if (session?.isAdmin === true) {
    return res.json({ isAdmin: true });
  }
  return res.status(401).json({ error: "Not authenticated" });
});

router.get("/admin/stats", requireAdmin, async (req, res) => {
  const [regCount] = await db.select({ count: count() }).from(registrationsTable);
  const [sponsorCount] = await db.select({ count: count() }).from(sponsorshipsTable);
  const [logCount] = await db.select({ count: count() }).from(logisticsTable);
  const [speakerCount] = await db.select({ count: count() }).from(speakerProposalsTable);
  const [subscriberCount] = await db.select({ count: count() }).from(newsletterSubscribersTable);

  const byParticipation = await db
    .select({ type: registrationsTable.participationType, count: count() })
    .from(registrationsTable)
    .groupBy(registrationsTable.participationType);

  const byTier = await db
    .select({ tier: sponsorshipsTable.selectedTier, count: count() })
    .from(sponsorshipsTable)
    .groupBy(sponsorshipsTable.selectedTier);

  const recentRegs = await db
    .select()
    .from(registrationsTable)
    .orderBy(desc(registrationsTable.createdAt))
    .limit(5);

  return res.json({
    registrations: regCount?.count ?? 0,
    sponsorships: sponsorCount?.count ?? 0,
    logistics: logCount?.count ?? 0,
    speakerProposals: speakerCount?.count ?? 0,
    subscribers: subscriberCount?.count ?? 0,
    byParticipation,
    byTier,
    recentRegistrations: recentRegs,
  });
});

router.get("/admin/logistics", requireAdmin, async (req, res) => {
  const rows = await db.select().from(logisticsTable).orderBy(logisticsTable.category, desc(logisticsTable.createdAt));
  return res.json(rows);
});

router.post("/admin/logistics", requireAdmin, async (req, res) => {
  const parsed = insertLogisticsSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid data", details: parsed.error.issues });
  }
  const [row] = await db.insert(logisticsTable).values(parsed.data).returning();
  return res.status(201).json(row);
});

router.patch("/admin/logistics/:id", requireAdmin, async (req, res) => {
  const id = Number(req.params["id"]);
  const { title, description, status, assignedTo, dueDate, notes, category } = req.body as any;
  await db
    .update(logisticsTable)
    .set({ title, description, status, assignedTo, dueDate, notes, category, updatedAt: sql`now()` })
    .where(eq(logisticsTable.id, id));
  return res.json({ ok: true });
});

router.delete("/admin/logistics/:id", requireAdmin, async (req, res) => {
  const id = Number(req.params["id"]);
  await db.delete(logisticsTable).where(eq(logisticsTable.id, id));
  return res.json({ ok: true });
});

export default router;
