// Writes public/r/<slug>.json and public/llms.txt from the pattern sources.
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const meta = readFileSync(path.join(root, "src/registry/meta.ts"), "utf8");
const parse = (name) =>
  JSON.parse(meta.match(new RegExp(`export const ${name}[^=]*= (\\[[\\s\\S]*?\\n\\])`))[1]);
const categories = parse("categories");
const patterns = parse("patterns");
const site = (process.env.VITE_SITE_URL || "https://statecraft.dev").replace(/\/$/, "");

mkdirSync(path.join(root, "public/r"), { recursive: true });
for (const p of patterns) {
  const file = path.join(root, "src/registry/patterns", `${p.slug}.tsx`);
  if (!existsSync(file)) throw new Error(`Missing pattern source: ${p.slug}`);
  const content = readFileSync(file, "utf8");
  const dependencies = ["motion", "lucide-react"].filter((d) => new RegExp(`from ["']${d}[/"']`).test(content));
  const item = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: p.slug,
    type: "registry:component",
    title: p.name,
    description: p.description,
    dependencies,
    files: [
      {
        path: `registry/statecraft/${p.slug}.tsx`,
        type: "registry:component",
        target: `components/statecraft/${p.slug}.tsx`,
        content,
      },
    ],
  };
  writeFileSync(path.join(root, "public/r", `${p.slug}.json`), JSON.stringify(item, null, 2) + "\n");
}

const sections = categories.map((c) => {
  const lines = patterns
    .filter((p) => p.category === c.slug)
    .map((p) => `- [${p.name}](${site}/patterns/${p.slug}): ${p.description}\n  Install: npx shadcn@latest add ${site}/r/${p.slug}.json`);
  return `## ${c.name}\n\n${lines.join("\n")}`;
});
writeFileSync(
  path.join(root, "public/llms.txt"),
  `# Statecraft\n\n> Live React UI patterns for AI agents: streaming, tool calls, reasoning and approvals. Free to copy, light and dark.\n\n${sections.join("\n\n")}\n`,
);
console.log(`Generated ${patterns.length} registry items and llms.txt`);
