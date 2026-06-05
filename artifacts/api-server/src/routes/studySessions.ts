import { Router, type IRouter } from "express";
import { eq, and, ilike, desc } from "drizzle-orm";
import { db, studySessionsTable } from "@workspace/db";
import {
  CreateStudySessionBody,
  UpdateStudySessionBody,
  UpdateStudySessionParams,
  DeleteStudySessionParams,
  ListStudySessionsQueryParams,
} from "@workspace/api-zod";
import { requireAuth } from "../middlewares/requireAuth";

const router: IRouter = Router();

router.get("/study-sessions", requireAuth, async (req, res): Promise<void> => {
  const userId = (req as any).userId as string;
  const query = ListStudySessionsQueryParams.safeParse(req.query);
  const subject = query.success ? query.data.subject : undefined;
  const search = query.success ? query.data.search : undefined;

  let conditions = [eq(studySessionsTable.userId, userId)];

  const sessions = await db
    .select()
    .from(studySessionsTable)
    .where(and(...conditions))
    .orderBy(desc(studySessionsTable.date));

  const filtered = sessions.filter((s) => {
    if (subject && s.subject.toLowerCase() !== subject.toLowerCase()) return false;
    if (search && !s.topic.toLowerCase().includes(search.toLowerCase()) &&
        !s.subject.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  res.json(filtered);
});

router.post("/study-sessions", requireAuth, async (req, res): Promise<void> => {
  const userId = (req as any).userId as string;
  const parsed = CreateStudySessionBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [session] = await db
    .insert(studySessionsTable)
    .values({ ...parsed.data, userId })
    .returning();

  res.status(201).json(session);
});

router.patch("/study-sessions/:id", requireAuth, async (req, res): Promise<void> => {
  const userId = (req as any).userId as string;
  const rawId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = UpdateStudySessionParams.safeParse({ id: parseInt(rawId, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const parsed = UpdateStudySessionBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [session] = await db
    .update(studySessionsTable)
    .set(parsed.data)
    .where(and(eq(studySessionsTable.id, params.data.id), eq(studySessionsTable.userId, userId)))
    .returning();

  if (!session) {
    res.status(404).json({ error: "Study session not found" });
    return;
  }

  res.json(session);
});

router.delete("/study-sessions/:id", requireAuth, async (req, res): Promise<void> => {
  const userId = (req as any).userId as string;
  const rawId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = DeleteStudySessionParams.safeParse({ id: parseInt(rawId, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [session] = await db
    .delete(studySessionsTable)
    .where(and(eq(studySessionsTable.id, params.data.id), eq(studySessionsTable.userId, userId)))
    .returning();

  if (!session) {
    res.status(404).json({ error: "Study session not found" });
    return;
  }

  res.sendStatus(204);
});

export default router;
