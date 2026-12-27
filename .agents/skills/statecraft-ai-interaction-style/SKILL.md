---
name: statecraft-ai-interaction-style
description: Design and refine standalone Statecraft AI interaction patterns with consistent brand styling, subtle tactile feedback, accessible state transitions, and reduced-motion support.
---

# Statecraft AI interaction style

Use this skill when creating or polishing patterns in `artifacts/statecraft/src/registry/patterns/`.

## Visual language

- Keep the app's primary accent `#FA243E` for primary actions, active selections, live AI activity, and focus outlines. Keep semantic colors for success, warning, and error when they communicate those states.
- Use the existing Geist / Geist Mono typography, tabular numbers for changing durations and counts, and the pattern's established light and dark surfaces. Prefer quiet zinc borders, restrained shadows, and compact, squircle-like corners (`[corner-shape:squircle]` where supported by the existing design).
- Standardize pattern preview cards at `w-full max-w-none h-[440px]` so each preview fills the available canvas. For content that needs more room, keep 440px as the minimum and let the card grow.
- Keep outer preview cards static on hover: no lift, shadow change, or hover-triggered overlay. Put hover feedback on interactive controls and selectable rows only.
- Avoid decorative gradients, oversized headings, and persistent motion that competes with the interaction. Make primary controls visually distinct; secondary controls should remain quiet until hover, focus, or activation.

## Interaction details

- Give clickable controls clear hover, pressed, disabled, and keyboard-focus states. Small lift, scale, border, or shadow changes are enough; use short transitions and keep the action's layout stable.
- Animate state changes close to the changed content: selected pills, progress, streaming, expanded rows, and confirmations. Keep menus anchored to their trigger and preserve the component's existing keyboard behavior.
- Make the running state readable without motion. Pair any pulse or spinner with a label or other state cue.
- Respect `prefers-reduced-motion`: use `useReducedMotion()` for Motion transitions and `motion-reduce:` classes for CSS animation / transitions. Do not rely on animation to reveal required information.
- Keep examples self-contained and simulated when the pattern is a demo. Do not add external APIs, permissions, or dependencies unless the request requires them.
- Preserve each component's public API, state semantics, accessibility labels, and single-file React + Tailwind registry format.

## Working in the repository

- Treat `artifacts/statecraft/src/registry/meta.ts` as the pattern and category source of truth.
- After changing registry patterns, run `pnpm --filter @workspace/statecraft exec node scripts/generate-registry.mjs` from the repository root to refresh registry JSON and Markdown/catalog artifacts.
- Run `pnpm run typecheck` and `npm run build` from `artifacts/statecraft` (set `PORT` and `BASE_PATH` when the local build configuration requires them) when validating a requested implementation.
