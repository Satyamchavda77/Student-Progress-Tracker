import { Router, type IRouter } from "express";
import { eq, sum, count, and } from "drizzle-orm";
import { db, studySessionsTable, mockTestsTable, weakTopicsTable, studyGoalsTable, userProgressTable } from "@workspace/db";
import { requireAuth } from "../middlewares/requireAuth";
import { computeXp, computeLevel, computeBadges, computeStreak } from "../lib/gamification";

const router: IRouter = Router();

router.get("/dashboard-stats", requireAuth, async (req, res): Promise<void> => {
  const userId = (req as any).userId as string;
  const today = new Date().toISOString().split("T")[0];

  const [sessions, tests, weakTopics, goal, progress] = await Promise.all([
    db.select().from(studySessionsTable).where(eq(studySessionsTable.userId, userId)),
    db.select().from(mockTestsTable).where(eq(mockTestsTable.userId, userId)),
    db.select().from(weakTopicsTable).where(eq(weakTopicsTable.userId, userId)),
    db.select().from(studyGoalsTable).where(eq(studyGoalsTable.userId, userId)),
    db.select().from(userProgressTable).where(eq(userProgressTable.userId, userId)),
  ]);

  const totalStudyHours = sessions.reduce((s, r) => s + r.durationHours, 0);
  const uniqueDates = [...new Set(sessions.map((s) => s.date))];
  const currentStreak = computeStreak(uniqueDates);

  // Update longest streak in DB if current > stored
  const storedLongest = progress[0]?.longestStreak ?? 0;
  const longestStreak = Math.max(currentStreak, storedLongest);
  if (longestStreak > storedLongest) {
    await db
      .insert(userProgressTable)
      .values({ userId, longestStreak })
      .onConflictDoUpdate({ target: userProgressTable.userId, set: { longestStreak, updatedAt: new Date() } });
  }

  const revisedTopics = weakTopics.filter((t) => t.status === "revised");
  const pendingTopics = weakTopics.filter((t) => t.status === "pending");
  const bestMockScore = tests.length > 0
    ? Math.max(...tests.map((t) => (t.marksObtained / t.totalMarks) * 100))
    : 0;

  const xp = computeXp({
    totalStudyHours,
    totalMockTests: tests.length,
    revisedTopicsCount: revisedTopics.length,
    currentStreak,
  });
  const { level, xpForNextLevel, xpInCurrentLevel } = computeLevel(xp);

  const badges = computeBadges({
    totalStudyHours,
    totalSessions: sessions.length,
    currentStreak,
    longestStreak,
    totalMockTests: tests.length,
    bestMockScore,
    revisedTopicsCount: revisedTopics.length,
    totalWeakTopics: weakTopics.length,
  });

  // Today's progress
  const todaySessions = sessions.filter((s) => s.date === today);
  const todayHours = todaySessions.reduce((s, r) => s + r.durationHours, 0);
  const targetHoursPerDay = goal[0]?.targetHoursPerDay ?? 6;

  // Due for review count
  const dueForReviewCount = weakTopics.filter((t) => {
    if (t.status === "revised") return false;
    if (!t.nextReviewDate) return true;
    return t.nextReviewDate <= today;
  }).length;

  res.json({
    totalStudyHours: parseFloat(totalStudyHours.toFixed(1)),
    currentStreak,
    longestStreak,
    totalMockTests: tests.length,
    weakTopicsCount: pendingTopics.length,
    xp,
    level,
    xpForNextLevel,
    xpInCurrentLevel,
    todayHours: parseFloat(todayHours.toFixed(1)),
    targetHoursPerDay,
    todaySessions: todaySessions.length,
    dueForReviewCount,
    badges,
  });
});

export default router;
