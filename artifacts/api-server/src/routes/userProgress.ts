import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, studySessionsTable, mockTestsTable, weakTopicsTable, userProgressTable } from "@workspace/db";
import { requireAuth } from "../middlewares/requireAuth";
import { computeXp, computeLevel, computeBadges, computeStreak } from "../lib/gamification";

const router: IRouter = Router();

router.get("/user-progress", requireAuth, async (req, res): Promise<void> => {
  const userId = (req as any).userId as string;

  const [sessions, tests, weakTopics, stored] = await Promise.all([
    db.select().from(studySessionsTable).where(eq(studySessionsTable.userId, userId)),
    db.select().from(mockTestsTable).where(eq(mockTestsTable.userId, userId)),
    db.select().from(weakTopicsTable).where(eq(weakTopicsTable.userId, userId)),
    db.select().from(userProgressTable).where(eq(userProgressTable.userId, userId)),
  ]);

  const totalStudyHours = sessions.reduce((s, r) => s + r.durationHours, 0);
  const uniqueDates = [...new Set(sessions.map((s) => s.date))];
  const currentStreak = computeStreak(uniqueDates);
  const storedLongest = stored[0]?.longestStreak ?? 0;
  const longestStreak = Math.max(currentStreak, storedLongest);

  const revisedTopics = weakTopics.filter((t) => t.status === "revised");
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

  // Subject stats
  const subjectStatsMap: Record<string, { totalHours: number; sessionCount: number }> = {};
  for (const s of sessions) {
    if (!subjectStatsMap[s.subject]) subjectStatsMap[s.subject] = { totalHours: 0, sessionCount: 0 };
    subjectStatsMap[s.subject].totalHours += s.durationHours;
    subjectStatsMap[s.subject].sessionCount++;
  }
  const subjectStats = Object.entries(subjectStatsMap).map(([subject, data]) => ({
    subject,
    totalHours: parseFloat(data.totalHours.toFixed(1)),
    sessionCount: data.sessionCount,
    avgSessionHours: parseFloat((data.totalHours / data.sessionCount).toFixed(1)),
    avgMockScore: null as number | null,
  }));

  res.json({ xp, level, xpForNextLevel, xpInCurrentLevel, longestStreak, currentStreak, badges, subjectStats });
});

export default router;
