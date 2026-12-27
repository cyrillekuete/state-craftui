# Scheduled Routine & Trigger Card

> Automation card with a cron trigger, last-run status, active toggle and expandable run log.

- **Slug:** `scheduled-routine-card`
- **Category:** Workflows & Canvas (`workflows-canvas`)
- **Docs:** https://statecraft.dev/patterns/scheduled-routine-card
- **Markdown:** https://statecraft.dev/patterns/scheduled-routine-card.md
- **Registry JSON:** https://statecraft.dev/r/scheduled-routine-card.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/scheduled-routine-card.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** none

## What is Scheduled Routine & Trigger Card?

Scheduled Routine & Trigger Card is a free Statecraft pattern in Workflows & Canvas. Automation card with a cron trigger, last-run status, active toggle and expandable run log.

## When to use it

Use Scheduled Routine & Trigger Card when a workflow, canvas, eval, or generative UI needs a compact interactive control.

## How to install it with shadcn/CLI

Install Scheduled Routine & Trigger Card with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/scheduled-routine-card.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/scheduled-routine-card.md or call https://statecraft.dev/api/patterns/scheduled-routine-card.

## States

- `idle`
- `running`
- `done`

## Props

- `state`: `"idle" | "running" | "done" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/scheduled-routine-card`.
3. Pass `state` from your agent run (`idle` | `running` | `done`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useState } from "react";

type State = "idle" | "running" | "done" | "error";

const LOG = ["08:00 Started weekly digest", "08:01 Pulled 14 threads", "08:02 Sent recap to #ops"];

export default function ScheduledRoutineCard({ state }: { state?: State }) {
  const [on, setOn] = useState(state !== "idle");
  const [open, setOpen] = useState(state === "done" || state === "running");
  const status = !on ? "Paused" : state === "running" ? "Running" : "Last run ok";

  return (
    <section className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-3.5 text-left text-zinc-950 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50" aria-label="Scheduled routine">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[13px] font-semibold">Weekly digest</p>
          <p className="mt-1 font-mono text-[11px] tabular-nums text-zinc-500 dark:text-zinc-400">Every Mon · 08:00</p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-label="Toggle routine"
          onClick={() => setOn((value) => !value)}
          className={`relative h-5 w-9 rounded-full outline-none focus-visible:outline-2 focus-visible:outline-[#2563EB] ${on ? "bg-[#2563EB]" : "bg-zinc-200 dark:bg-white/15"}`}
        >
          <span className={`absolute top-0.5 size-4 rounded-full bg-white transition-transform ${on ? "left-4" : "left-0.5"}`} />
        </button>
      </div>
      <button type="button" onClick={() => setOpen((value) => !value)} className="mt-3 flex w-full items-center gap-2 text-xs text-zinc-500">
        <span className={`size-1.5 rounded-full ${!on ? "bg-zinc-400" : state === "running" ? "bg-blue-500" : "bg-emerald-500"}`} />
        {status}
        <span className="ml-auto">{open ? "Hide log" : "Show log"}</span>
      </button>
      {open && (
        <ul className="mt-2 space-y-1 rounded-xl bg-zinc-50 p-2.5 font-mono text-[11px] tabular-nums text-zinc-600 dark:bg-[#18181B] dark:text-zinc-300">
          {LOG.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
```
