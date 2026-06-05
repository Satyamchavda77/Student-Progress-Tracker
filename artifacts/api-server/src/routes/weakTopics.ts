import { Router, type IRouter } from "express";
import { eq, and, desc } from "drizzle-orm";
import { db, weakTopicsTable } from "@workspace/db";
import {
  CreateWeakTopicBody,
  UpdateWeakTopicBody,
  UpdateWeakTopicParams,
  DeleteWeakTopicParams,
  ListWeakTopicsQueryParams,
} from "@workspace/api-zod";
import { requireAuth } from "../middlewares/requireAuth";
import { computeNextReviewDate } from "../lib/gamification";

const router: IRouter = Router();

function addDueForReview(topic: typeof weakTopicsTable.$inferSelect, today: string) {
  const dueForReview = topic.status === "pending" && (!topic.nextReviewDate || topic.nextReviewDate <= today);
  return { ...topic, dueForReview };
}

router.get("/weak-topics", requireAuth, async (req, res): Promise<void> => {
  const userId = (req as any).userId as string;
  const today = new Date().toISOString().split("T")[0];
  const query = ListWeakTopicsQueryParams.safeParse(req.query);
  const status = query.success ? query.data.status : undefined;
  const dueToday = req.query.dueToday === "true";

  const topics = await db
    .select()
    .from(weakTopicsTable)
    .where(eq(weakTopicsTable.userId, userId))
    .orderBy(desc(weakTopicsTable.createdAt));

  let filtered = topics;
  if (status) filtered = filtered.filter((t) => t.status === status);
  if (dueToday) filtered = filtered.filter((t) => t.status === "pending" && (!t.nextReviewDate || t.nextReviewDate <= today));

  res.json(filtered.map((t) => addDueForReview(t, today)));
});

router.post("/weak-topics", requireAuth, async (req, res): Promise<void> => {
  const userId = (req as any).userId as string;
  const today = new Date().toISOString().split("T")[0];
  const parsed = CreateWeakTopicBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  // Set initial review date to tomorrow
  const nextReviewDate = computeNextReviewDate(0);

  const [topic] = await db
    .insert(weakTopicsTable)
    .values({ ...parsed.data, userId, status: parsed.data.status ?? "pending", nextReviewDate })
    .returning();

  res.status(201).json(addDueForReview(topic, today));
});

router.patch("/weak-topics/:id", requireAuth, async (req, res): Promise<void> => {
  const userId = (req as any).userId as string;
  const today = new Date().toISOString().split("T")[0];
  const rawId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = UpdateWeakTopicParams.safeParse({ id: parseInt(rawId, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const parsed = UpdateWeakTopicBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  // If marking as revised, increment reviewCount and set next review date
  const [existing] = await db
    .select()
    .from(weakTopicsTable)
    .where(and(eq(weakTopicsTable.id, params.data.id), eq(weakTopicsTable.userId, userId)));

  if (!existing) {
    res.status(404).json({ error: "Weak topic not found" });
    return;
  }

  const isMarkingRevised = (parsed.data as any).markRevised === true || parsed.data.status === "revised";
  const updateData: Record<string, unknown> = { ...parsed.data };
  delete updateData.markRevised;

  if (isMarkingRevised) {
    const newReviewCount = existing.reviewCount + 1;
    updateData.status = "pending"; // reset to pending, scheduled for next review
    updateData.reviewCount = newReviewCount;
    updateData.nextReviewDate = computeNextReviewDate(newReviewCount);
  }

  const [topic] = await db
    .update(weakTopicsTable)
    .set(updateData as any)
    .where(and(eq(weakTopicsTable.id, params.data.id), eq(weakTopicsTable.userId, userId)))
    .returning();

  if (!topic) {
    res.status(404).json({ error: "Weak topic not found" });
    return;
  }

  res.json(addDueForReview(topic, today));
});

router.delete("/weak-topics/:id", requireAuth, async (req, res): Promise<void> => {
  const userId = (req as any).userId as string;
  const rawId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = DeleteWeakTopicParams.safeParse({ id: parseInt(rawId, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [topic] = await db
    .delete(weakTopicsTable)
    .where(and(eq(weakTopicsTable.id, params.data.id), eq(weakTopicsTable.userId, userId)))
    .returning();

  if (!topic) {
    res.status(404).json({ error: "Weak topic not found" });
    return;
  }

  res.sendStatus(204);
});

export default router;
