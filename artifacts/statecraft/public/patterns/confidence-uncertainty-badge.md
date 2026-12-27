# Confidence & Uncertainty Badge

> Inline certainty pill that expands to show cited assumptions behind a High or Uncertain answer.

- **Slug:** `confidence-uncertainty-badge`
- **Category:** Streaming & Reasoning (`streaming-reasoning`)
- **Docs:** https://statecraft.dev/patterns/confidence-uncertainty-badge
- **Markdown:** https://statecraft.dev/patterns/confidence-uncertainty-badge.md
- **Registry JSON:** https://statecraft.dev/r/confidence-uncertainty-badge.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/confidence-uncertainty-badge.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** none

## What is Confidence & Uncertainty Badge?

Confidence & Uncertainty Badge is a free Statecraft pattern in Streaming & Reasoning. Inline certainty pill that expands to show cited assumptions behind a High or Uncertain answer.

## When to use it

Use Confidence & Uncertainty Badge when an agent streams tokens, reasoning, or a live plan and the UI must stay stable.

## How to install it with shadcn/CLI

Install Confidence & Uncertainty Badge with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/confidence-uncertainty-badge.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/confidence-uncertainty-badge.md or call https://statecraft.dev/api/patterns/confidence-uncertainty-badge.

## States

- `idle`
- `done`

## Props

- `state`: `"idle" | "done" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/confidence-uncertainty-badge`.
3. Pass `state` from your agent run (`idle` | `done`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useState } from "react";

type State = "idle" | "running" | "done" | "error";

export default function ConfidenceUncertaintyBadge({ state }: { state?: State }) {
  const [open, setOpen] = useState(state === "done");
  const [mode, setMode] = useState<"high" | "low">(state === "done" ? "high" : "high");

  return (
    <section className="w-full max-w-none rounded-2xl border border-zinc-200 bg-white p-3.5 text-left text-zinc-950 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50 h-[440px] [corner-shape:squircle]" aria-label="Confidence badge">
      <p className="text-[13px] leading-5">Friday is the safest launch window given QA timing and support coverage.</p>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => {
            setMode("high");
            setOpen((value) => !value);
          }}
          className="h-7 rounded-full bg-emerald-50 px-2.5 font-mono text-[11px] tabular-nums text-emerald-700 dark:bg-emerald-500/12 dark:text-emerald-300 transition-[background-color,border-color,transform,opacity] duration-150 active:scale-[.98] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA243E]"
        >
          High · 94%
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("low");
            setOpen(true);
          }}
          className="h-7 rounded-full bg-amber-50 px-2.5 text-[11px] font-medium text-amber-700 dark:bg-amber-500/12 dark:text-amber-300 transition-[background-color,border-color,transform,opacity] duration-150 active:scale-[.98] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA243E]"
        >
          Uncertain
        </button>
      </div>
      {open && (
        <ul className="mt-3 space-y-1.5 text-xs leading-5 text-zinc-600 animate-in fade-in slide-in-from-top-1 duration-200 motion-reduce:animate-none dark:text-zinc-300">
          {mode === "high" ? (
            <>
              <li>QA sign-off is scheduled for Thursday.</li>
              <li>Support coverage stays full through Monday.</li>
            </>
          ) : (
            <>
              <li>Weekend traffic forecast is still incomplete.</li>
              <li>One dependency owner has not confirmed.</li>
            </>
          )}
        </ul>
      )}
    </section>
  );
}
```
