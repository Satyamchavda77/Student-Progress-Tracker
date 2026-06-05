import { Router, type IRouter } from "express";
import { eq, and, desc } from "drizzle-orm";
import { db, mockTestsTable } from "@workspace/db";
import {
  CreateMockTestBody,
  UpdateMockTestBody,
  UpdateMockTestParams,
  DeleteMockTestParams,
} from "@workspace/api-zod";
import { requireAuth } from "../middlewares/requireAuth";

const router: IRouter = Router();

router.get("/mock-tests", requireAuth, async (req, res): Promise<void> => {
  const userId = (req as any).userId as string;
  const tests = await db
    .select()
    .from(mockTestsTable)
    .where(eq(mockTestsTable.userId, userId))
    .orderBy(desc(mockTestsTable.date));

  const withPercentage = tests.map((t) => ({
    ...t,
    percentage: parseFloat(((t.marksObtained / t.totalMarks) * 100).toFixed(1)),
  }));

  res.json(withPercentage);
});

router.post("/mock-tests", requireAuth, async (req, res): Promise<void> => {
  const userId = (req as any).userId as string;
  const parsed = CreateMockTestBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [test] = await db
    .insert(mockTestsTable)
    .values({ ...parsed.data, userId })
    .returning();

  res.status(201).json({
    ...test,
    percentage: parseFloat(((test.marksObtained / test.totalMarks) * 100).toFixed(1)),
  });
});

router.patch("/mock-tests/:id", requireAuth, async (req, res): Promise<void> => {
  const userId = (req as any).userId as string;
  const rawId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = UpdateMockTestParams.safeParse({ id: parseInt(rawId, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const parsed = UpdateMockTestBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [test] = await db
    .update(mockTestsTable)
    .set(parsed.data)
    .where(and(eq(mockTestsTable.id, params.data.id), eq(mockTestsTable.userId, userId)))
    .returning();

  if (!test) {
    res.status(404).json({ error: "Mock test not found" });
    return;
  }

  res.json({
    ...test,
    percentage: parseFloat(((test.marksObtained / test.totalMarks) * 100).toFixed(1)),
  });
});

router.delete("/mock-tests/:id", requireAuth, async (req, res): Promise<void> => {
  const userId = (req as any).userId as string;
  const rawId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = DeleteMockTestParams.safeParse({ id: parseInt(rawId, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [test] = await db
    .delete(mockTestsTable)
    .where(and(eq(mockTestsTable.id, params.data.id), eq(mockTestsTable.userId, userId)))
    .returning();

  if (!test) {
    res.status(404).json({ error: "Mock test not found" });
    return;
  }

  res.sendStatus(204);
});

export default router;
