import { pgTable, serial, text, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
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
  boothWebsite: text("booth_website"),
  boothLogoPath: text("booth_logo_path"),
  workshopTitle: text("workshop_title"),
  workshopDescription: text("workshop_description"),
  workshopSpeakerBio: text("workshop_speaker_bio"),
  workshopPreviousPresentations: text("workshop_previous_presentations"),
  workshopPhotoPath: text("workshop_photo_path"),
  hackathonTeamName: text("hackathon_team_name"),
  hackathonTeamMembers: text("hackathon_team_members"),
  hackathonProblemArea: text("hackathon_problem_area"),
  hackathonCountry: text("hackathon_country"),
  partnerOrgName: text("partner_org_name"),
  partnerAlignment: text("partner_alignment"),
  partnerSupport: text("partner_support"),
  partnerLink: text("partner_link"),
  partnerLogoPath: text("partner_logo_path"),
  pitchStartupName: text("pitch_startup_name"),
  pitchStage: text("pitch_stage"),
  pitchDescription: text("pitch_description"),
  pitchWebsite: text("pitch_website"),
  pitchAlignment: text("pitch_alignment"),
  pitchLogoPath: text("pitch_logo_path"),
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
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertRegistrationSchema = createInsertSchema(registrationsTable).omit({
  id: true,
  createdAt: true,
  status: true,
  notes: true,
});

export type InsertRegistration = z.infer<typeof insertRegistrationSchema>;
export type Registration = typeof registrationsTable.$inferSelect;
