import { pgTable, serial, text, boolean, timestamp, jsonb, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const registrationsTable = pgTable("registrations", {
  id: serial("id").primaryKey(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  organization: text("organization").notNull(),
  jobTitle: text("job_title").notNull(),
  country: text("country").notNull(),
  sector: text("sector").notNull(),
  linkedinUrl: text("linkedin_url"),
  participationType: text("participation_type").notNull(),
  otherParticipation: text("other_participation"),
  boothCompanyName: text("booth_company_name"),
  boothInnovationDescription: text("booth_innovation_description"),
  workshopTitle: text("workshop_title"),
  workshopDescription: text("workshop_description"),
  workshopSpeakerBio: text("workshop_speaker_bio"),
  hackathonTeamName: text("hackathon_team_name"),
  hackathonTeamMembers: text("hackathon_team_members"),
  hackathonProblemArea: text("hackathon_problem_area"),
  volunteerRoles: jsonb("volunteer_roles").$type<string[]>(),
  volunteerAvailability: text("volunteer_availability"),
  interestAreas: jsonb("interest_areas").$type<string[]>().notNull(),
  dietaryRequirements: text("dietary_requirements"),
  accessibilityNeeds: text("accessibility_needs"),
  referralSource: text("referral_source"),
  networkingOptIn: boolean("networking_opt_in").default(true),
  mediaCredential: boolean("media_credential").default(false),
  photoVideoConsent: boolean("photo_video_consent").default(true),
  status: text("status").notNull().default("pending"),
  notes: text("notes"),
  // Payment (Stripe)
  ticketTier: text("ticket_tier"),
  paymentStatus: text("payment_status").notNull().default("unpaid"),
  stripeCheckoutSessionId: text("stripe_checkout_session_id"),
  amountPaidCents: integer("amount_paid_cents"),
  paidAt: timestamp("paid_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertRegistrationSchema = createInsertSchema(registrationsTable).omit({
  id: true,
  createdAt: true,
  status: true,
  notes: true,
  ticketTier: true,
  paymentStatus: true,
  stripeCheckoutSessionId: true,
  amountPaidCents: true,
  paidAt: true,
});

export type InsertRegistration = z.infer<typeof insertRegistrationSchema>;
export type Registration = typeof registrationsTable.$inferSelect;
