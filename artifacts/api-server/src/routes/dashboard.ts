import { Router, type IRouter } from "express";
import { eq, sum, count, and, gte } from "drizzle-orm";
import { db, studySessionsTable, mockTestsTable, weakTopicsTable } from "@workspace/db";
import { requireAuth } from "../middlewares/requireAuth";

const router: IRouter = Router();

router.get("/dashboard-stats", requireAuth, async (req, res): Promise<void> => {
  const userId = (req as any).userId as string;

  const [studyHoursResult] = await db
    .select({ total: sum(studySessionsTable.durationHours) })
    .from(studySessionsTable)
    .where(eq(studySessionsTable.userId, userId));

  const [mockTestsResult] = await db
    .select({ total: count() })
    .from(mockTestsTable)
    .where(eq(mockTestsTable.userId, userId));

  const [weakTopicsResult] = await db
    .select({ total: count() })
    .from(weakTopicsTable)
    .where(and(
      eq(weakTopicsTable.userId, userId),
      eq(weakTopicsTable.status, "pending"),
    ));

  // Calculate streak: count consecutive days with at least one study session (up to today)
  const sessions = await db
    .select({ date: studySessionsTable.date })
    .from(studySessionsTable)
    .where(eq(studySessionsTable.userId, userId))
    .orderBy(studySessionsTable.date);

  const uniqueDates = [...new Set(sessions.map((s) => s.date))].sort().reverse();
  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 0; i < uniqueDates.length; i++) {
    const sessionDate = new Date(uniqueDates[i]);
    sessionDate.setHours(0, 0, 0, 0);
    const expected = new Date(today);
    expected.setDate(today.getDate() - i);
    expected.setHours(0, 0, 0, 0);
    if (sessionDate.getTime() === expected.getTime()) {
      streak++;
    } else {
      break;
    }
  }

  res.json({
    totalStudyHours: parseFloat((Number(studyHoursResult.total) || 0).toFixed(1)),
    currentStreak: streak,
    totalMockTests: Number(mockTestsResult.total) || 0,
    weakTopicsCount: Number(weakTopicsResult.total) || 0,
  });
});

export default router;
