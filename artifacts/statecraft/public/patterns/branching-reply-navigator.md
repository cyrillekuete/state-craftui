# Branching Reply Navigator

> Inline switcher for cycling regenerated answer variants with a smooth crossfade.

- **Slug:** `branching-reply-navigator`
- **Category:** Streaming & Reasoning (`streaming-reasoning`)
- **Docs:** https://statecraft.dev/patterns/branching-reply-navigator
- **Markdown:** https://statecraft.dev/patterns/branching-reply-navigator.md
- **Registry JSON:** https://statecraft.dev/r/branching-reply-navigator.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/branching-reply-navigator.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** lucide-react

## What is Branching Reply Navigator?

Branching Reply Navigator is a free Statecraft pattern in Streaming & Reasoning. Inline switcher for cycling regenerated answer variants with a smooth crossfade.

## When to use it

Use Branching Reply Navigator when an agent streams tokens, reasoning, or a live plan and the UI must stay stable.

## How to install it with shadcn/CLI

Install Branching Reply Navigator with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/branching-reply-navigator.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/branching-reply-navigator.md or call https://statecraft.dev/api/patterns/branching-reply-navigator.

## States

- `idle`
- `done`

## Props

- `state`: `"idle" | "done" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/branching-reply-navigator`.
3. Pass `state` from your agent run (`idle` | `done`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type State = "idle" | "running" | "done" | "error";

const VARIANTS = [
  "Ship Friday after QA signs off on Thursday.",
  "Hold until Monday so support can staff the weekend.",
  "Soft-launch Friday to 10% of accounts, then expand.",
];

export default function BranchingReplyNavigator({ state }: { state?: State }) {
  const [index, setIndex] = useState(state === "done" ? 1 : 0);

  return (
    <section className="w-full max-w-none rounded-2xl border border-zinc-200 bg-white p-3.5 text-left text-zinc-950 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50 h-[440px] [corner-shape:squircle]" aria-label="Reply variants">
      <div className="mb-2 flex items-center justify-end gap-1">
        <button type="button" aria-label="Previous variant" onClick={() => setIndex((value) => (value + VARIANTS.length - 1) % VARIANTS.length)} className="grid size-7 place-items-center rounded-md hover:bg-zinc-100 dark:hover:bg-white/8 transition-[background-color,border-color,transform,opacity] duration-150 active:scale-[.98] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA243E]">
          <ChevronLeft className="size-3.5" />
        </button>
        <span className="min-w-10 text-center font-mono text-xs tabular-nums">{index + 1} / {VARIANTS.length}</span>
        <button type="button" aria-label="Next variant" onClick={() => setIndex((value) => (value + 1) % VARIANTS.length)} className="grid size-7 place-items-center rounded-md hover:bg-zinc-100 dark:hover:bg-white/8 transition-[background-color,border-color,transform,opacity] duration-150 active:scale-[.98] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA243E]">
          <ChevronRight className="size-3.5" />
        </button>
      </div>
      <p key={index} className="min-h-12 text-[13px] leading-5 animate-in fade-in duration-200 motion-reduce:animate-none">{VARIANTS[index]}</p>
    </section>
  );
}
```
