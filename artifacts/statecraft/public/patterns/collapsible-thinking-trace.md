# Collapsible Thinking Trace

> Pulsing Thinking pill with a live timer that unfolds into structured reasoning steps.

- **Slug:** `collapsible-thinking-trace`
- **Category:** Streaming & Reasoning (`streaming-reasoning`)
- **Docs:** https://statecraft.dev/patterns/collapsible-thinking-trace
- **Markdown:** https://statecraft.dev/patterns/collapsible-thinking-trace.md
- **Registry JSON:** https://statecraft.dev/r/collapsible-thinking-trace.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/collapsible-thinking-trace.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** motion, lucide-react

## What is Collapsible Thinking Trace?

Collapsible Thinking Trace is a free Statecraft pattern in Streaming & Reasoning. Pulsing Thinking pill with a live timer that unfolds into structured reasoning steps.

## When to use it

Use Collapsible Thinking Trace when an agent streams tokens, reasoning, or a live plan and the UI must stay stable.

## How to install it with shadcn/CLI

Install Collapsible Thinking Trace with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/collapsible-thinking-trace.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/collapsible-thinking-trace.md or call https://statecraft.dev/api/patterns/collapsible-thinking-trace.

## States

- `idle`
- `running`
- `done`

## Props

- `state`: `"idle" | "running" | "done" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/collapsible-thinking-trace`.
3. Pass `state` from your agent run (`idle` | `running` | `done`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useEffect, useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown, FileText, GitCompare, Lightbulb, Play, Search } from "lucide-react";

type Phase = "idle" | "running" | "done";
type Run = { phase: Phase; hold: boolean };

const STEPS = [
  { at: 0, Icon: Search, title: "Find where sessions expire", detail: "3 matches in auth/session.ts" },
  { at: 1500, Icon: FileText, title: "Read the refresh handler", detail: "Expiry is stored in seconds" },
  { at: 3100, Icon: GitCompare, title: "Compare with the caller", detail: "The caller passes milliseconds" },
  { at: 4700, Icon: Lightbulb, title: "Settle on a cause", detail: "A unit mismatch, not a race" },
];
const TOTAL = 6400;

const FOCUS =
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA243E]";

export default function CollapsibleThinkingTrace({
  state,
}: {
  state?: "idle" | "running" | "done" | "error";
}) {
  const reduce = useReducedMotion();
  const id = useId();
  const [run, setRun] = useState<Run>({ phase: "idle", hold: false });
  const [elapsed, setElapsed] = useState(0);
  const [open, setOpen] = useState(true);

  const spring = reduce
    ? { duration: 0 }
    : { type: "spring" as const, duration: 0.28, bounce: 0.08 };

  useEffect(() => {
    if (state === "idle" || state === "done") {
      setElapsed(state === "done" ? TOTAL : 0);
      setOpen(false);
      setRun({ phase: state, hold: false });
    } else {
      setElapsed(0);
      setOpen(true);
      setRun({ phase: "running", hold: state === "running" });
    }
  }, [state]);

  useEffect(() => {
    if (run.phase !== "running") return;
    const start = performance.now();
    const timer = window.setInterval(() => {
      const next = performance.now() - start;
      if (next >= TOTAL && !run.hold) {
        setElapsed(TOTAL);
        setOpen(false);
        setRun({ phase: "done", hold: false });
      } else {
        setElapsed(next);
      }
    }, 100);
    return () => window.clearInterval(timer);
  }, [run]);

  function start() {
    setElapsed(0);
    setOpen(true);
    setRun({ phase: "running", hold: false });
  }

  const { phase } = run;
  const visible = STEPS.filter((step) => elapsed >= step.at);
  const seconds = `${(elapsed / 1000).toFixed(1)}s`;

  return (
    <div className="mx-auto flex  w-full max-w-none flex-col rounded-[18px] border border-zinc-200 bg-white p-3.5 text-left text-zinc-950 shadow-sm shadow-zinc-900/4 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50 [corner-shape:squircle]">
      {phase === "idle" ? (
        <button
          type="button"
          onClick={start}
          className={`flex h-8 shrink-0 items-center gap-2 self-start rounded-full border border-zinc-200 px-3 text-xs font-medium transition-colors hover:bg-zinc-50 dark:border-white/10 dark:hover:bg-white/5 ${FOCUS}`}
        >
          <Play className="size-3 fill-current" />
          Start thinking
        </button>
      ) : (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-trace`}
          onClick={() => setOpen((value) => !value)}
          className={`flex h-8 shrink-0 items-center gap-2 self-start rounded-full border px-3 text-xs font-medium transition-colors ${FOCUS} ${
            phase === "running"
              ? "border-rose-200 bg-rose-50 text-rose-800 hover:bg-rose-100/70 dark:border-rose-400/20 dark:bg-rose-500/10 dark:text-rose-200 dark:hover:bg-rose-500/15"
              : "border-zinc-200 hover:bg-zinc-50 dark:border-white/10 dark:hover:bg-white/5"
          }`}
        >
          <span
            className={`size-2 rounded-full ${
              phase === "running"
                ? "animate-pulse bg-rose-500 motion-reduce:animate-none"
                : "bg-emerald-500"
            }`}
          />
          <span>{phase === "running" ? "Thinking" : "Thought for"}</span>
          <span className="font-mono tabular-nums">{seconds}</span>
          <ChevronDown
            className={`size-3.5 opacity-60 transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
          />
        </button>
      )}

      <div id={`${id}-trace`} className="relative mt-3 min-h-0 flex-1">
        <AnimatePresence initial={false}>
          {open && phase !== "idle" ? (
            <motion.ol
              key="trace"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={spring}
              className="absolute inset-0 flex flex-col overflow-y-auto px-1 [scrollbar-width:none]"
            >
              {visible.map((step, index) => {
                const working = phase === "running" && index === visible.length - 1;
                return (
                  <motion.li
                    key={step.title}
                    layout={!reduce}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={spring}
                    className={`relative flex min-h-[39px] gap-2.5 ${visible.length >= 3 ? "flex-1" : "h-[39px]"}`}
                  >
                    {index < visible.length - 1 && (
                      <span className="absolute top-5 bottom-0.5 left-[7px] w-px bg-zinc-200 dark:bg-white/12" />
                    )}
                    <span
                      className={`relative z-[1] grid size-[15px] shrink-0 place-items-center rounded-full bg-white ring-4 ring-white dark:bg-[#111113] dark:ring-[#111113] ${
                        working ? "text-rose-500" : "text-zinc-500 dark:text-zinc-400"
                      }`}
                    >
                      <step.Icon className="size-[13px]" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-[13px] leading-[17px] font-medium">{step.title}</span>
                      <span className="block truncate text-xs leading-4 text-zinc-500 dark:text-zinc-400">
                        {step.detail}
                      </span>
                    </span>
                  </motion.li>
                );
              })}
            </motion.ol>
          ) : (
            <motion.div
              key={phase}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={spring}
              className="absolute inset-0 overflow-y-auto px-1 text-[13px] leading-5 text-zinc-700 dark:text-zinc-300"
            >
              {phase === "done" && (
                <p>
                  Sessions end early because the refresh handler expects seconds and gets milliseconds.
                  Convert the value once, in{" "}
                  <code className="rounded-[5px] bg-zinc-100 px-1 py-px font-mono text-xs dark:bg-white/8">
                    refresh()
                  </code>
                  , and the early sign-outs stop.
                </p>
              )}
              {phase === "idle" && <p>Why are people being signed out after a few seconds?</p>}
              {phase === "running" && (
                <p className="text-zinc-500 dark:text-zinc-400">{visible[visible.length - 1]?.title}</p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
```
