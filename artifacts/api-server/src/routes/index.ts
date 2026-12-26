import { Router, type IRouter } from "express";
import healthRouter from "./health";
import sponsorsRouter from "./sponsors";

const router: IRouter = Router();

router.use(healthRouter);
router.use(sponsorsRouter);

export default router;
