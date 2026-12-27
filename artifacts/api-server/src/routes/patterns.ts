import { Router, type IRouter, type Request, type Response } from "express";
import {
  catalog,
  findPattern,
  patternMarkdown,
  publicPattern,
  searchPatterns,
  wantsMarkdown,
} from "../lib/patternCatalog";

const router: IRouter = Router();

function sendPattern(req: Request, res: Response, slug: string) {
  const pattern = findPattern(slug.replace(/\.md$/, ""));
  if (!pattern) {
    res.status(404).json({ error: "Pattern not found" });
    return;
  }
  if (slug.endsWith(".md") || wantsMarkdown(req.headers.accept)) {
    res.type("text/markdown; charset=utf-8").send(patternMarkdown(pattern));
    return;
  }
  res.json(publicPattern(pattern, true));
}

router.get("/patterns", (req, res) => {
  const q = typeof req.query.q === "string" ? req.query.q : undefined;
  const category = typeof req.query.category === "string" ? req.query.category : undefined;
  if (category && !catalog.categories.some((item) => item.slug === category)) {
    res.status(400).json({ error: "Unknown category", categories: catalog.categories });
    return;
  }
  const patterns = searchPatterns(q, category).map((pattern) => publicPattern(pattern));
  if (wantsMarkdown(req.headers.accept)) {
    const lines = patterns.map((pattern) => `- [${pattern.name}](${pattern.url}): ${pattern.description}`);
    res.type("text/markdown; charset=utf-8").send(`# Statecraft patterns\n\n${lines.join("\n")}\n`);
    return;
  }
  res.json({
    name: catalog.name,
    url: catalog.url,
    description: catalog.description,
    categories: catalog.categories,
    count: patterns.length,
    patterns,
  });
});

router.get("/patterns/:slug", (req, res) => {
  sendPattern(req, res, req.params.slug);
});

export default router;
