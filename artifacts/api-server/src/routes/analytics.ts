import { Router, type IRouter } from "express";
import { eq, desc } from "drizzle-orm";
import { db, studySessionsTable, mockTestsTable } from "@workspace/db";
import { requireAuth } from "../middlewares/requireAuth";

const router: IRouter = Router();

router.get("/analytics", requireAuth, async (req, res): Promise<void> => {
  const userId = (req as any).userId as string;

  const [sessions, tests] = await Promise.all([
    db
      .select()
      .from(studySessionsTable)
      .where(eq(studySessionsTable.userId, userId))
      .orderBy(desc(studySessionsTable.date)),
    db
      .select()
      .from(mockTestsTable)
      .where(eq(mockTestsTable.userId, userId))
      .orderBy(mockTestsTable.date),
  ]);

  // Weekly study hours (last 7 days)
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const weeklyMap: Record<string, number> = {};
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toISOString().split("T")[0];
    weeklyMap[key] = 0;
  }
  for (const s of sessions) {
    if (weeklyMap[s.date] !== undefined) {
      weeklyMap[s.date] += s.durationHours;
    }
  }
  const weeklyStudyHours = Object.entries(weeklyMap).map(([date, hours]) => ({
    day: days[new Date(date + "T00:00:00").getDay()],
    hours: parseFloat(hours.toFixed(1)),
  }));

  // Monthly study hours (last 4 weeks)
  const monthlyMap: Record<string, number> = {
    "Week 1": 0,
    "Week 2": 0,
    "Week 3": 0,
    "Week 4": 0,
  };
  const now = new Date();
  for (const s of sessions) {
    const sessionDate = new Date(s.date + "T00:00:00");
    const diffDays = Math.floor((now.getTime() - sessionDate.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays <= 7) monthlyMap["Week 4"] += s.durationHours;
    else if (diffDays <= 14) monthlyMap["Week 3"] += s.durationHours;
    else if (diffDays <= 21) monthlyMap["Week 2"] += s.durationHours;
    else if (diffDays <= 28) monthlyMap["Week 1"] += s.durationHours;
  }
  const monthlyStudyHours = Object.entries(monthlyMap).map(([week, hours]) => ({
    week,
    hours: parseFloat(hours.toFixed(1)),
  }));

  // Mock score trend
  const mockScoreTrend = tests.slice(-20).map((t) => ({
    date: t.date,
    percentage: parseFloat(((t.marksObtained / t.totalMarks) * 100).toFixed(1)),
    testName: t.testName,
  }));

  // Subject distribution
  const subjectMap: Record<string, number> = {};
  for (const s of sessions) {
    subjectMap[s.subject] = (subjectMap[s.subject] || 0) + s.durationHours;
  }
  const subjectDistribution = Object.entries(subjectMap).map(([subject, hours]) => ({
    subject,
    hours: parseFloat(hours.toFixed(1)),
  }));

  res.json({
    weeklyStudyHours,
    monthlyStudyHours,
    mockScoreTrend,
    subjectDistribution,
  });
});

export default router;
