# Streaming Activity Bar

> Single-line status strip with pulsing dot, live timer, rotating step label and a Stop button.

- **Slug:** `streaming-activity-bar`
- **Category:** Streaming & Reasoning (`streaming-reasoning`)
- **Docs:** https://statecraft.dev/patterns/streaming-activity-bar
- **Markdown:** https://statecraft.dev/patterns/streaming-activity-bar.md
- **Registry JSON:** https://statecraft.dev/r/streaming-activity-bar.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/streaming-activity-bar.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** motion, lucide-react

## What is Streaming Activity Bar?

Streaming Activity Bar is a free Statecraft pattern in Streaming & Reasoning. Single-line status strip with pulsing dot, live timer, rotating step label and a Stop button.

## When to use it

Use Streaming Activity Bar when an agent streams tokens, reasoning, or a live plan and the UI must stay stable.

## How to install it with shadcn/CLI

Install Streaming Activity Bar with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/streaming-activity-bar.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/streaming-activity-bar.md or call https://statecraft.dev/api/patterns/streaming-activity-bar.

## States

- `idle`
- `running`
- `done`

## Props

- `state`: `"idle" | "running" | "done" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/streaming-activity-bar`.
3. Pass `state` from your agent run (`idle` | `running` | `done`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Play, RotateCcw, Square } from "lucide-react";

type Phase = "idle" | "running" | "done" | "stopped";
type Run = { phase: Phase; from: number; hold: boolean };

const LABELS = [
  "Reading 14 files",
  "Searching the changelog",
  "Drafting the migration",
  "Running 38 tests",
  "Writing a summary",
];
const LABEL_MS = 2480;
const TOTAL = LABELS.length * LABEL_MS;

const DOT: Record<Phase, string> = {
  idle: "bg-zinc-400 dark:bg-zinc-500",
  running: "bg-rose-500",
  done: "bg-emerald-500",
  stopped: "bg-amber-500",
};

function initial(state?: "idle" | "running" | "done" | "error"): Run {
  if (state === "idle") return { phase: "idle", from: 0, hold: false };
  if (state === "done") return { phase: "done", from: TOTAL, hold: false };
  return { phase: "running", from: 0, hold: state === "running" };
}

export default function StreamingActivityBar({
  state,
}: {
  state?: "idle" | "running" | "done" | "error";
}) {
  const reduce = useReducedMotion();
  const [run, setRun] = useState<Run>(() => initial(state));
  const [elapsed, setElapsed] = useState(run.from);

  useEffect(() => setRun(initial(state)), [state]);

  useEffect(() => {
    setElapsed(run.from);
    if (run.phase !== "running") return;
    const start = performance.now() - run.from;
    const timer = window.setInterval(() => {
      const next = performance.now() - start;
      if (next >= TOTAL && !run.hold) setRun({ phase: "done", from: TOTAL, hold: false });
      else setElapsed(next);
    }, 100);
    return () => window.clearInterval(timer);
  }, [run]);

  const { phase } = run;
  const label =
    phase === "idle"
      ? "Ready to run"
      : phase === "done"
        ? "Migration ready to review"
        : phase === "stopped"
          ? "Stopped by you"
          : LABELS[Math.floor(elapsed / LABEL_MS) % LABELS.length];

  const action =
    phase === "running"
      ? { text: "Stop", Icon: Square, run: () => setRun({ phase: "stopped", from: elapsed, hold: false }) }
      : phase === "stopped"
        ? { text: "Resume", Icon: Play, run: () => setRun({ phase: "running", from: elapsed, hold: false }) }
        : {
            text: phase === "idle" ? "Start" : "Rerun",
            Icon: phase === "idle" ? Play : RotateCcw,
            run: () => setRun({ phase: "running", from: 0, hold: false }),
          };

  return (
    <div className="mx-auto flex h-[440px] w-full max-w-none items-center gap-2.5 rounded-2xl border border-zinc-200 bg-white pr-2 pl-3.5 text-left text-zinc-950 shadow-sm shadow-zinc-900/4 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50 [corner-shape:squircle]">
      <span className="relative size-2 shrink-0">
        {phase === "running" && (
          <span className="absolute inset-0 animate-ping rounded-full bg-rose-500/60 motion-reduce:hidden" />
        )}
        <span className={`absolute inset-0 rounded-full transition-colors duration-200 ${DOT[phase]}`} />
      </span>

      <span role="status" className="relative h-5 min-w-0 flex-1 overflow-hidden text-[13px] leading-5 font-medium">
        <AnimatePresence initial={false}>
          <motion.span
            key={label}
            initial={{ y: reduce ? 0 : 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: reduce ? 0 : -16, opacity: 0 }}
            transition={reduce ? { duration: 0 } : { type: "spring", duration: 0.28, bounce: 0 }}
            className="absolute inset-0 truncate"
          >
            {label}
          </motion.span>
        </AnimatePresence>
      </span>

      <span className="shrink-0 font-mono text-xs text-zinc-500 tabular-nums dark:text-zinc-400">
        {(elapsed / 1000).toFixed(1)}s
      </span>

      <button
        type="button"
        onClick={action.run}
        className="flex h-8 w-[82px] shrink-0 items-center justify-center gap-1.5 rounded-[10px] bg-zinc-100 text-xs font-medium text-zinc-800 transition-[background-color,transform] outline-none hover:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#FA243E] active:scale-[0.97] dark:bg-white/8 dark:text-zinc-100 dark:hover:bg-white/12"
      >
        <action.Icon className={`size-3 ${phase === "done" ? "" : "fill-current"}`} />
        {action.text}
      </button>
    </div>
  );
}
```
