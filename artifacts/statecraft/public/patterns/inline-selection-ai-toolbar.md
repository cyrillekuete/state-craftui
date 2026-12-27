# Inline Text Selection AI Toolbar

> Highlighted paragraph with a floating Shorten, Rewrite, Explain and Cite toolbar that previews an inline diff with Replace and Discard.

- **Slug:** `inline-selection-ai-toolbar`
- **Category:** Workflows & Canvas (`workflows-canvas`)
- **Docs:** https://statecraft.dev/patterns/inline-selection-ai-toolbar
- **Markdown:** https://statecraft.dev/patterns/inline-selection-ai-toolbar.md
- **Registry JSON:** https://statecraft.dev/r/inline-selection-ai-toolbar.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/inline-selection-ai-toolbar.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** none

## What is Inline Text Selection AI Toolbar?

Inline Text Selection AI Toolbar is a free Statecraft pattern in Workflows & Canvas. Highlighted paragraph with a floating Shorten, Rewrite, Explain and Cite toolbar that previews an inline diff with Replace and Discard.

## When to use it

Use Inline Text Selection AI Toolbar when a workflow, canvas, eval, or generative UI needs a compact interactive control.

## How to install it with shadcn/CLI

Install Inline Text Selection AI Toolbar with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/inline-selection-ai-toolbar.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/inline-selection-ai-toolbar.md or call https://statecraft.dev/api/patterns/inline-selection-ai-toolbar.

## States

- `idle`
- `running`
- `done`

## Props

- `state`: `"idle" | "running" | "done" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/inline-selection-ai-toolbar`.
3. Pass `state` from your agent run (`idle` | `running` | `done`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useState } from "react";

type State = "idle" | "running" | "done" | "error";
type Action = "Shorten" | "Rewrite" | "Explain" | "Cite";

const ORIGINAL = "The launch window is flexible, but Friday still looks like the cleanest option for the team.";
const DIFF: Record<Action, string> = {
  Shorten: "Friday is the cleanest launch window.",
  Rewrite: "Friday remains the strongest launch date for the team.",
  Explain: "Friday works because QA finishes Thursday and support is staffed.",
  Cite: "Friday is cleanest, per the release calendar and staffing plan.",
};

export default function InlineSelectionAiToolbar({ state }: { state?: State }) {
  const [action, setAction] = useState<Action | null>(state === "done" ? "Shorten" : null);
  const [applied, setApplied] = useState(state === "done");
  const text = applied && action ? DIFF[action] : ORIGINAL;

  return (
    <section className="relative w-full max-w-none rounded-2xl border border-zinc-200 bg-white p-3.5 text-left text-zinc-950 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50 h-[440px] [corner-shape:squircle]" aria-label="Selection toolbar">
      <p className="text-[13px] leading-6">
        <mark className="rounded bg-rose-100 px-0.5 text-inherit dark:bg-rose-500/20">{text}</mark>
      </p>
      <div className="mt-3 flex flex-wrap gap-1 rounded-xl border border-zinc-200 bg-zinc-50 p-1 dark:border-white/[0.08] dark:bg-[#18181B]">
        {(Object.keys(DIFF) as Action[]).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => {
              setAction(item);
              setApplied(false);
            }}
            className={`h-7 rounded-lg px-2 text-[11px] font-medium outline-none focus-visible:outline-2 focus-visible:outline-[#FA243E] ${action === item ? "bg-white shadow-sm dark:bg-[#111113]" : "text-zinc-500"} transition-[background-color,border-color,transform,opacity] duration-150 active:scale-[.98] motion-reduce:transition-none motion-reduce:active:scale-100`}
          >
            {item}
          </button>
        ))}
      </div>
      {action && !applied && (
        <div className="mt-3 rounded-xl border border-zinc-200 p-2.5 animate-in fade-in slide-in-from-top-1 duration-200 motion-reduce:animate-none dark:border-white/[0.08]">
          <p className="text-[11px] text-zinc-500">Preview</p>
          <p className="mt-1 text-[13px] leading-5">{DIFF[action]}</p>
          <div className="mt-2 flex gap-2">
            <button type="button" onClick={() => setApplied(true)} className="h-7 rounded-lg bg-[#FA243E] px-2.5 text-xs font-medium text-white transition-[background-color,border-color,transform,opacity] duration-150 active:scale-[.98] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA243E]">Replace</button>
            <button type="button" onClick={() => setAction(null)} className="h-7 rounded-lg px-2.5 text-xs font-medium text-zinc-500 transition-[background-color,border-color,transform,opacity] duration-150 active:scale-[.98] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA243E]">Discard</button>
          </div>
        </div>
      )}
    </section>
  );
}
```
