# Statecraft

Interactive UI pattern library for AI agents. `artifacts/statecraft/src/registry/meta.ts` is the source of truth for categories and patterns.

## Discover patterns

- Index: `/llms.txt`
- Full Markdown reference: `/llms-full.txt`
- Pattern Markdown: `/patterns/<slug>.md`
- Catalog API: `/api/patterns`, `/api/patterns?q=`, `/api/patterns?category=`, `/api/patterns/<slug>`
- MCP: `POST /api/mcp` with tools `list_patterns`, `search_patterns`, `get_pattern`
- Registry: `/r/index.json`, `/r/<slug>.json`

## Install

```bash
npx shadcn@latest add https://statecraft.dev/r/<slug>.json
```

Each pattern is one React + Tailwind file. Many accept an optional `state` prop (`idle` | `running` | `done` | `error`).

## Repo

- Gallery: `artifacts/statecraft`
- API: `artifacts/api-server`
- Generate catalog artifacts: `pnpm --filter @workspace/statecraft exec node scripts/generate-registry.mjs`
- Typecheck: `pnpm run typecheck`
- Build: `pnpm run build`
