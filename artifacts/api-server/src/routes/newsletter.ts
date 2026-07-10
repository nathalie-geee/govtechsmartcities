import { Router } from "express";
import { db, newsletterSubscribersTable, insertNewsletterSubscriberSchema } from "@workspace/db";
import { desc, getTableColumns } from "drizzle-orm";
import { requireAdmin } from "../middlewares/adminAuth";
import { toCsv } from "../lib/csv";
import { createRateLimiter } from "../lib/rateLimit";

const router = Router();

const subscribeLimiter = createRateLimiter(5 * 60 * 1000, 10);

router.post("/subscribe", async (req, res) => {
  if (subscribeLimiter.isRateLimited(req.ip ?? "unknown")) {
    return res.status(429).json({ error: "Too many requests. Please try again later." });
  }
  const parsed = insertNewsletterSubscriberSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid data", details: parsed.error.issues });
  }
  await db
    .insert(newsletterSubscribersTable)
    .values(parsed.data)
    .onConflictDoNothing({ target: newsletterSubscribersTable.email });
  return res.status(201).json({ message: "Subscribed" });
});

router.get("/admin/subscribers", requireAdmin, async (_req, res) => {
  const rows = await db
    .select()
    .from(newsletterSubscribersTable)
    .orderBy(desc(newsletterSubscribersTable.createdAt));
  return res.json(rows);
});

router.get("/admin/subscribers/export", requireAdmin, async (_req, res) => {
  const rows = await db
    .select()
    .from(newsletterSubscribersTable)
    .orderBy(desc(newsletterSubscribersTable.createdAt));
  const columns = Object.keys(getTableColumns(newsletterSubscribersTable));
  const csv = toCsv(columns, rows as unknown as Record<string, unknown>[]);
  res.setHeader("Content-Type", "text/csv");
  res.setHeader("Content-Disposition", "attachment; filename=subscribers.csv");
  return res.send(csv);
});

export default router;
