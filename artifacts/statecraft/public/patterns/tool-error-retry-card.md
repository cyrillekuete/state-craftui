# Tool Error & Retry Card

> Failure state showing a 429 rate limit with a Retry button that transitions to success.

- **Slug:** `tool-error-retry-card`
- **Category:** Tool Calls & Citations (`tool-calls-citations`)
- **Docs:** https://statecraft.dev/patterns/tool-error-retry-card
- **Markdown:** https://statecraft.dev/patterns/tool-error-retry-card.md
- **Registry JSON:** https://statecraft.dev/r/tool-error-retry-card.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/tool-error-retry-card.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** motion, lucide-react

## What is Tool Error & Retry Card?

Tool Error & Retry Card is a free Statecraft pattern in Tool Calls & Citations. Failure state showing a 429 rate limit with a Retry button that transitions to success.

## When to use it

Use Tool Error & Retry Card when an agent calls tools or cites sources and people need to inspect that work.

## How to install it with shadcn/CLI

Install Tool Error & Retry Card with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/tool-error-retry-card.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/tool-error-retry-card.md or call https://statecraft.dev/api/patterns/tool-error-retry-card.

## States

- `running`
- `error`
- `done`

## Props

- `state`: `"running" | "error" | "done" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/tool-error-retry-card`.
3. Pass `state` from your agent run (`running` | `error` | `done`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, ChevronDown, LoaderCircle, RotateCw, TriangleAlert } from "lucide-react";

type State = "idle" | "running" | "done" | "error";
type Phase = "running" | "error" | "done";

const RESET_SECONDS = 5;
const RESPONSE = [
  ["status", "429"],
  ["retry-after", "5"],
  ["x-ratelimit-limit", "60 / min"],
  ["x-ratelimit-remaining", "0"],
];

export default function ToolErrorRetryCard({ state }: { state?: State }) {
  return <RetryCard key={state ?? "auto"} state={state} />;
}

function RetryCard({ state }: { state?: State }) {
  const reduce = useReducedMotion();
  const auto = state === undefined;
  const [phase, setPhase] = useState<Phase>(state === "error" ? "error" : state === "done" ? "done" : "running");
  const [attempt, setAttempt] = useState(state === "done" ? 2 : 1);
  const [wait, setWait] = useState(RESET_SECONDS);
  const [details, setDetails] = useState(false);

  // First attempt fails, every later attempt succeeds. A pinned "running" state never resolves.
  useEffect(() => {
    if (phase !== "running" || state === "running") return;
    const id = setTimeout(() => setPhase(attempt === 1 ? "error" : "done"), 1500);
    return () => clearTimeout(id);
  }, [phase, attempt, state]);

  // In autoplay the call retries itself when the limit resets. Opening details pauses it.
  useEffect(() => {
    if (!auto || phase !== "error" || details) return;
    const id = setTimeout(() => {
      if (wait > 1) setWait(wait - 1);
      else retry();
    }, 1000);
    return () => clearTimeout(id);
  }, [auto, phase, details, wait]);

  function retry() {
    setDetails(false);
    setAttempt((n) => n + 1);
    setPhase("running");
  }

  const spring = reduce ? { duration: 0 } : { type: "spring" as const, duration: 0.26, bounce: 0.1 };

  return (
    <section
      aria-label="Tool call search_web"
      className="w-full max-w-none rounded-2xl border border-zinc-200 bg-white p-3.5 text-zinc-950 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50 [corner-shape:squircle] h-[440px]"
    >
      <header className="flex h-7 items-center gap-2.5">
        <span className="relative grid size-7 shrink-0 place-items-center">
          <AnimatePresence initial={false}>
            <motion.span
              key={phase}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={spring}
              className={`absolute inset-0 grid place-items-center rounded-lg ${
                phase === "error"
                  ? "bg-rose-500/10 text-rose-600 dark:text-rose-400"
                  : phase === "done"
                    ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                    : "bg-rose-500/10 text-rose-600 dark:text-rose-400"
              }`}
            >
              {phase === "error" && <TriangleAlert aria-hidden className="size-3.5" />}
              {phase === "done" && <Check aria-hidden className="size-3.5" strokeWidth={2.5} />}
              {phase === "running" && (
                <LoaderCircle aria-hidden className="size-3.5 animate-spin motion-reduce:animate-none" />
              )}
            </motion.span>
          </AnimatePresence>
        </span>
        <span className="font-mono text-[13px]">search_web</span>
        <span className="ml-auto text-[11px] text-zinc-500 dark:text-zinc-400">
          Attempt <span className="font-mono tabular-nums">{attempt}</span>
        </span>
      </header>

      <div className="relative mt-3 h-[108px] overflow-hidden rounded-xl" role="status">
        <AnimatePresence initial={false}>
          <motion.div
            key={phase === "error" && details ? "details" : phase}
            initial={{ opacity: 0, y: reduce ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : -8 }}
            transition={spring}
            className={`absolute inset-0 rounded-xl border p-3 ${
              phase === "error"
                ? "border-rose-500/25 bg-rose-50 dark:bg-[#24121a]"
                : phase === "done"
                  ? "border-emerald-500/25 bg-emerald-50 dark:bg-[#0f211c]"
                  : "border-zinc-200 bg-zinc-50 dark:border-white/[0.08] dark:bg-[#18181B]"
            }`}
          >
            {phase === "running" && (
              <>
                <p className="text-[13px] font-medium">{attempt === 1 ? "Searching the web" : "Trying again"}</p>
                <p className="mt-1 truncate font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  "edge runtime cold start 2025"
                </p>
                <div aria-hidden className="mt-4 space-y-2">
                  {["w-4/5", "w-3/5"].map((w) => (
                    <div
                      key={w}
                      className={`h-2 animate-pulse rounded bg-zinc-200 motion-reduce:animate-none dark:bg-white/10 ${w}`}
                    />
                  ))}
                </div>
              </>
            )}
            {phase === "error" && !details && (
              <>
                <p className="flex items-baseline gap-2 text-[13px] font-medium text-rose-700 dark:text-rose-300">
                  <span className="font-mono tabular-nums">429</span> Rate limit
                </p>
                <p className="mt-1.5 text-xs leading-[18px] text-zinc-700 dark:text-zinc-300">
                  The search provider allows 60 requests a minute and this run used them all. Nothing was lost.
                </p>
              </>
            )}
            {phase === "error" && details && (
              <dl className="space-y-1.5 font-mono text-[11px]">
                {RESPONSE.map(([key, value]) => (
                  <div key={key} className="flex justify-between gap-3">
                    <dt className="text-zinc-600 dark:text-zinc-400">{key}</dt>
                    <dd className="tabular-nums">{value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {phase === "done" && (
              <>
                <p className="text-[13px] font-medium text-emerald-700 dark:text-emerald-300">8 results found</p>
                <p className="mt-1.5 text-xs leading-[18px] text-zinc-700 dark:text-zinc-300">
                  The retry went through and the agent picked up where it stopped.
                </p>
                <p className="mt-2 font-mono text-[11px] tabular-nums text-zinc-600 dark:text-zinc-400">200 OK / 640ms</p>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <footer className="mt-3 flex h-8 items-center justify-between gap-2">
        {phase === "error" ? (
          <>
            <button
              type="button"
              aria-expanded={details}
              onClick={() => setDetails((v) => !v)}
              className="-ml-1.5 flex h-8 items-center gap-1 rounded-[10px] px-2 text-xs text-zinc-600 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-rose-600 dark:text-zinc-400 dark:hover:bg-white/[0.06]"
            >
              Response
              <ChevronDown
                aria-hidden
                className={`size-3 transition-transform motion-reduce:transition-none ${details ? "rotate-180" : ""}`}
              />
            </button>
            <div className="flex items-center gap-2.5">
              {auto && !details && (
                <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  Auto in <span className="font-mono tabular-nums">{wait}s</span>
                </span>
              )}
              <button
                type="button"
                onClick={retry}
                className="flex h-8 items-center gap-1.5 rounded-[10px] bg-zinc-900 px-3 text-xs font-medium text-zinc-50 transition active:scale-[0.97] hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-300"
              >
                <RotateCw aria-hidden className="size-3" />
                Retry
              </button>
            </div>
          </>
        ) : (
          <span className="text-xs text-zinc-500 dark:text-zinc-400">
            {phase === "running" ? "Waiting for a response" : `Recovered on attempt ${attempt}`}
          </span>
        )}
      </footer>
    </section>
  );
}
```
