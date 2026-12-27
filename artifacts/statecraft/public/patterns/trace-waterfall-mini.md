# Trace Waterfall Mini-View

> Timeline bars showing latency and cost per LLM or tool call, highlighting the slowest step.

- **Slug:** `trace-waterfall-mini`
- **Category:** Multi-Agent & Artifacts (`multi-agent-artifacts`)
- **Docs:** https://statecraft.dev/patterns/trace-waterfall-mini
- **Markdown:** https://statecraft.dev/patterns/trace-waterfall-mini.md
- **Registry JSON:** https://statecraft.dev/r/trace-waterfall-mini.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/trace-waterfall-mini.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** motion, lucide-react

## What is Trace Waterfall Mini-View?

Trace Waterfall Mini-View is a free Statecraft pattern in Multi-Agent & Artifacts. Timeline bars showing latency and cost per LLM or tool call, highlighting the slowest step.

## When to use it

Use Trace Waterfall Mini-View when several agents, traces, artifacts, or spend signals need a compact status view.

## How to install it with shadcn/CLI

Install Trace Waterfall Mini-View with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/trace-waterfall-mini.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/trace-waterfall-mini.md or call https://statecraft.dev/api/patterns/trace-waterfall-mini.

## States

- `idle`
- `running`
- `done`

## Props

- `state`: `"idle" | "running" | "done" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/trace-waterfall-mini`.
3. Pass `state` from your agent run (`idle` | `running` | `done`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useEffect, useState } from "react";
import { BrainCircuit, Check, CircleAlert, Play, RotateCcw, Wrench } from "lucide-react";
import { useReducedMotion } from "motion/react";

type State = "idle" | "running" | "done" | "error";
type Phase = State;

const SPANS = [
  { name: "plan", kind: "LLM", start: 0, length: 620, cost: 0.004, tokens: 1204, detail: "1,204 tokens" },
  { name: "search_docs", kind: "Tool", start: 620, length: 760, cost: 0.002, tokens: 0, detail: "6 matches" },
  { name: "read_file", kind: "Tool", start: 680, length: 340, cost: 0, tokens: 0, detail: "3 files" },
  { name: "draft", kind: "LLM", start: 1380, length: 2460, cost: 0.031, tokens: 6918, detail: "6,918 tokens" },
  { name: "check", kind: "LLM", start: 3840, length: 580, cost: 0.006, tokens: 1730, detail: "1,730 tokens" },
];
const TOTAL = 4420;
const AXIS = 5000;
const TICKS = [0, 1500, 3000, 4500];
const SLOWEST = SPANS.reduce((max, span, i) => (span.length > SPANS[max].length ? i : max), 0);
const TOTAL_COST = SPANS.reduce((sum, span) => sum + span.cost, 0);
const TOTAL_TOKENS = SPANS.reduce((sum, span) => sum + span.tokens, 0);

const seconds = (ms: number) => (ms < 1000 ? `${Math.round(ms)}ms` : `${(ms / 1000).toFixed(2)}s`);
const clock = (ms: number) => `${(ms / 1000).toFixed(1)}s`;
const dollars = (value: number) => `$${value.toFixed(3)}`;

export default function TraceWaterfallMini({ state }: { state?: State }) {
  return <Waterfall key={state ?? "auto"} state={state} />;
}

function Waterfall({ state }: { state?: State }) {
  const reduce = useReducedMotion();
  const initial: Phase = state === "idle" ? "idle" : state === "done" ? "done" : state === "error" ? "error" : "running";
  const [mode, setMode] = useState<Phase>(initial);
  const [clockMs, setClockMs] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const loop = state === "running";

  useEffect(() => {
    if (mode !== "running") return;
    const start = performance.now();
    const tick = window.setInterval(() => {
      const elapsed = performance.now() - start;
      setClockMs(loop ? elapsed % (TOTAL + 600) : elapsed);
    }, reduce ? 250 : 60);
    const end = loop ? undefined : window.setTimeout(() => setMode("done"), TOTAL);
    return () => {
      window.clearInterval(tick);
      window.clearTimeout(end);
    };
  }, [mode, loop, reduce]);

  const now = mode === "done" || mode === "error" ? TOTAL : mode === "idle" ? 0 : Math.min(clockMs, TOTAL);
  const progress = (i: number) => Math.max(0, Math.min(1, (now - SPANS[i]!.start) / SPANS[i]!.length));
  const cost = SPANS.reduce((sum, span, i) => sum + span.cost * progress(i), 0);
  const tokens = Math.round(SPANS.reduce((sum, span, i) => sum + span.tokens * progress(i), 0));
  let latest = 0;
  SPANS.forEach((span, i) => {
    if (now >= span.start) latest = i;
  });
  const focus = selected ?? (mode === "error" ? SPANS.length - 1 : mode === "done" ? SLOWEST : latest);
  const focused = SPANS[focus]!;
  const elapsed = Math.min(now, TOTAL);
  const stateLabel = mode === "running" ? "Live" : mode === "done" ? "Done" : mode === "error" ? "Failed" : "Ready";

  return (
    <section
      aria-label="Run trace"
      className="flex h-[440px] w-full max-w-none flex-col rounded-2xl border border-zinc-200 bg-white p-5 text-zinc-950 shadow-sm shadow-zinc-900/4 [corner-shape:squircle] dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50"
    >
      <header className="flex h-9 shrink-0 items-center gap-2.5">
        <span className="grid size-7 place-items-center rounded-lg bg-rose-50 text-[#FA243E] dark:bg-rose-500/10 dark:text-rose-300">
          <BrainCircuit aria-hidden className="size-4" />
        </span>
        <h3 className="text-base font-semibold tracking-tight">Trace waterfall</h3>
        <span aria-live="polite" className={`ml-1 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${mode === "running" ? "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300" : mode === "error" ? "bg-rose-500/10 text-rose-700 dark:text-rose-300" : mode === "done" ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" : "bg-zinc-100 text-zinc-500 dark:bg-white/[0.06] dark:text-zinc-400"}`}>
          {mode === "running" && <span className="size-2 animate-pulse rounded-full bg-[#FA243E] motion-reduce:animate-none" />}
          {mode === "done" && <Check aria-hidden className="size-3.5" />}
          {mode === "error" && <CircleAlert aria-hidden className="size-3.5" />}
          {stateLabel}
        </span>
        {mode === "idle" ? (
          <button
            type="button"
            onClick={() => { setClockMs(0); setSelected(null); setMode("running"); }}
            className="ml-auto flex h-9 items-center gap-2 rounded-xl bg-[#FA243E] px-4 text-sm font-medium text-white shadow-sm shadow-rose-500/20 transition-[background-color,transform,box-shadow] hover:-translate-y-px hover:bg-rose-700 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA243E] active:scale-95 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <Play aria-hidden className="size-3.5 fill-current" />
            Run trace
          </button>
        ) : mode === "done" || mode === "error" ? (
          <button
            type="button"
            onClick={() => { setClockMs(0); setSelected(null); setMode("running"); }}
            aria-label="Replay trace"
            className="ml-auto grid size-9 place-items-center rounded-xl text-zinc-500 transition-[background-color,transform] hover:-translate-y-px hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA243E] active:scale-95 motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:text-zinc-400 dark:hover:bg-white/8 dark:hover:text-zinc-100"
          >
            <RotateCcw aria-hidden className="size-4" />
          </button>
        ) : (
          <span className="ml-auto font-mono text-sm tabular-nums text-zinc-500 dark:text-zinc-400">{clock(elapsed)}</span>
        )}
      </header>

      <p className="mt-0.5 truncate pl-9 text-sm text-zinc-500 dark:text-zinc-400">Update pricing page checkout flow</p>

      <dl className="mt-4 grid h-14 shrink-0 grid-cols-4 divide-x divide-zinc-200 rounded-xl border border-zinc-200 bg-zinc-50/70 dark:divide-white/[0.08] dark:border-white/[0.08] dark:bg-white/[0.025]">
        <div className="flex min-w-0 flex-col justify-center px-2">
          <dt className="text-[11px] leading-4 text-zinc-500 dark:text-zinc-400">Duration</dt>
          <dd className="font-mono text-base font-medium tabular-nums">{clock(elapsed)}</dd>
        </div>
        <div className="flex min-w-0 flex-col justify-center px-2">
          <dt className="text-[11px] leading-4 text-zinc-500 dark:text-zinc-400">Cost</dt>
          <dd className="font-mono text-base font-medium tabular-nums">{dollars(cost)}</dd>
        </div>
        <div className="flex min-w-0 flex-col justify-center px-2">
          <dt className="text-[11px] leading-4 text-zinc-500 dark:text-zinc-400">Tokens</dt>
          <dd className="font-mono text-base font-medium tabular-nums">{(tokens / 1000).toFixed(1)}k</dd>
        </div>
        <div className="flex min-w-0 flex-col justify-center px-2">
          <dt className="text-[11px] leading-4 text-zinc-500 dark:text-zinc-400">Calls</dt>
          <dd className="truncate text-sm font-medium"><span className="font-mono tabular-nums">3</span><span className="text-zinc-500 dark:text-zinc-400"> LLM · </span><span className="font-mono tabular-nums">2</span><span className="text-zinc-500 dark:text-zinc-400"> tool</span></dd>
        </div>
      </dl>

      <div className="mt-3 grid grid-cols-[minmax(135px,190px)_minmax(0,1fr)_52px] items-center gap-3 px-1 text-[11px] font-mono tabular-nums text-zinc-400 dark:text-zinc-500">
        <span className="font-sans font-medium uppercase tracking-wide">Span</span>
        <div className="relative h-4">
          {TICKS.map((tick) => <span key={tick} className="absolute top-0 -translate-x-1/2" style={{ left: `${(tick / AXIS) * 100}%` }}>{tick === 0 ? "0s" : `${(tick / 1000).toFixed(tick % 1000 ? 1 : 0)}s`}</span>)}
        </div>
        <span className="text-right">Duration</span>
      </div>

      <ul className="mt-1 flex min-h-0 flex-1 flex-col justify-between" aria-label="Trace spans">
        {SPANS.map((span, i) => {
          const p = progress(i);
          const slow = i === SLOWEST && p === 1;
          const Icon = span.kind === "LLM" ? BrainCircuit : Wrench;
          const failed = mode === "error" && i === SPANS.length - 1;
          const selectedRow = focus === i;
          return (
            <li key={span.name} className="min-h-0">
              <button
                type="button"
                aria-label={`${span.name}, ${span.kind} call, ${seconds(span.length)}, ${dollars(span.cost)}${slow ? ", slowest" : ""}${failed ? ", failed" : ""}`}
                aria-pressed={selectedRow}
                onClick={() => setSelected(i)}
                className={`grid h-9 w-full grid-cols-[minmax(135px,190px)_minmax(0,1fr)_52px] items-center gap-3 rounded-lg px-1.5 text-left transition-[background-color,color,transform] duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#FA243E] active:scale-[.99] motion-reduce:transition-none motion-reduce:active:scale-100 ${selectedRow ? "bg-zinc-100/90 dark:bg-white/[0.07]" : "hover:bg-zinc-50 dark:hover:bg-white/[0.035]"}`}
              >
                <span className="flex min-w-0 items-center gap-1.5">
                  <Icon aria-hidden className={`size-4 shrink-0 ${failed ? "text-rose-600 dark:text-rose-400" : span.kind === "LLM" ? "text-[#FA243E] dark:text-rose-400" : "text-zinc-400 dark:text-zinc-500"}`} />
                  <span className="truncate font-mono text-[13px]">{span.name}</span>
                </span>
                <span className="relative h-5 overflow-hidden rounded-md bg-zinc-100 dark:bg-white/[0.055]">
                  {TICKS.map((tick) => <span key={tick} aria-hidden className="absolute inset-y-0 w-px bg-zinc-300/55 dark:bg-white/10" style={{ left: `${(tick / AXIS) * 100}%` }} />)}
                  <span
                    className={`absolute inset-y-1 overflow-hidden rounded-[3px] transition-[left,width] duration-200 motion-reduce:transition-none ${span.kind === "LLM" ? "bg-rose-500/15" : "bg-zinc-300/70 dark:bg-white/15"}`}
                    style={{ left: `${(span.start / AXIS) * 100}%`, width: `${(span.length / AXIS) * 100}%` }}
                  >
                    <span
                      className={`absolute inset-0 origin-left transition-[transform,background-color] duration-150 motion-reduce:transition-none ${failed ? "bg-rose-600" : slow ? "bg-amber-500" : span.kind === "LLM" ? "bg-[#FA243E]" : "bg-zinc-500 dark:bg-zinc-400"}`}
                      style={{ transform: `scaleX(${p})` }}
                    />
                    {mode === "running" && p > 0 && p < 1 && <span aria-hidden className="absolute inset-y-0 right-0 w-3 bg-white/55 blur-[3px] motion-reduce:hidden" />}
                  </span>
                  {mode === "running" && <span aria-hidden className="absolute inset-y-0 z-[1] w-px bg-[#FA243E]/70 dark:bg-rose-300/70" style={{ left: `${(now / AXIS) * 100}%` }} />}
                </span>
                <span className={`text-right font-mono text-xs tabular-nums ${failed ? "text-rose-700 dark:text-rose-400" : slow ? "text-amber-700 dark:text-amber-400" : "text-zinc-500 dark:text-zinc-400"}`}>
                  {p === 0 ? "—" : seconds(span.length * p)}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <footer className="mt-2 flex h-8 shrink-0 items-center gap-2 border-t border-zinc-200 px-1 pt-1 text-xs dark:border-white/[0.08]">
        <span className={`size-2 shrink-0 rounded-full ${mode === "error" ? "bg-rose-500" : focused.kind === "LLM" ? "bg-[#FA243E]" : "bg-zinc-400 dark:bg-zinc-500"}`} />
        <span className="truncate font-medium">{focused.kind} · {focused.name}</span>
        <span className="ml-auto flex shrink-0 items-center gap-1.5 font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
          {focus === SLOWEST && mode !== "error" && <span className="rounded bg-amber-500/12 px-1 py-px font-sans font-medium text-amber-700 dark:text-amber-300">Slowest</span>}
          <span>{focused.detail}</span>
          <span className="text-zinc-900 dark:text-zinc-100">{dollars(focused.cost)}</span>
        </span>
      </footer>
    </section>
  );
}
```
