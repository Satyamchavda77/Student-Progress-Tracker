import { Router, type IRouter } from "express";
import healthRouter from "./health";
import studySessionsRouter from "./studySessions";
import mockTestsRouter from "./mockTests";
import weakTopicsRouter from "./weakTopics";
import dashboardRouter from "./dashboard";
import analyticsRouter from "./analytics";
import studyGoalRouter from "./studyGoal";
import userProgressRouter from "./userProgress";

const router: IRouter = Router();

router.use(healthRouter);
router.use(studySessionsRouter);
router.use(mockTestsRouter);
router.use(weakTopicsRouter);
router.use(dashboardRouter);
router.use(analyticsRouter);
router.use(studyGoalRouter);
router.use(userProgressRouter);

export default router;
