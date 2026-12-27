# Agent Spend & Health Pill

> Header telemetry pill with run cost, success rate and active runs that expands into a breakdown.

- **Slug:** `agent-spend-health-pill`
- **Category:** Multi-Agent & Artifacts (`multi-agent-artifacts`)
- **Docs:** https://statecraft.dev/patterns/agent-spend-health-pill
- **Markdown:** https://statecraft.dev/patterns/agent-spend-health-pill.md
- **Registry JSON:** https://statecraft.dev/r/agent-spend-health-pill.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/agent-spend-health-pill.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** motion, lucide-react

## What is Agent Spend & Health Pill?

Agent Spend & Health Pill is a free Statecraft pattern in Multi-Agent & Artifacts. Header telemetry pill with run cost, success rate and active runs that expands into a breakdown.

## When to use it

Use Agent Spend & Health Pill when several agents, traces, artifacts, or spend signals need a compact status view.

## How to install it with shadcn/CLI

Install Agent Spend & Health Pill with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/agent-spend-health-pill.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/agent-spend-health-pill.md or call https://statecraft.dev/api/patterns/agent-spend-health-pill.

## States

- `idle`
- `running`

## Props

- `state`: `"idle" | "running" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/agent-spend-health-pill`.
3. Pass `state` from your agent run (`idle` | `running`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, ChevronDown, LoaderCircle } from "lucide-react";

type State = "idle" | "running" | "done" | "error";

const RUNS = [
  { name: "Triage inbox", age: "now" },
  { name: "Sync CRM notes", age: "now" },
  { name: "Draft weekly recap", age: "now" },
  { name: "Tag support calls", age: "6m" },
];
const ACTIVE_RUNS = 3;
const SPLIT = [
  { label: "Model calls", share: 0.71, color: "bg-rose-600" },
  { label: "Tools", share: 0.21, color: "bg-zinc-500 dark:bg-zinc-400" },
  { label: "Embeddings", share: 0.08, color: "bg-zinc-300 dark:bg-zinc-600" },
];

export default function AgentSpendHealthPill({ state }: { state?: State }) {
  return <SpendPill key={state ?? "auto"} state={state} />;
}

function SpendPill({ state }: { state?: State }) {
  const reduce = useReducedMotion();
  const panelId = useId();
  const auto = state === undefined;
  const running = auto || state === "running";
  const [ms, setMs] = useState(0);
  const [open, setOpen] = useState(false);
  const touched = useRef(false);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!running) return;
    const start = performance.now();
    const tick = setInterval(() => setMs(performance.now() - start), 200);
    return () => clearInterval(tick);
  }, [running]);

  // Demo only: reveals the breakdown once, unless someone gets there first.
  useEffect(() => {
    if (!auto) return;
    const id = setTimeout(() => {
      if (!touched.current) setOpen(true);
    }, 2200);
    return () => clearTimeout(id);
  }, [auto]);

  const cost = auto ? Math.min(0.42, 0.31 + ms * 0.00002) : 0.42 + (running ? ms * 0.00001 : 0);
  const active = running ? ACTIVE_RUNS : 0;

  return (
    <section
      aria-label="Agent runs"
      className="relative h-[440px] w-full max-w-none overflow-hidden rounded-2xl border border-zinc-200 bg-white text-zinc-950 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50 [corner-shape:squircle]"
    >
      <div
        onPointerDown={() => (touched.current = true)}
        onKeyDown={(e) => {
          touched.current = true;
          if (e.key === "Escape" && open) {
            e.stopPropagation();
            setOpen(false);
            trigger.current?.focus({ preventScroll: true });
          }
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
        }}
      >
        <header className="flex h-12 items-center justify-between border-b border-zinc-200 px-3 dark:border-white/[0.08]">
          <h3 className="text-[13px] font-medium">Runs</h3>
          <button
            ref={trigger}
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={`Run cost $${cost.toFixed(2)}, 98.4% success, ${active} active. Toggle breakdown`}
            onClick={() => setOpen((v) => !v)}
            className="flex h-8 items-center gap-2 rounded-full border border-zinc-200 bg-white pl-2.5 pr-2 font-mono text-xs tabular-nums transition hover:border-zinc-300 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 dark:border-white/[0.1] dark:bg-[#18181B] dark:hover:border-white/20"
          >
            <span
              className={`size-1.5 rounded-full ${
                running ? "animate-pulse bg-rose-500 motion-reduce:animate-none" : "bg-zinc-400 dark:bg-zinc-500"
              }`}
            />
            <span className="font-medium">${cost.toFixed(2)}</span>
            <span aria-hidden className="h-3 w-px bg-zinc-200 dark:bg-white/[0.14]" />
            <span className="text-emerald-700 dark:text-emerald-400">98.4%</span>
            <span aria-hidden className="h-3 w-px bg-zinc-200 dark:bg-white/[0.14]" />
            <span>
              {active} <span className="font-sans text-zinc-500 dark:text-zinc-400">active</span>
            </span>
            <ChevronDown
              aria-hidden
              className={`size-3 text-zinc-500 transition-transform duration-200 motion-reduce:transition-none dark:text-zinc-400 ${
                open ? "rotate-180" : ""
              }`}
            />
          </button>
        </header>

        <AnimatePresence>
          {open && (
            <motion.div
              id={panelId}
              role="group"
              aria-label="Spend breakdown"
              tabIndex={-1}
              initial={{ opacity: 0, scale: reduce ? 1 : 0.95, y: reduce ? 0 : -6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: reduce ? 1 : 0.97, y: reduce ? 0 : -4 }}
              transition={reduce ? { duration: 0 } : { type: "spring", duration: 0.24, bounce: 0.12 }}
              className="absolute right-2 top-[46px] z-10 w-[236px] origin-top-right rounded-xl border border-zinc-200 bg-white p-3 shadow-lg shadow-zinc-950/10 outline-none dark:border-white/[0.12] dark:bg-[#1c1c1f] dark:shadow-black/40"
            >
              <div aria-hidden className="flex h-1.5 gap-0.5 overflow-hidden rounded-full">
                {SPLIT.map((part) => (
                  <span key={part.label} className={part.color} style={{ width: `${part.share * 100}%` }} />
                ))}
              </div>
              <dl className="mt-2.5 space-y-1.5 text-xs">
                {SPLIT.map((part) => (
                  <div key={part.label} className="flex items-center gap-2">
                    <span aria-hidden className={`size-1.5 rounded-full ${part.color}`} />
                    <dt className="text-zinc-600 dark:text-zinc-400">{part.label}</dt>
                    <dd className="ml-auto font-mono tabular-nums">${(cost * part.share).toFixed(2)}</dd>
                  </div>
                ))}
              </dl>
              <dl className="mt-2.5 grid grid-cols-2 gap-2 border-t border-zinc-200 pt-2.5 dark:border-white/[0.1]">
                <div>
                  <dt className="text-[11px] text-zinc-500 dark:text-zinc-400">Succeeded</dt>
                  <dd className="font-mono text-xs tabular-nums">246 / 250</dd>
                </div>
                <div>
                  <dt className="text-[11px] text-zinc-500 dark:text-zinc-400">Median run</dt>
                  <dd className="font-mono text-xs tabular-nums">8.7s</dd>
                </div>
              </dl>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <ul className="divide-y divide-zinc-100 px-3 dark:divide-white/[0.05]">
        {RUNS.map((run, i) => {
          const live = i < active;
          return (
            <li key={run.name} className="flex h-[43px] items-center gap-2.5 text-xs">
              {live ? (
                <LoaderCircle
                  aria-label="Running"
                  className="size-3.5 animate-spin text-rose-500 motion-reduce:animate-none"
                />
              ) : (
                <Check aria-label="Done" className="size-3.5 text-emerald-500" strokeWidth={2.5} />
              )}
              {run.name}
              <span className="ml-auto font-mono text-[11px] tabular-nums text-zinc-500 dark:text-zinc-400">
                {live || i >= ACTIVE_RUNS ? run.age : `${i + 1}m`}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
```
