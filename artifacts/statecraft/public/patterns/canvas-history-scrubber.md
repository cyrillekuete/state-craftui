# Canvas Version Diff & History Scrubber

> Compact timeline slider that scrubs through AI-generated document revisions with live change badges.

- **Slug:** `canvas-history-scrubber`
- **Category:** Workflows & Canvas (`workflows-canvas`)
- **Docs:** https://statecraft.dev/patterns/canvas-history-scrubber
- **Markdown:** https://statecraft.dev/patterns/canvas-history-scrubber.md
- **Registry JSON:** https://statecraft.dev/r/canvas-history-scrubber.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/canvas-history-scrubber.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** none

## What is Canvas Version Diff & History Scrubber?

Canvas Version Diff & History Scrubber is a free Statecraft pattern in Workflows & Canvas. Compact timeline slider that scrubs through AI-generated document revisions with live change badges.

## When to use it

Use Canvas Version Diff & History Scrubber when a workflow, canvas, eval, or generative UI needs a compact interactive control.

## How to install it with shadcn/CLI

Install Canvas Version Diff & History Scrubber with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/canvas-history-scrubber.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/canvas-history-scrubber.md or call https://statecraft.dev/api/patterns/canvas-history-scrubber.

## States

- `idle`
- `done`

## Props

- `state`: `"idle" | "done" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/canvas-history-scrubber`.
3. Pass `state` from your agent run (`idle` | `done`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useState } from "react";

type State = "idle" | "running" | "done" | "error";

const VERSIONS = [
  { v: 1, title: "Launch notes", body: "Ship the onboarding refresh next week.", badge: "Draft" },
  { v: 2, title: "Launch notes", body: "Ship Friday. Keep the checklist to three steps.", badge: "+2 edits" },
  { v: 3, title: "Launch notes", body: "Ship Friday. Recheck activation after week one.", badge: "+1 edit" },
  { v: 4, title: "Launch notes", body: "Ship Friday. Recheck activation and support load.", badge: "Current" },
];

export default function CanvasHistoryScrubber({ state }: { state?: State }) {
  const [version, setVersion] = useState(state === "done" ? 4 : 1);
  const current = VERSIONS[version - 1] ?? VERSIONS[0];

  return (
    <section className="w-full max-w-none rounded-2xl border border-zinc-200 bg-white p-3.5 text-left text-zinc-950 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50 h-[440px] [corner-shape:squircle]" aria-label="Canvas history">
      <div className="flex items-center justify-between">
        <p key={`title-${version}`} className="text-[13px] font-semibold animate-in fade-in duration-150 motion-reduce:animate-none">{current.title}</p>
        <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-medium dark:bg-white/8">{current.badge}</span>
      </div>
      <p key={version} className="mt-3 min-h-12 text-[13px] leading-5 animate-in fade-in slide-in-from-bottom-1 duration-200 motion-reduce:animate-none">{current.body}</p>
      <label className="mt-3 block text-[11px] text-zinc-500">
        Version v{version}
        <input
          type="range"
          min={1}
          max={4}
          value={version}
          onChange={(event) => setVersion(Number(event.target.value))}
          aria-label="Scrub document versions"
          className="mt-2 w-full accent-[#FA243E] transition-[accent-color,transform] duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FA243E] motion-reduce:transition-none"
        />
      </label>
      <div className="mt-1 flex justify-between font-mono text-[10px] tabular-nums text-zinc-500">
        <span>v1</span>
        <span>v4</span>
      </div>
    </section>
  );
}
```
