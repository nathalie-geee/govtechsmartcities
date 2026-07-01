import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const logisticsTable = pgTable("event_logistics", {
  id: serial("id").primaryKey(),
  category: text("category").notNull(),
  title: text("title").notNull(),
  description: text("description"),
  status: text("status").notNull().default("pending"),
  assignedTo: text("assigned_to"),
  dueDate: text("due_date"),
  notes: text("notes"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertLogisticsSchema = createInsertSchema(logisticsTable).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertLogistics = z.infer<typeof insertLogisticsSchema>;
export type Logistics = typeof logisticsTable.$inferSelect;
