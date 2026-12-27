# Feedback & Eval Thumbs Drawer

> Thumbs-up and thumbs-down row that unfolds into reason chips and logs a saved evaluation.

- **Slug:** `feedback-eval-drawer`
- **Category:** Workflows & Canvas (`workflows-canvas`)
- **Docs:** https://statecraft.dev/patterns/feedback-eval-drawer
- **Markdown:** https://statecraft.dev/patterns/feedback-eval-drawer.md
- **Registry JSON:** https://statecraft.dev/r/feedback-eval-drawer.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/feedback-eval-drawer.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** lucide-react

## What is Feedback & Eval Thumbs Drawer?

Feedback & Eval Thumbs Drawer is a free Statecraft pattern in Workflows & Canvas. Thumbs-up and thumbs-down row that unfolds into reason chips and logs a saved evaluation.

## When to use it

Use Feedback & Eval Thumbs Drawer when a workflow, canvas, eval, or generative UI needs a compact interactive control.

## How to install it with shadcn/CLI

Install Feedback & Eval Thumbs Drawer with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/feedback-eval-drawer.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/feedback-eval-drawer.md or call https://statecraft.dev/api/patterns/feedback-eval-drawer.

## States

- `idle`
- `done`

## Props

- `state`: `"idle" | "done" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/feedback-eval-drawer`.
3. Pass `state` from your agent run (`idle` | `done`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useState } from "react";
import { ThumbsDown, ThumbsUp } from "lucide-react";

type State = "idle" | "running" | "done" | "error";

const REASONS = ["Hallucination", "Too long", "Wrong tool", "Great UX"];

export default function FeedbackEvalDrawer({ state }: { state?: State }) {
  const [vote, setVote] = useState<"up" | "down" | null>(state === "done" ? "down" : null);
  const [reason, setReason] = useState<string | null>(state === "done" ? "Too long" : null);

  return (
    <section className="w-full max-w-none rounded-2xl border border-zinc-200 bg-white p-3.5 text-left text-zinc-950 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50 h-[440px] [corner-shape:squircle]" aria-label="Feedback drawer">
      <p className="text-[13px] leading-5">The rollout can start Friday if QA signs off Thursday afternoon.</p>
      <div className="mt-3 flex gap-2">
        <button type="button" aria-pressed={vote === "up"} onClick={() => { setVote("up"); setReason(null); }} className="grid size-8 place-items-center rounded-lg border border-zinc-200 aria-pressed:border-emerald-500 dark:border-white/[0.1] transition-[background-color,border-color,transform,opacity] duration-150 active:scale-[.98] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA243E]">
          <ThumbsUp className="size-3.5" />
        </button>
        <button type="button" aria-pressed={vote === "down"} onClick={() => { setVote("down"); setReason(null); }} className="grid size-8 place-items-center rounded-lg border border-zinc-200 aria-pressed:border-rose-500 dark:border-white/[0.1] transition-[background-color,border-color,transform,opacity] duration-150 active:scale-[.98] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA243E]">
          <ThumbsDown className="size-3.5" />
        </button>
      </div>
      {vote && (
        <div className="mt-3 flex flex-wrap gap-1.5 animate-in fade-in slide-in-from-top-1 duration-200 motion-reduce:animate-none">
          {REASONS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setReason(item)}
              className={`h-7 rounded-full border px-2.5 text-[11px] ${reason === item ? "border-[#FA243E] bg-rose-50 dark:bg-rose-500/12" : "border-zinc-200 dark:border-white/[0.1]"} transition-[background-color,border-color,transform,opacity] duration-150 active:scale-[.98] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA243E]`}
            >
              {item}
            </button>
          ))}
        </div>
      )}
      {reason && <p className="mt-2 text-xs text-zinc-500 animate-in fade-in duration-150 motion-reduce:animate-none">Saved · {reason}</p>}
    </section>
  );
}
```
