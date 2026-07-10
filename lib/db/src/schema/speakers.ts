import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const speakerProposalsTable = pgTable("speaker_proposals", {
  id: serial("id").primaryKey(),
  fullName: text("full_name").notNull(),
  email: text("email").notNull(),
  organization: text("organization").notNull(),
  jobTitle: text("job_title").notNull(),
  country: text("country"),
  linkedinUrl: text("linkedin_url"),
  sessionTitle: text("session_title").notNull(),
  sessionFormat: text("session_format").notNull(),
  topicTrack: text("topic_track").notNull(),
  abstract: text("abstract").notNull(),
  speakerBio: text("speaker_bio").notNull(),
  priorSpeaking: text("prior_speaking"),
  status: text("status").notNull().default("pending"),
  notes: text("notes"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const SPEAKER_PROPOSAL_STATUSES = [
  "pending",
  "in-review",
  "accepted",
  "waitlisted",
  "declined",
] as const;

export const insertSpeakerProposalSchema = createInsertSchema(speakerProposalsTable, {
  fullName: z.string().min(1).max(200),
  email: z.email().max(320),
  organization: z.string().min(1).max(200),
  jobTitle: z.string().min(1).max(200),
  country: z.string().max(100).optional(),
  linkedinUrl: z.string().max(500).optional(),
  sessionTitle: z.string().min(1).max(300),
  sessionFormat: z.string().min(1).max(100),
  topicTrack: z.string().min(1).max(100),
  abstract: z.string().min(20).max(5000),
  speakerBio: z.string().min(20).max(3000),
  priorSpeaking: z.string().max(3000).optional(),
}).omit({
  id: true,
  createdAt: true,
  status: true,
  notes: true,
});

export const updateSpeakerProposalStatusSchema = z.object({
  status: z.enum(SPEAKER_PROPOSAL_STATUSES),
  notes: z.string().max(5000).optional(),
});

export type InsertSpeakerProposal = z.infer<typeof insertSpeakerProposalSchema>;
export type SpeakerProposal = typeof speakerProposalsTable.$inferSelect;
