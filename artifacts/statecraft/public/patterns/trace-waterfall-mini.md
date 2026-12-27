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
- **Dependencies:** lucide-react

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
import { Play } from "lucide-react";

type State = "idle" | "running" | "done" | "error";

const SPANS = [
  { name: "plan", kind: "LLM", start: 0, length: 620, cost: 0.004, detail: "1,204 tokens" },
  { name: "search_docs", kind: "Tool", start: 620, length: 760, cost: 0.002, detail: "6 matches" },
  { name: "read_file", kind: "Tool", start: 680, length: 340, cost: 0, detail: "3 files" },
  { name: "draft", kind: "LLM", start: 1380, length: 2460, cost: 0.031, detail: "6,918 tokens" },
  { name: "check", kind: "LLM", start: 3840, length: 580, cost: 0.006, detail: "1,730 tokens" },
];
const TOTAL = 4420;
const SLOWEST = SPANS.reduce((max, span, i) => (span.length > SPANS[max].length ? i : max), 0);

const seconds = (ms: number) => (ms < 1000 ? `${Math.round(ms)}ms` : `${(ms / 1000).toFixed(2)}s`);

export default function TraceWaterfallMini({ state }: { state?: State }) {
  return <Waterfall key={state ?? "auto"} state={state} />;
}

function Waterfall({ state }: { state?: State }) {
  const [mode, setMode] = useState<"idle" | "running" | "done">(
    state === "idle" ? "idle" : state === "done" ? "done" : "running",
  );
  const [clock, setClock] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const loop = state === "running";

  useEffect(() => {
    if (mode !== "running") return;
    const start = performance.now();
    const tick = setInterval(() => {
      const elapsed = performance.now() - start;
      setClock(loop ? elapsed % (TOTAL + 600) : elapsed);
    }, 50);
    const end = loop ? undefined : setTimeout(() => setMode("done"), TOTAL);
    return () => {
      clearInterval(tick);
      clearTimeout(end);
    };
  }, [mode, loop]);

  const now = mode === "done" ? TOTAL : mode === "idle" ? 0 : Math.min(clock, TOTAL);
  const progress = (i: number) => Math.max(0, Math.min(1, (now - SPANS[i].start) / SPANS[i].length));
  const cost = SPANS.reduce((sum, span, i) => sum + span.cost * progress(i), 0);
  let latest = 0;
  SPANS.forEach((span, i) => {
    if (now >= span.start) latest = i;
  });
  const focus = selected ?? (mode === "done" ? SLOWEST : latest);
  const focused = SPANS[focus];

  return (
    <section
      aria-label="Run trace"
      className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-3 text-zinc-950 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50"
    >
      <header className="flex h-7 items-center gap-2 px-1">
        <span
          aria-hidden
          className={`size-1.5 rounded-full ${
            mode === "running"
              ? "animate-pulse bg-blue-500 motion-reduce:animate-none"
              : mode === "done"
                ? "bg-emerald-500"
                : "bg-zinc-300 dark:bg-zinc-600"
          }`}
        />
        <h3 className="text-[13px] font-medium">Trace</h3>
        {mode === "idle" ? (
          <button
            type="button"
            onClick={() => setMode("running")}
            className="ml-auto flex h-7 items-center gap-1.5 rounded-[10px] border border-zinc-200 px-2.5 text-xs font-medium hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-white/[0.1] dark:hover:bg-white/[0.06]"
          >
            <Play aria-hidden className="size-3" />
            Run
          </button>
        ) : (
          <p className="ml-auto flex gap-3 font-mono text-xs tabular-nums">
            <span>{(now / 1000).toFixed(2)}s</span>
            <span className="text-zinc-500 dark:text-zinc-400">${cost.toFixed(3)}</span>
          </p>
        )}
      </header>

      <ul className="mt-1.5">
        {SPANS.map((span, i) => {
          const p = progress(i);
          const slow = i === SLOWEST && p === 1;
          return (
            <li key={span.name}>
              <button
                type="button"
                aria-pressed={focus === i}
                onClick={() => setSelected(i)}
                className={`grid h-[27px] w-full grid-cols-[76px_minmax(0,1fr)_46px] items-center gap-2 rounded-lg px-1 text-left transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 ${
                  focus === i ? "bg-zinc-100 dark:bg-white/[0.07]" : "hover:bg-zinc-50 dark:hover:bg-white/[0.04]"
                }`}
              >
                <span className="truncate font-mono text-[11px]">{span.name}</span>
                <span className="relative h-2.5">
                  <span
                    className="absolute inset-y-0 overflow-hidden rounded-[3px] bg-zinc-200 dark:bg-white/[0.1]"
                    style={{ left: `${(span.start / TOTAL) * 100}%`, width: `${(span.length / TOTAL) * 100}%` }}
                  >
                    <span
                      className={`absolute inset-0 origin-left transition-colors duration-200 ${
                        slow
                          ? "bg-amber-500"
                          : p < 1
                            ? "bg-blue-500"
                            : span.kind === "LLM"
                              ? "bg-zinc-700 dark:bg-zinc-300"
                              : "bg-zinc-400 dark:bg-zinc-500"
                      }`}
                      style={{ transform: `scaleX(${p})` }}
                    />
                  </span>
                </span>
                <span
                  className={`text-right font-mono text-[11px] tabular-nums ${
                    slow ? "text-amber-700 dark:text-amber-400" : "text-zinc-500 dark:text-zinc-400"
                  }`}
                >
                  {p === 0 ? "" : seconds(span.length * p)}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <footer className="mt-2 flex h-9 items-end justify-between gap-2 border-t border-zinc-200 px-1 text-[11px] dark:border-white/[0.08]">
        {mode === "idle" ? (
          <span className="pb-1 text-zinc-500 dark:text-zinc-400">Five calls, not started</span>
        ) : (
          <>
            <span className="flex items-center gap-2 pb-1">
              <span className="font-medium">{focused.kind} call</span>
              {focus === SLOWEST && progress(SLOWEST) === 1 && (
                <span className="rounded-md bg-amber-500/15 px-1.5 py-0.5 font-medium text-amber-800 dark:text-amber-300">
                  Slowest, {Math.round((focused.length / TOTAL) * 100)}%
                </span>
              )}
            </span>
            <span className="whitespace-nowrap pb-1 font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
              {focused.detail}
              <span className="ml-2 text-zinc-950 dark:text-zinc-50">${focused.cost.toFixed(3)}</span>
            </span>
          </>
        )}
      </footer>
    </section>
  );
}
```
