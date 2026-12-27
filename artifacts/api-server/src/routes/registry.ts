import { Router, type IRouter } from "express";
import { findPattern, registryIndex, registryItem } from "../lib/patternCatalog";

const router: IRouter = Router();

router.use("/r", (req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "*");
  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }
  next();
});

router.get("/r/index.json", (_req, res) => {
  res.json(registryIndex());
});

router.get("/r/:file", (req, res) => {
  const slug = req.params.file.replace(/\.json$/, "");
  const pattern = findPattern(slug);
  if (!pattern) {
    res.status(404).json({ error: "Registry item not found" });
    return;
  }
  res.json(registryItem(pattern));
});

export default router;
