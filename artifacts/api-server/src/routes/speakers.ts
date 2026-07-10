import { Router } from "express";
import {
  db,
  speakerProposalsTable,
  insertSpeakerProposalSchema,
  updateSpeakerProposalStatusSchema,
} from "@workspace/db";
import { desc, eq, getTableColumns } from "drizzle-orm";
import { requireAdmin } from "../middlewares/adminAuth";
import { toCsv } from "../lib/csv";
import { createRateLimiter } from "../lib/rateLimit";

const router = Router();

const proposalLimiter = createRateLimiter(10 * 60 * 1000, 5);

router.post("/speaker-proposals", async (req, res) => {
  if (proposalLimiter.isRateLimited(req.ip ?? "unknown")) {
    return res.status(429).json({ error: "Too many requests. Please try again later." });
  }
  const parsed = insertSpeakerProposalSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid data", details: parsed.error.issues });
  }
  const [row] = await db
    .insert(speakerProposalsTable)
    .values(parsed.data)
    .returning({ id: speakerProposalsTable.id });
  return res.status(201).json({ id: row?.id, message: "Proposal received" });
});

router.get("/admin/speaker-proposals", requireAdmin, async (_req, res) => {
  const rows = await db
    .select()
    .from(speakerProposalsTable)
    .orderBy(desc(speakerProposalsTable.createdAt));
  return res.json(rows);
});

router.patch("/admin/speaker-proposals/:id/status", requireAdmin, async (req, res) => {
  const id = Number(req.params["id"]);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "Invalid id" });
  }
  const parsed = updateSpeakerProposalStatusSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid data", details: parsed.error.issues });
  }
  const [row] = await db
    .update(speakerProposalsTable)
    .set({ status: parsed.data.status, notes: parsed.data.notes })
    .where(eq(speakerProposalsTable.id, id))
    .returning({ id: speakerProposalsTable.id });
  if (!row) {
    return res.status(404).json({ error: "Proposal not found" });
  }
  return res.json({ ok: true });
});

router.get("/admin/speaker-proposals/export", requireAdmin, async (_req, res) => {
  const rows = await db
    .select()
    .from(speakerProposalsTable)
    .orderBy(desc(speakerProposalsTable.createdAt));
  const columns = Object.keys(getTableColumns(speakerProposalsTable));
  const csv = toCsv(columns, rows as unknown as Record<string, unknown>[]);
  res.setHeader("Content-Type", "text/csv");
  res.setHeader("Content-Disposition", "attachment; filename=speaker-proposals.csv");
  return res.send(csv);
});

export default router;
