# Live SQL & Code Execution Sandbox

> Inline block showing a streamed SQL snippet, a Running latency pill and a crisp rendered result table.

- **Slug:** `live-sql-code-sandbox`
- **Category:** Tool Calls & Citations (`tool-calls-citations`)
- **Docs:** https://statecraft.dev/patterns/live-sql-code-sandbox
- **Markdown:** https://statecraft.dev/patterns/live-sql-code-sandbox.md
- **Registry JSON:** https://statecraft.dev/r/live-sql-code-sandbox.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/live-sql-code-sandbox.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** none

## What is Live SQL & Code Execution Sandbox?

Live SQL & Code Execution Sandbox is a free Statecraft pattern in Tool Calls & Citations. Inline block showing a streamed SQL snippet, a Running latency pill and a crisp rendered result table.

## When to use it

Use Live SQL & Code Execution Sandbox when an agent calls tools or cites sources and people need to inspect that work.

## How to install it with shadcn/CLI

Install Live SQL & Code Execution Sandbox with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/live-sql-code-sandbox.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/live-sql-code-sandbox.md or call https://statecraft.dev/api/patterns/live-sql-code-sandbox.

## States

- `idle`
- `running`
- `done`

## Props

- `state`: `"idle" | "running" | "done" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/live-sql-code-sandbox`.
3. Pass `state` from your agent run (`idle` | `running` | `done`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useEffect, useState } from "react";

type State = "idle" | "running" | "done" | "error";

const SQL = "select plan, count(*) as seats\nfrom accounts\ngroup by plan\norder by seats desc;";
const ROWS = [
  ["pro", "128"],
  ["team", "64"],
  ["free", "41"],
];

export default function LiveSqlCodeSandbox({ state }: { state?: State }) {
  const [chars, setChars] = useState(state === "idle" ? 0 : SQL.length);
  const [phase, setPhase] = useState<"idle" | "running" | "done">(state === "done" ? "done" : state === "running" ? "running" : state === "idle" ? "idle" : "running");
  const [ms, setMs] = useState(state === "done" ? 140 : 0);

  useEffect(() => {
    if (state === "idle") {
      setChars(0);
      setPhase("idle");
      setMs(0);
      return;
    }
    if (state === "done") {
      setChars(SQL.length);
      setPhase("done");
      setMs(140);
      return;
    }
    setChars(0);
    setPhase("running");
    setMs(0);
    let i = 0;
    const type = window.setInterval(() => {
      i += 2;
      setChars(Math.min(SQL.length, i));
      if (i >= SQL.length) window.clearInterval(type);
    }, 28);
    const run = window.setTimeout(() => {
      const start = performance.now();
      const clock = window.setInterval(() => setMs(Math.min(140, Math.round(performance.now() - start))), 20);
      window.setTimeout(() => {
        window.clearInterval(clock);
        setMs(140);
        if (state !== "running") setPhase("done");
      }, 140);
    }, 900);
    return () => {
      window.clearInterval(type);
      window.clearTimeout(run);
    };
  }, [state]);

  return (
    <section className="w-full max-w-none overflow-hidden rounded-2xl border border-zinc-200 bg-white text-left text-zinc-950 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50 h-[440px] [corner-shape:squircle]" aria-label="SQL sandbox">
      <header className="flex h-9 items-center justify-between border-b border-zinc-200 px-3 dark:border-white/[0.08]">
        <span className="font-mono text-[12px]">query.sql</span>
        <span className={`rounded-full px-2 py-0.5 font-mono text-[11px] tabular-nums ${phase === "done" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/12 dark:text-emerald-300" : "bg-rose-50 text-rose-700 dark:bg-rose-500/12 dark:text-rose-300"}`}>
          {phase === "idle" ? "Idle" : phase === "running" ? `Running · ${ms}ms` : `Done · ${ms}ms`}
        </span>
      </header>
      <pre className="min-h-[72px] px-3 py-2 font-mono text-[11.5px] leading-[17px] text-zinc-700 dark:text-zinc-300">{SQL.slice(0, chars)}{phase === "running" && chars < SQL.length ? <span className="ml-0.5 inline-block h-3 w-1.5 animate-pulse bg-rose-500 align-middle motion-reduce:animate-none" /> : null}</pre>
      <div className="min-h-[92px] border-t border-zinc-200 dark:border-white/[0.08]">
        <table className="w-full text-left text-xs">
          <thead className="text-zinc-500 dark:text-zinc-400">
            <tr>
              <th className="px-3 py-1.5 font-medium">plan</th>
              <th className="px-3 py-1.5 font-medium">seats</th>
            </tr>
          </thead>
          <tbody>
            {(phase === "done" ? ROWS : [["—", "—"], ["—", "—"], ["—", "—"]]).map((row, index) => (
              <tr key={index} className="border-t border-zinc-100 dark:border-white/[0.06]">
                <td className="px-3 py-1.5 font-mono tabular-nums">{row[0]}</td>
                <td className="px-3 py-1.5 font-mono tabular-nums">{row[1]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
```
