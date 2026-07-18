import { Router } from "express";
import { z } from "zod/v4";
import { sql, eq } from "drizzle-orm";
import { db, registrationsTable, sponsorshipsTable } from "@workspace/db";
import { getUncachableStripeClient } from "../lib/stripeClient";
import { createRateLimiter } from "../lib/rateLimit";
import { requireAdmin } from "../middlewares/adminAuth";

const router = Router();

const checkoutLimiter = createRateLimiter(15 * 60 * 1000, 20);

// Public: list ticket products with prices (synced from Stripe into the stripe schema)
router.get("/stripe/ticket-products", async (_req, res) => {
  const result = await db.execute(sql`
    SELECT
      p.id AS product_id,
      p.name,
      p.description,
      p.metadata,
      pr.id AS price_id,
      pr.unit_amount,
      pr.currency
    FROM stripe.products p
    JOIN stripe.prices pr ON pr.product = p.id AND pr.active = true
    WHERE p.active = true AND p.metadata->>'type' = 'ticket'
    ORDER BY pr.unit_amount ASC
  `);
  return res.json(result.rows);
});

const checkoutSchema = z.object({
  registrationId: z.number().int().positive(),
  priceId: z.string().min(1).max(200),
});

// Public: create a Stripe Checkout session for a pending registration
router.post("/stripe/checkout", async (req, res) => {
  const ip = req.ip ?? "unknown";
  if (checkoutLimiter.isRateLimited(ip)) {
    return res.status(429).json({ error: "Too many requests. Please try again later." });
  }

  const parsed = checkoutSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid data", details: parsed.error.issues });
  }
  const { registrationId, priceId } = parsed.data;

  const [registration] = await db
    .select()
    .from(registrationsTable)
    .where(eq(registrationsTable.id, registrationId));
  if (!registration) {
    return res.status(404).json({ error: "Registration not found" });
  }
  if (registration.paymentStatus === "paid") {
    return res.status(409).json({ error: "This registration is already paid" });
  }

  // Validate the price is a real, active ticket price from the synced Stripe data
  const priceCheck = await db.execute(sql`
    SELECT pr.id, p.name, p.metadata
    FROM stripe.prices pr
    JOIN stripe.products p ON p.id = pr.product
    WHERE pr.id = ${priceId}
      AND pr.active = true
      AND p.active = true
      AND p.metadata->>'type' = 'ticket'
  `);
  const priceRow = priceCheck.rows[0] as { id: string; name: string } | undefined;
  if (!priceRow) {
    return res.status(400).json({ error: "Invalid ticket selection" });
  }

  const baseUrl = `https://${process.env["REPLIT_DOMAINS"]?.split(",")[0]}`;
  const stripe = await getUncachableStripeClient();
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [{ price: priceId, quantity: 1 }],
    customer_email: registration.email,
    metadata: { registrationId: String(registrationId) },
    success_url: `${baseUrl}/register?payment=success&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${baseUrl}/register?payment=cancelled`,
  });

  await db
    .update(registrationsTable)
    .set({ stripeCheckoutSessionId: session.id, ticketTier: priceRow.name })
    .where(eq(registrationsTable.id, registrationId));

  return res.json({ url: session.url });
});

// Public: verify a checkout session after the success redirect
router.get("/stripe/checkout/verify", async (req, res) => {
  const ip = req.ip ?? "unknown";
  if (checkoutLimiter.isRateLimited(ip)) {
    return res.status(429).json({ error: "Too many requests. Please try again later." });
  }

  const sessionId = String(req.query["session_id"] ?? "");
  if (!sessionId || !sessionId.startsWith("cs_")) {
    return res.status(400).json({ error: "Invalid session id" });
  }

  const stripe = await getUncachableStripeClient();
  const session = await stripe.checkout.sessions.retrieve(sessionId);
  const registrationId = Number(session.metadata?.["registrationId"]);

  if (session.payment_status === "paid" && registrationId) {
    await db
      .update(registrationsTable)
      .set({
        paymentStatus: "paid",
        amountPaidCents: session.amount_total ?? null,
        paidAt: new Date(),
      })
      .where(eq(registrationsTable.id, registrationId));
    return res.json({ status: "paid" });
  }

  return res.json({ status: session.payment_status ?? "unknown" });
});

const paymentLinkSchema = z.object({
  amountCents: z.number().int().positive().max(100_000_000),
  description: z.string().max(500).optional(),
});

// Admin: generate a Stripe payment link for an approved sponsorship
router.post("/admin/sponsorships/:id/payment-link", requireAdmin, async (req, res) => {
  const id = Number(req.params["id"]);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "Invalid id" });
  }

  const parsed = paymentLinkSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid data", details: parsed.error.issues });
  }
  const { amountCents, description } = parsed.data;

  const [sponsorship] = await db
    .select()
    .from(sponsorshipsTable)
    .where(eq(sponsorshipsTable.id, id));
  if (!sponsorship) {
    return res.status(404).json({ error: "Sponsorship not found" });
  }
  if (sponsorship.paymentStatus === "paid") {
    return res.status(409).json({ error: "This sponsorship is already paid" });
  }

  const stripe = await getUncachableStripeClient();

  // Find or create the umbrella Sponsorship product
  const existing = await stripe.products.search({
    query: "name:'GovTech Smart Cities 2026 Sponsorship' AND active:'true'",
  });
  const product =
    existing.data[0] ??
    (await stripe.products.create({
      name: "GovTech Smart Cities 2026 Sponsorship",
      description: "Conference sponsorship package",
      metadata: { type: "sponsorship" },
    }));

  const tierLabel = description || `${sponsorship.selectedTier} sponsorship — ${sponsorship.organizationName}`;
  const price = await stripe.prices.create({
    product: product.id,
    unit_amount: amountCents,
    currency: "usd",
    nickname: tierLabel,
    metadata: { sponsorshipId: String(id) },
  });

  const paymentLink = await stripe.paymentLinks.create({
    line_items: [{ price: price.id, quantity: 1 }],
    metadata: { sponsorshipId: String(id) },
  });

  await db
    .update(sponsorshipsTable)
    .set({
      stripePaymentLinkId: paymentLink.id,
      stripePaymentLinkUrl: paymentLink.url,
      invoiceAmountCents: amountCents,
      paymentStatus: "link_sent",
    })
    .where(eq(sponsorshipsTable.id, id));

  return res.json({ url: paymentLink.url, id: paymentLink.id });
});

// Admin: check whether a sponsorship payment link has been paid
router.post("/admin/sponsorships/:id/check-payment", requireAdmin, async (req, res) => {
  const id = Number(req.params["id"]);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "Invalid id" });
  }

  const [sponsorship] = await db
    .select()
    .from(sponsorshipsTable)
    .where(eq(sponsorshipsTable.id, id));
  if (!sponsorship) {
    return res.status(404).json({ error: "Sponsorship not found" });
  }
  if (!sponsorship.stripePaymentLinkId) {
    return res.status(400).json({ error: "No payment link has been generated yet" });
  }
  if (sponsorship.paymentStatus === "paid") {
    return res.json({ status: "paid" });
  }

  const stripe = await getUncachableStripeClient();
  const sessions = await stripe.checkout.sessions.list({
    payment_link: sponsorship.stripePaymentLinkId,
    limit: 20,
  });
  const paidSession = sessions.data.find((s) => s.payment_status === "paid");

  if (paidSession) {
    await db
      .update(sponsorshipsTable)
      .set({
        paymentStatus: "paid",
        amountPaidCents: paidSession.amount_total ?? null,
        paidAt: new Date(),
      })
      .where(eq(sponsorshipsTable.id, id));
    return res.json({ status: "paid" });
  }

  return res.json({ status: sponsorship.paymentStatus });
});

const paymentStatusSchema = z.object({
  paymentStatus: z.enum(["unpaid", "link_sent", "paid", "waived", "refunded"]),
});

// Admin: manual payment status override (e.g. paid by bank transfer)
router.patch("/admin/sponsorships/:id/payment-status", requireAdmin, async (req, res) => {
  const id = Number(req.params["id"]);
  const parsed = paymentStatusSchema.safeParse(req.body);
  if (!Number.isInteger(id) || id <= 0 || !parsed.success) {
    return res.status(400).json({ error: "Invalid data" });
  }
  await db
    .update(sponsorshipsTable)
    .set({
      paymentStatus: parsed.data.paymentStatus,
      paidAt: parsed.data.paymentStatus === "paid" ? new Date() : null,
    })
    .where(eq(sponsorshipsTable.id, id));
  return res.json({ ok: true });
});

router.patch("/admin/registrations/:id/payment-status", requireAdmin, async (req, res) => {
  const id = Number(req.params["id"]);
  const parsed = paymentStatusSchema.safeParse(req.body);
  if (!Number.isInteger(id) || id <= 0 || !parsed.success) {
    return res.status(400).json({ error: "Invalid data" });
  }
  await db
    .update(registrationsTable)
    .set({
      paymentStatus: parsed.data.paymentStatus,
      paidAt: parsed.data.paymentStatus === "paid" ? new Date() : null,
    })
    .where(eq(registrationsTable.id, id));
  return res.json({ ok: true });
});

export default router;
