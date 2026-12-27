# Web Browser / Computer-Use Peek Card

> Miniature browser viewport animating a cursor through checkout, form fill and verification with step captions and a live timer.

- **Slug:** `computer-use-peek-card`
- **Category:** Tool Calls & Citations (`tool-calls-citations`)
- **Docs:** https://statecraft.dev/patterns/computer-use-peek-card
- **Markdown:** https://statecraft.dev/patterns/computer-use-peek-card.md
- **Registry JSON:** https://statecraft.dev/r/computer-use-peek-card.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/computer-use-peek-card.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** motion

## What is Web Browser / Computer-Use Peek Card?

Web Browser / Computer-Use Peek Card is a free Statecraft pattern in Tool Calls & Citations. Miniature browser viewport animating a cursor through checkout, form fill and verification with step captions and a live timer.

## When to use it

Use Web Browser / Computer-Use Peek Card when an agent calls tools or cites sources and people need to inspect that work.

## How to install it with shadcn/CLI

Install Web Browser / Computer-Use Peek Card with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/computer-use-peek-card.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/computer-use-peek-card.md or call https://statecraft.dev/api/patterns/computer-use-peek-card.

## States

- `idle`
- `running`
- `done`

## Props

- `state`: `"idle" | "running" | "done" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/computer-use-peek-card`.
3. Pass `state` from your agent run (`idle` | `running` | `done`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

type State = "idle" | "running" | "done" | "error";

const STEPS = [
  { label: "Opening checkout", x: 28, y: 42 },
  { label: "Filling form", x: 62, y: 58 },
  { label: "Verified", x: 78, y: 74 },
];

export default function ComputerUsePeekCard({ state }: { state?: State }) {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(state === "done" ? 2 : state === "idle" ? -1 : 0);
  const [ms, setMs] = useState(state === "done" ? 2400 : 0);

  useEffect(() => {
    if (state === "idle") {
      setStep(-1);
      setMs(0);
      return;
    }
    if (state === "done") {
      setStep(2);
      setMs(2400);
      return;
    }
    setStep(0);
    setMs(0);
    const started = performance.now();
    const clock = window.setInterval(() => setMs(Math.round(performance.now() - started)), 80);
    const timers = [window.setTimeout(() => setStep(1), 900), window.setTimeout(() => setStep(2), 1800)];
    const end = state === "running" ? undefined : window.setTimeout(() => window.clearInterval(clock), 2400);
    return () => {
      window.clearInterval(clock);
      timers.forEach((id) => window.clearTimeout(id));
      window.clearTimeout(end);
    };
  }, [state]);

  const current = STEPS[Math.max(step, 0)] ?? STEPS[0];

  return (
    <section className="w-full max-w-none overflow-hidden rounded-2xl border border-zinc-200 bg-white text-left text-zinc-950 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50 h-[440px] [corner-shape:squircle]" aria-label="Computer use preview">
      <header className="flex h-9 items-center gap-2 border-b border-zinc-200 px-3 dark:border-white/[0.08]">
        <span className="flex gap-1">
          <span className="size-2 rounded-full bg-rose-400" />
          <span className="size-2 rounded-full bg-amber-400" />
          <span className="size-2 rounded-full bg-emerald-400" />
        </span>
        <span className="truncate font-mono text-[11px] text-zinc-500 dark:text-zinc-400">checkout.acme.dev</span>
        <span className="ml-auto font-mono text-[11px] tabular-nums text-zinc-500 dark:text-zinc-400">{(ms / 1000).toFixed(1)}s</span>
      </header>
      <div className="relative h-[148px] bg-zinc-50 dark:bg-[#18181B]">
        <div className="absolute inset-x-4 top-4 h-8 rounded-lg border border-zinc-200 bg-white dark:border-white/[0.08] dark:bg-[#111113]" />
        <div className="absolute inset-x-4 top-16 h-8 rounded-lg border border-zinc-200 bg-white dark:border-white/[0.08] dark:bg-[#111113]" />
        <div className="absolute right-4 bottom-4 h-7 w-20 rounded-lg bg-[#FA243E]" />
        {step >= 0 && (
          <motion.span
            aria-hidden
            animate={{ left: `${current.x}%`, top: `${current.y}%` }}
            transition={reduce ? { duration: 0 } : { type: "spring", duration: 0.4, bounce: 0.1 }}
            className="absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-zinc-950 shadow dark:border-zinc-900 dark:bg-white"
          />
        )}
      </div>
      <footer className="flex h-10 items-center justify-between px-3 text-xs">
        <span>{step < 0 ? "Ready to browse" : current.label}</span>
        {step < 0 && (
          <button type="button" onClick={() => setStep(0)} className="h-7 rounded-lg bg-[#FA243E] px-2.5 text-xs font-medium text-white transition-[background-color,border-color,transform,opacity] duration-150 active:scale-[.98] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA243E]">
            Run
          </button>
        )}
      </footer>
    </section>
  );
}
```
