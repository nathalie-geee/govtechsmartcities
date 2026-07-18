import { pgTable, serial, text, boolean, timestamp, jsonb, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const sponsorshipsTable = pgTable("sponsorship_applications", {
  id: serial("id").primaryKey(),
  // Organization
  organizationName: text("organization_name").notNull(),
  website: text("website"),
  industry: text("industry"),
  hqLocation: text("hq_location"),
  companyDescription: text("company_description"),
  // Primary contact
  contactName: text("contact_name").notNull(),
  contactTitle: text("contact_title").notNull(),
  contactEmail: text("contact_email").notNull(),
  contactPhone: text("contact_phone").notNull(),
  mailingAddress: text("mailing_address"),
  // Sponsorship selection
  selectedTier: text("selected_tier").notNull(),
  customAmount: text("custom_amount"),
  additionalOpportunities: jsonb("additional_opportunities").$type<string[]>(),
  strategicPartnerDetails: text("strategic_partner_details"),
  customPackageDetails: text("custom_package_details"),
  // Branding
  linkedinUrl: text("linkedin_url"),
  socialMediaHandles: text("social_media_handles"),
  preferredCompanyDescription: text("preferred_company_description"),
  logoObjectPath: text("logo_object_path"),
  logoFileName: text("logo_file_name"),
  guidelinesObjectPath: text("guidelines_object_path"),
  guidelinesFileName: text("guidelines_file_name"),
  // Attendees & coordination contacts
  primaryAttendeeNames: text("primary_attendee_names"),
  vipReceptionAttendees: text("vip_reception_attendees"),
  boothContact: text("booth_contact"),
  marketingContact: text("marketing_contact"),
  financeContact: text("finance_contact"),
  // Payment / billing
  paymentMethod: text("payment_method"),
  apContactName: text("ap_contact_name"),
  apContactEmail: text("ap_contact_email"),
  apContactPhone: text("ap_contact_phone"),
  poNumber: text("po_number"),
  billingOrganization: text("billing_organization"),
  billingAddress: text("billing_address"),
  billingCity: text("billing_city"),
  billingState: text("billing_state"),
  billingZip: text("billing_zip"),
  billingCountry: text("billing_country"),
  // Agreement
  authorizedRepName: text("authorized_rep_name"),
  authorizedRepTitle: text("authorized_rep_title"),
  authorizedRepCompany: text("authorized_rep_company"),
  agreementDate: text("agreement_date"),
  digitalInitial: text("digital_initial"),
  certificationCheck: boolean("certification_check").default(false),
  // Admin
  status: text("status").notNull().default("pending"),
  notes: text("notes"),
  // Payment (Stripe)
  paymentStatus: text("payment_status").notNull().default("unpaid"),
  stripePaymentLinkId: text("stripe_payment_link_id"),
  stripePaymentLinkUrl: text("stripe_payment_link_url"),
  invoiceAmountCents: integer("invoice_amount_cents"),
  amountPaidCents: integer("amount_paid_cents"),
  paidAt: timestamp("paid_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertSponsorshipSchema = createInsertSchema(sponsorshipsTable).omit({
  id: true,
  createdAt: true,
  status: true,
  notes: true,
  paymentStatus: true,
  stripePaymentLinkId: true,
  stripePaymentLinkUrl: true,
  invoiceAmountCents: true,
  amountPaidCents: true,
  paidAt: true,
});

export type InsertSponsorship = z.infer<typeof insertSponsorshipSchema>;
export type Sponsorship = typeof sponsorshipsTable.$inferSelect;
