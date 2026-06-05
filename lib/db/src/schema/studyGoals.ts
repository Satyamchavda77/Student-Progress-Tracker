import { pgTable, text, serial, real, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const studyGoalsTable = pgTable("study_goals", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull().unique(),
  targetHoursPerDay: real("target_hours_per_day").notNull().default(6),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertStudyGoalSchema = createInsertSchema(studyGoalsTable).omit({
  id: true,
  updatedAt: true,
});
export type InsertStudyGoal = z.infer<typeof insertStudyGoalSchema>;
export type StudyGoal = typeof studyGoalsTable.$inferSelect;
