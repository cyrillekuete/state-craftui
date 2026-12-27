# Subagent Run Tree

> Orchestrator spawning Researcher, Coder and Reviewer subagents with live status, duration and rolled-up spend.

- **Slug:** `subagent-run-tree`
- **Category:** Multi-Agent & Artifacts (`multi-agent-artifacts`)
- **Docs:** https://statecraft.dev/patterns/subagent-run-tree
- **Markdown:** https://statecraft.dev/patterns/subagent-run-tree.md
- **Registry JSON:** https://statecraft.dev/r/subagent-run-tree.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/subagent-run-tree.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** motion, lucide-react

## What is Subagent Run Tree?

Subagent Run Tree is a free Statecraft pattern in Multi-Agent & Artifacts. Orchestrator spawning Researcher, Coder and Reviewer subagents with live status, duration and rolled-up spend.

## When to use it

Use Subagent Run Tree when several agents, traces, artifacts, or spend signals need a compact status view.

## How to install it with shadcn/CLI

Install Subagent Run Tree with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/subagent-run-tree.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/subagent-run-tree.md or call https://statecraft.dev/api/patterns/subagent-run-tree.

## States

- `idle`
- `running`
- `done`
- `error`

## Props

- `state`: `"idle" | "running" | "done" | "error" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/subagent-run-tree`.
3. Pass `state` from your agent run (`idle` | `running` | `done` | `error`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Check, LoaderCircle, Play, RotateCw, Workflow, X } from "lucide-react";

type State = "idle" | "running" | "done" | "error";
type Mode = "idle" | "running" | "retrying" | "done" | "error";
type Status = "queued" | "running" | "done" | "failed";

const AGENTS = [
  { name: "Researcher", start: 400, length: 3200, cost: 0.05, working: "Reading the billing API changelog", result: "Found 2 breaking changes in the billing API" },
  { name: "Coder", start: 700, length: 4600, cost: 0.08, working: "Updating the invoice webhook handler", result: "Changed 4 files, all types pass" },
  { name: "Reviewer", start: 1000, length: 3900, cost: 0.03, working: "Checking webhook signatures", result: "Approved with one naming note" },
];
const ORCHESTRATOR_COST = 0.02;
const RUN_MS = 5500;
const RETRY_MS = 2400;
const FAILED_AGENT = 2;

export default function SubagentRunTree({ state }: { state?: State }) {
  return <RunTree key={state ?? "auto"} state={state} />;
}

function RunTree({ state }: { state?: State }) {
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<Mode>(state ?? "running");
  const [ms, setMs] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const live = mode === "running" || mode === "retrying";
  const hold = state === "running";

  useEffect(() => {
    if (!live) return;
    const start = performance.now();
    setMs(0);
    const tick = setInterval(() => setMs(performance.now() - start), 100);
    const end = hold ? undefined : setTimeout(() => setMode("done"), mode === "retrying" ? RETRY_MS : RUN_MS);
    return () => {
      clearInterval(tick);
      clearTimeout(end);
    };
  }, [mode, live, hold]);

  function inspect(i: number): { status: Status; time: number; share: number } {
    const agent = AGENTS[i];
    if (mode === "idle") return { status: "queued", time: 0, share: 0 };
    if (i === FAILED_AGENT && mode === "error") return { status: "failed", time: 2100, share: 0.4 };
    if (i === FAILED_AGENT && mode === "retrying")
      return { status: "running", time: ms, share: 0.4 + 0.6 * Math.min(1, ms / RETRY_MS) };
    if (mode !== "running") return { status: "done", time: agent.length, share: 1 };
    const time = ms - agent.start;
    if (time < 0) return { status: "queued", time: 0, share: 0 };
    // A pinned "running" state keeps the longest agent working.
    if (time >= agent.length && !(hold && i === 1)) return { status: "done", time: agent.length, share: 1 };
    return { status: "running", time, share: Math.min(1, time / agent.length) };
  }

  const rows = AGENTS.map((agent, i) => ({ ...agent, ...inspect(i) }));
  const spend = mode === "idle" ? 0 : ORCHESTRATOR_COST + rows.reduce((sum, r) => sum + r.cost * r.share, 0);
  const finished = rows.filter((r) => r.status === "done").length;
  const firstLive = rows.findIndex((r) => r.status === "running");
  const focus = selected ?? (mode === "error" ? FAILED_AGENT : mode === "done" ? 1 : firstLive);
  const focused = focus >= 0 ? rows[focus] : undefined;
  const message = !focused
    ? "Three subagents are ready to work in parallel."
    : focused.status === "queued"
      ? "Waiting for the orchestrator"
      : focused.status === "running"
        ? focused.working
        : focused.status === "failed"
          ? "Test sandbox timed out after 2.1s"
          : focused.result;

  const action =
    "flex h-7 shrink-0 items-center gap-1.5 rounded-[10px] border border-zinc-200 px-2.5 text-xs font-medium transition hover:bg-zinc-50 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 dark:border-white/[0.1] dark:hover:bg-white/[0.06]";

  return (
    <section
      aria-label="Subagent run"
      className="w-full max-w-none rounded-2xl border border-zinc-200 bg-white p-3 text-zinc-950 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50 [corner-shape:squircle] h-[440px]"
    >
      <header className="flex h-10 items-center gap-2.5">
        <span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-900">
          <Workflow aria-hidden className="size-4" />
        </span>
        <div className="min-w-0">
          <h3 className="text-[13px] font-medium leading-4">Orchestrator</h3>
          <p role="status" className="text-[11px] leading-4 text-zinc-500 dark:text-zinc-400">
            {mode === "idle" ? "Ready to start" : mode === "error" ? "1 agent failed" : `${finished} of 3 finished`}
          </p>
        </div>
        <div className="ml-auto text-right">
          <p className="font-mono text-[15px] font-medium leading-4 tabular-nums">${spend.toFixed(2)}</p>
          <p className="text-[11px] leading-4 text-zinc-500 dark:text-zinc-400">total spend</p>
        </div>
      </header>

      <ul className="relative ml-4 mt-1">
        {rows.map((row, i) => {
          const visible = row.status !== "queued" || mode === "idle";
          return (
            <li key={row.name} className="relative pl-4">
              <span
                aria-hidden
                className={`absolute left-0 top-0 w-px bg-zinc-200 dark:bg-white/[0.12] ${i === 2 ? "h-3" : "h-full"}`}
              />
              <span
                aria-hidden
                className="absolute left-0 top-1.5 h-3 w-3 rounded-bl-lg border-b border-l border-zinc-200 dark:border-white/[0.12]"
              />
              <motion.button
                type="button"
                aria-pressed={focus === i}
                onClick={() => setSelected(i)}
                initial={false}
                animate={{ opacity: visible ? 1 : 0.4, x: visible || reduce ? 0 : -6 }}
                transition={reduce ? { duration: 0 } : { type: "spring", duration: 0.28, bounce: 0.12 }}
                className={`flex h-9 w-full items-center gap-2 rounded-[10px] px-2 text-left text-xs transition-colors focus-visible:outline-2 focus-visible:outline-rose-600 ${
                  focus === i ? "bg-zinc-100 dark:bg-white/[0.07]" : "hover:bg-zinc-50 dark:hover:bg-white/[0.04]"
                }`}
              >
                <StatusIcon status={row.status} />
                <span className="font-medium">{row.name}</span>
                <span className="ml-auto font-mono text-[11px] tabular-nums text-zinc-500 dark:text-zinc-400">
                  {row.status === "queued" ? "queued" : `${(row.time / 1000).toFixed(1)}s`}
                </span>
                <span className="w-10 text-right font-mono text-[11px] tabular-nums">
                  ${(row.cost * row.share).toFixed(2)}
                </span>
              </motion.button>
            </li>
          );
        })}
      </ul>

      <footer className="mt-2 flex h-9 items-end gap-2 border-t border-zinc-200 dark:border-white/[0.08]">
        <p className="flex h-7 min-w-0 flex-1 items-center text-xs text-zinc-600 dark:text-zinc-400">
          <span className="truncate" title={message}>
            {message}
          </span>
        </p>
        {mode === "idle" && (
          <button type="button" className={action} onClick={() => setMode("running")}>
            <Play aria-hidden className="size-3" />
            Run
          </button>
        )}
        {mode === "error" && (
          <button
            type="button"
            className={action}
            onClick={() => {
              setSelected(null);
              setMode("retrying");
            }}
          >
            <RotateCw aria-hidden className="size-3" />
            Retry
          </button>
        )}
      </footer>
    </section>
  );
}

function StatusIcon({ status }: { status: Status }) {
  if (status === "running")
    return (
      <LoaderCircle
        aria-label="Running"
        className="size-3.5 shrink-0 animate-spin text-rose-500 motion-reduce:animate-none"
      />
    );
  if (status === "done")
    return <Check aria-label="Done" className="size-3.5 shrink-0 text-emerald-500" strokeWidth={2.5} />;
  if (status === "failed") return <X aria-label="Failed" className="size-3.5 shrink-0 text-rose-500" strokeWidth={2.5} />;
  return (
    <span
      role="img"
      aria-label="Queued"
      className="mx-[2px] size-2.5 shrink-0 rounded-full border-[1.5px] border-zinc-300 dark:border-zinc-600"
    />
  );
}
```
