# Live Plan Checklist

> Four-step plan moving through queued, running and done with per-step durations.

- **Slug:** `live-plan-checklist`
- **Category:** Streaming & Reasoning (`streaming-reasoning`)
- **Docs:** https://statecraft.dev/patterns/live-plan-checklist
- **Markdown:** https://statecraft.dev/patterns/live-plan-checklist.md
- **Registry JSON:** https://statecraft.dev/r/live-plan-checklist.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/live-plan-checklist.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** motion, lucide-react

## What is Live Plan Checklist?

Live Plan Checklist is a free Statecraft pattern in Streaming & Reasoning. Four-step plan moving through queued, running and done with per-step durations.

## When to use it

Use Live Plan Checklist when an agent streams tokens, reasoning, or a live plan and the UI must stay stable.

## How to install it with shadcn/CLI

Install Live Plan Checklist with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/live-plan-checklist.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/live-plan-checklist.md or call https://statecraft.dev/api/patterns/live-plan-checklist.

## States

- `idle`
- `running`
- `done`
- `error`

## Props

- `state`: `"idle" | "running" | "done" | "error" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/live-plan-checklist`.
3. Pass `state` from your agent run (`idle` | `running` | `done` | `error`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Play, RotateCw, X } from "lucide-react";

type Phase = "idle" | "running" | "done" | "error";
type StepStatus = "queued" | "running" | "done" | "failed";
type Run = { phase: Phase; from: number; loop: boolean };

const STEPS = [
  { title: "Map the billing schema", ms: 1200 },
  { title: "Write the migration", ms: 2100 },
  { title: "Backfill 1,284 invoices", ms: 1700 },
  { title: "Run the test suite", ms: 1300 },
];
const STARTS = STEPS.map((_, index) => STEPS.slice(0, index).reduce((sum, step) => sum + step.ms, 0));
const TOTAL = STEPS.reduce((sum, step) => sum + step.ms, 0);
const FAILED_STEP = 2;
const FAILED_AT = (STARTS[FAILED_STEP] ?? 0) + 800;

const BUTTON =
  "flex h-7 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium transition-colors outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#FA243E]";

function initial(state?: Phase): Run {
  if (state === "idle") return { phase: "idle", from: 0, loop: false };
  if (state === "done") return { phase: "done", from: TOTAL, loop: false };
  if (state === "error") return { phase: "error", from: FAILED_AT, loop: false };
  return { phase: "running", from: 0, loop: state === "running" };
}

function StatusMark({ status, reduce }: { status: StepStatus; reduce: boolean }) {
  return (
    <span className="relative grid size-[18px] shrink-0 place-items-center">
      <AnimatePresence initial={false}>
        <motion.span
          key={status}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6 }}
          transition={reduce ? { duration: 0 } : { type: "spring", duration: 0.28, bounce: 0.25 }}
          className="absolute inset-0 grid place-items-center"
        >
          {status === "queued" && (
            <span className="size-3.5 rounded-full border-[1.5px] border-zinc-300 dark:border-zinc-600" />
          )}
          {status === "running" && (
            <span className="size-4 animate-spin rounded-full border-2 border-rose-500/25 border-t-rose-500 motion-reduce:animate-none" />
          )}
          {status === "done" && (
            <span className="grid size-[18px] place-items-center rounded-md bg-emerald-500 text-white">
              <Check className="size-3" strokeWidth={3} />
            </span>
          )}
          {status === "failed" && (
            <span className="grid size-[18px] place-items-center rounded-md bg-rose-500 text-white">
              <X className="size-3" strokeWidth={3} />
            </span>
          )}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function LivePlanChecklist({
  state,
}: {
  state?: "idle" | "running" | "done" | "error";
}) {
  const reduce = useReducedMotion() ?? false;
  const [run, setRun] = useState<Run>(() => initial(state));
  const [elapsed, setElapsed] = useState(run.from);

  useEffect(() => setRun(initial(state)), [state]);

  useEffect(() => {
    setElapsed(run.from);
    if (run.phase !== "running") return;
    const start = performance.now() - run.from;
    const timer = window.setInterval(() => {
      const next = performance.now() - start;
      if (next < TOTAL) setElapsed(next);
      else if (!run.loop) setRun({ phase: "done", from: TOTAL, loop: false });
      else if (next > TOTAL + 900) setRun({ phase: "running", from: 0, loop: true });
      else setElapsed(TOTAL);
    }, 80);
    return () => window.clearInterval(timer);
  }, [run]);

  const statusOf = (index: number): StepStatus => {
    const start = STARTS[index] ?? 0;
    if (elapsed >= start + (STEPS[index]?.ms ?? 0)) return "done";
    if (run.phase === "idle" || elapsed < start) return "queued";
    return run.phase === "error" ? "failed" : "running";
  };
  const statuses = STEPS.map((_, index) => statusOf(index));
  const complete = statuses.filter((status) => status === "done").length;

  return (
    <div className="mx-auto w-full max-w-none rounded-[18px] border border-zinc-200 bg-white p-2 text-left text-zinc-950 shadow-sm shadow-zinc-900/4 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50 [corner-shape:squircle] h-[440px]">
      <div className="flex h-9 items-center justify-between pr-1 pl-2.5">
        <p className="text-[13px] font-semibold tracking-tight">Move billing to v2</p>
        {run.phase === "idle" ? (
          <button
            type="button"
            onClick={() => setRun({ phase: "running", from: 0, loop: false })}
            className={`${BUTTON} bg-[#FA243E] text-white hover:bg-rose-700`}
          >
            <Play className="size-3 fill-current" />
            Run plan
          </button>
        ) : (
          <span
            aria-live="polite"
            aria-label={`${complete} of ${STEPS.length} steps done`}
            className="pr-1.5 font-mono text-xs text-zinc-500 tabular-nums dark:text-zinc-400"
          >
            {complete}/{STEPS.length}
          </span>
        )}
      </div>

      <div className="mx-2.5 mt-1 mb-2 h-[3px] overflow-hidden rounded-full bg-zinc-100 dark:bg-white/8">
        <motion.div
          initial={false}
          animate={{ scaleX: complete / STEPS.length }}
          transition={reduce ? { duration: 0 } : { type: "spring", duration: 0.28, bounce: 0 }}
          className={`h-full origin-left rounded-full ${run.phase === "error" ? "bg-rose-500" : "bg-emerald-500"}`}
        />
      </div>

      <ol>
        {STEPS.map((step, index) => {
          const status = statuses[index] ?? "queued";
          const spent = Math.min(Math.max(elapsed - (STARTS[index] ?? 0), 0), step.ms);
          return (
            <li
              key={step.title}
              aria-label={`${step.title}, ${status}`}
              className={`flex h-[38px] items-center gap-2.5 rounded-xl pr-2 pl-2.5 transition-colors duration-200 ${
                status === "running"
                  ? "bg-rose-50 dark:bg-rose-500/10"
                  : status === "failed"
                    ? "bg-rose-50 dark:bg-rose-500/10"
                    : ""
              }`}
            >
              <StatusMark status={status} reduce={reduce} />
              <span
                className={`min-w-0 flex-1 truncate text-[13px] transition-colors duration-200 ${
                  status === "queued"
                    ? "text-zinc-500 dark:text-zinc-400"
                    : status === "done"
                      ? "text-zinc-600 dark:text-zinc-300"
                      : "font-medium"
                }`}
              >
                {step.title}
              </span>
              {status === "failed" ? (
                <button
                  type="button"
                  onClick={() => setRun({ phase: "running", from: STARTS[index] ?? 0, loop: false })}
                  className={`${BUTTON} -mr-1 text-rose-700 hover:bg-rose-100 dark:text-rose-300 dark:hover:bg-rose-500/15`}
                >
                  <RotateCw className="size-3" />
                  Retry
                </button>
              ) : (
                <span className="font-mono text-xs text-zinc-500 tabular-nums dark:text-zinc-400">
                  {status === "queued" ? "Queued" : `${(spent / 1000).toFixed(1)}s`}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
```
