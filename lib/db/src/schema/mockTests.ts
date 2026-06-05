import { pgTable, text, serial, timestamp, real, date } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const mockTestsTable = pgTable("mock_tests", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(),
  testName: text("test_name").notNull(),
  marksObtained: real("marks_obtained").notNull(),
  totalMarks: real("total_marks").notNull(),
  date: date("date", { mode: "string" }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertMockTestSchema = createInsertSchema(mockTestsTable).omit({
  id: true,
  createdAt: true,
});
export type InsertMockTest = z.infer<typeof insertMockTestSchema>;
export type MockTest = typeof mockTestsTable.$inferSelect;
