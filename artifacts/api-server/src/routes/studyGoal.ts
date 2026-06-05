import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, studyGoalsTable } from "@workspace/db";
import { UpsertStudyGoalBody } from "@workspace/api-zod";
import { requireAuth } from "../middlewares/requireAuth";

const router: IRouter = Router();

router.get("/study-goal", requireAuth, async (req, res): Promise<void> => {
  const userId = (req as any).userId as string;
  const [goal] = await db.select().from(studyGoalsTable).where(eq(studyGoalsTable.userId, userId));
  res.json({ targetHoursPerDay: goal?.targetHoursPerDay ?? 6 });
});

router.put("/study-goal", requireAuth, async (req, res): Promise<void> => {
  const userId = (req as any).userId as string;
  const parsed = UpsertStudyGoalBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [goal] = await db
    .insert(studyGoalsTable)
    .values({ userId, targetHoursPerDay: parsed.data.targetHoursPerDay })
    .onConflictDoUpdate({
      target: studyGoalsTable.userId,
      set: { targetHoursPerDay: parsed.data.targetHoursPerDay, updatedAt: new Date() },
    })
    .returning();

  res.json({ targetHoursPerDay: goal.targetHoursPerDay });
});

export default router;
