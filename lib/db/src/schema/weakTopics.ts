import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const weakTopicsTable = pgTable("weak_topics", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(),
  subject: text("subject").notNull(),
  topic: text("topic").notNull(),
  status: text("status").notNull().default("pending"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertWeakTopicSchema = createInsertSchema(weakTopicsTable).omit({
  id: true,
  createdAt: true,
});
export type InsertWeakTopic = z.infer<typeof insertWeakTopicSchema>;
export type WeakTopic = typeof weakTopicsTable.$inferSelect;
