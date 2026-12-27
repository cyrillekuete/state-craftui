// Regenerates the API catalog from the same source of truth as the gallery.
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { apiCatalog, loadCatalog, statecraftRoot } from "./catalog.mjs";

const catalog = apiCatalog(loadCatalog());
const dest = path.resolve(statecraftRoot, "../api-server/src/generated/catalog.json");
mkdirSync(path.dirname(dest), { recursive: true });
writeFileSync(dest, JSON.stringify(catalog, null, 2) + "\n");
console.log(`Wrote API catalog with ${catalog.patterns.length} patterns`);
