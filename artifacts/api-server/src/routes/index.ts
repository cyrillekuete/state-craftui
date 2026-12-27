import { Router, type IRouter } from "express";
import healthRouter from "./health";
import mcpRouter from "./mcp";
import patternsRouter from "./patterns";
import registryRouter from "./registry";
import sponsorsRouter from "./sponsors";

const router: IRouter = Router();

router.use(healthRouter);
router.use(patternsRouter);
router.use(registryRouter);
router.use(mcpRouter);
router.use(sponsorsRouter);

export default router;
