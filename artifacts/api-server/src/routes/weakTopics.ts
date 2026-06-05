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

const router: IRouter = Router();

router.get("/weak-topics", requireAuth, async (req, res): Promise<void> => {
  const userId = (req as any).userId as string;
  const query = ListWeakTopicsQueryParams.safeParse(req.query);
  const status = query.success ? query.data.status : undefined;

  const topics = await db
    .select()
    .from(weakTopicsTable)
    .where(eq(weakTopicsTable.userId, userId))
    .orderBy(desc(weakTopicsTable.createdAt));

  const filtered = status
    ? topics.filter((t) => t.status === status)
    : topics;

  res.json(filtered);
});

router.post("/weak-topics", requireAuth, async (req, res): Promise<void> => {
  const userId = (req as any).userId as string;
  const parsed = CreateWeakTopicBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [topic] = await db
    .insert(weakTopicsTable)
    .values({ ...parsed.data, userId, status: parsed.data.status ?? "pending" })
    .returning();

  res.status(201).json(topic);
});

router.patch("/weak-topics/:id", requireAuth, async (req, res): Promise<void> => {
  const userId = (req as any).userId as string;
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

  const [topic] = await db
    .update(weakTopicsTable)
    .set(parsed.data)
    .where(and(eq(weakTopicsTable.id, params.data.id), eq(weakTopicsTable.userId, userId)))
    .returning();

  if (!topic) {
    res.status(404).json({ error: "Weak topic not found" });
    return;
  }

  res.json(topic);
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
