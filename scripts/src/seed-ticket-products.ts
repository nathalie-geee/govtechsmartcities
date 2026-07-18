import { getUncachableStripeClient } from "./stripeClient";

/**
 * Creates the ticket products and prices in Stripe.
 * Idempotent: skips any product that already exists.
 *
 * NOTE: amounts are PLACEHOLDERS until the committee finalizes pricing.
 * To change a price later: create a new price in the Stripe Dashboard (or
 * rerun a modified script) and archive the old one — never edit amounts in the DB.
 *
 * Run with: pnpm --filter @workspace/scripts exec tsx src/seed-ticket-products.ts
 */

const TICKETS: { name: string; description: string; amountCents: number; tier: string }[] = [
  {
    name: "Student / Academic",
    description: "Full-day access for students and academic researchers (valid ID required at check-in).",
    amountCents: 19900,
    tier: "student",
  },
  {
    name: "Government / Non-Profit",
    description: "Full-day access for public sector and non-profit professionals.",
    amountCents: 49900,
    tier: "government",
  },
  {
    name: "Standard Delegate",
    description: "Full-day access to all keynotes, sessions, and networking.",
    amountCents: 89900,
    tier: "standard",
  },
  {
    name: "VIP / Premium",
    description: "Full-day access plus VIP reception, reserved seating, and speaker networking.",
    amountCents: 149900,
    tier: "vip",
  },
];

async function main() {
  const stripe = await getUncachableStripeClient();

  for (const ticket of TICKETS) {
    const existing = await stripe.products.search({
      query: `name:'${ticket.name}' AND active:'true'`,
    });
    if (existing.data.length > 0) {
      console.log(`Skipping (exists): ${ticket.name} (${existing.data[0]!.id})`);
      continue;
    }

    const product = await stripe.products.create({
      name: ticket.name,
      description: ticket.description,
      metadata: { type: "ticket", tier: ticket.tier, placeholder_pricing: "true" },
    });
    const price = await stripe.prices.create({
      product: product.id,
      unit_amount: ticket.amountCents,
      currency: "usd",
    });
    console.log(`Created: ${ticket.name} — $${(ticket.amountCents / 100).toFixed(2)} (${product.id} / ${price.id})`);
  }

  console.log("Done. Webhooks/backfill will sync these into the database.");
}

main().catch((err) => {
  console.error("Seed failed:", err.message);
  process.exit(1);
});
