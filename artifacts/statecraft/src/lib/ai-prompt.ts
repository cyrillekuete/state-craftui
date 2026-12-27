import { categories, installCommand, SITE_URL, type PatternMeta } from "@/registry/meta";

export function patternAgentPrompt(pattern: PatternMeta): string {
  const category = categories.find((item) => item.slug === pattern.category)?.name ?? pattern.category;
  const states = pattern.states.join(", ");
  return `Install and integrate the Statecraft pattern "${pattern.name}" into this project.

Pattern: ${pattern.name} (${pattern.slug})
Category: ${category}
What it does: ${pattern.description}
States: ${states}
Docs: ${SITE_URL}/patterns/${pattern.slug}
Markdown: ${SITE_URL}/patterns/${pattern.slug}.md
Registry JSON: ${SITE_URL}/r/${pattern.slug}.json

Install:
${installCommand(pattern.slug)}

Then:
1. Import the default export from the file the CLI writes (components/statecraft/${pattern.slug}.tsx).
2. Keep the component as a single React + Tailwind file. Do not rewrite it into a different design system.
3. If it accepts an optional \`state\` prop, map your agent run status onto ${pattern.states.map((state) => `"${state}"`).join(" | ")}. Omit \`state\` only for the gallery autoplay demo.
4. Replace the demo data in the file with live messages, tool calls, citations, or approval payloads from this app.
5. Match the surrounding light/dark tokens. The pattern already supports both.

If the CLI is unavailable, fetch ${SITE_URL}/r/${pattern.slug}.json and write files[0].content to components/statecraft/${pattern.slug}.tsx. Install any listed npm dependencies.`;
}

export function siteAgentPrompt(): string {
  return `Use Statecraft, a free shadcn registry of live React UI patterns for AI agents.

Start here:
- Index: ${SITE_URL}/llms.txt
- Full reference: ${SITE_URL}/llms-full.txt
- Catalog API: ${SITE_URL}/api/patterns
- MCP: ${SITE_URL}/api/mcp
- Registry: ${SITE_URL}/r/index.json

To add a pattern, run:
npx shadcn@latest add ${SITE_URL}/r/<slug>.json

Pick a pattern by name or slug, install it, then wire its optional \`state\` prop to the live agent run.`;
}
