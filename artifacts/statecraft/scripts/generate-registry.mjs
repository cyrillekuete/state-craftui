// Writes registry JSON, LLM indexes, sitemap, robots, Markdown pages, and the API catalog
// from src/registry/meta.ts so those surfaces never drift from the gallery.
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import {
  apiCatalog,
  homeMarkdown,
  llmsFullTxt,
  llmsTxt,
  loadCatalog,
  patternMarkdown,
  registryIndex,
  registryItem,
  robotsTxt,
  seoFacts,
  sitemapXml,
  statecraftRoot,
} from "./catalog.mjs";

const catalog = loadCatalog();
const publicDir = path.join(statecraftRoot, "public");
const registryDir = path.join(publicDir, "r");
const markdownDir = path.join(publicDir, "patterns");
const apiCatalogPath = path.resolve(statecraftRoot, "../api-server/src/generated/catalog.json");
const seoPath = path.join(statecraftRoot, "src/generated/seo.json");

mkdirSync(registryDir, { recursive: true });
mkdirSync(markdownDir, { recursive: true });
mkdirSync(path.dirname(apiCatalogPath), { recursive: true });
mkdirSync(path.dirname(seoPath), { recursive: true });

writeFileSync(path.join(registryDir, "index.json"), JSON.stringify(registryIndex(catalog), null, 2) + "\n");
for (const pattern of catalog.patterns) {
  writeFileSync(path.join(registryDir, `${pattern.slug}.json`), JSON.stringify(registryItem(pattern), null, 2) + "\n");
  writeFileSync(path.join(markdownDir, `${pattern.slug}.md`), patternMarkdown(pattern));
}

writeFileSync(path.join(publicDir, "llms.txt"), llmsTxt(catalog));
writeFileSync(path.join(publicDir, "llms-full.txt"), llmsFullTxt(catalog));
writeFileSync(path.join(publicDir, "index.md"), homeMarkdown(catalog));
writeFileSync(path.join(publicDir, "sitemap.xml"), sitemapXml(catalog));
writeFileSync(path.join(publicDir, "robots.txt"), robotsTxt(catalog));
writeFileSync(path.join(publicDir, "catalog.json"), JSON.stringify(apiCatalog(catalog), null, 2) + "\n");
writeFileSync(apiCatalogPath, JSON.stringify(apiCatalog(catalog), null, 2) + "\n");
writeFileSync(seoPath, JSON.stringify(seoFacts(catalog), null, 2) + "\n");
writeFileSync(
  path.join(publicDir, "_headers"),
  `/r/*
  Access-Control-Allow-Origin: *
  Access-Control-Allow-Methods: GET, OPTIONS
  Access-Control-Allow-Headers: *
  Content-Type: application/json; charset=utf-8

/llms.txt
  Access-Control-Allow-Origin: *
  Content-Type: text/plain; charset=utf-8

/llms-full.txt
  Access-Control-Allow-Origin: *
  Content-Type: text/plain; charset=utf-8
`,
);

console.log(`Generated ${catalog.patterns.length} registry items, llms.txt, llms-full.txt, sitemap, and Markdown pages`);
