# Source Shelf

> Horizontal rail of fetched web and doc cards sliding in as the agent reads them, with a count badge.

- **Slug:** `source-shelf`
- **Category:** Tool Calls & Citations (`tool-calls-citations`)
- **Docs:** https://statecraft.dev/patterns/source-shelf
- **Markdown:** https://statecraft.dev/patterns/source-shelf.md
- **Registry JSON:** https://statecraft.dev/r/source-shelf.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/source-shelf.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** motion, lucide-react

## What is Source Shelf?

Source Shelf is a free Statecraft pattern in Tool Calls & Citations. Horizontal rail of fetched web and doc cards sliding in as the agent reads them, with a count badge.

## When to use it

Use Source Shelf when an agent calls tools or cites sources and people need to inspect that work.

## How to install it with shadcn/CLI

Install Source Shelf with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/source-shelf.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/source-shelf.md or call https://statecraft.dev/api/patterns/source-shelf.

## States

- `idle`
- `running`
- `done`

## Props

- `state`: `"idle" | "running" | "done" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/source-shelf`.
3. Pass `state` from your agent run (`idle` | `running` | `done`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Check, FileText, Globe, Library } from "lucide-react";

type State = "idle" | "running" | "done" | "error";

interface Source {
  title: string;
  origin: string;
  kind: "web" | "doc";
  note: string;
  at: number;
  readFor: number;
}

const SOURCES: Source[] = [
  { title: "Suspense reference", origin: "react.dev", kind: "web", note: "How a fallback is swapped out once its content is ready.", at: 300, readFor: 900 },
  { title: "Rendering RFC", origin: "rendering-rfc.md", kind: "doc", note: "Team decision to stream replies into a fixed-height slot.", at: 1100, readFor: 1100 },
  { title: "Streams API", origin: "developer.mozilla.org", kind: "web", note: "Reading a response body one chunk at a time.", at: 2000, readFor: 800 },
  { title: "Layout shift guide", origin: "web.dev", kind: "web", note: "Reserve space before late content arrives.", at: 2800, readFor: 1000 },
  { title: "Chat latency notes", origin: "latency-notes.md", kind: "doc", note: "Median first token measured at 412ms in staging.", at: 3700, readFor: 1000 },
];
const RUN_MS = 4900;

export default function SourceShelf({ state }: { state?: State }) {
  // Remounting on a state change resets every timer in one place.
  return <Shelf key={state ?? "auto"} state={state} />;
}

function Shelf({ state }: { state?: State }) {
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<"idle" | "running" | "done">(
    state === "idle" ? "idle" : state === "done" ? "done" : "running",
  );
  const [ms, setMs] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const rail = useRef<HTMLDivElement>(null);
  const userScrolled = useRef(false);
  const hold = state === "running";

  useEffect(() => {
    if (mode !== "running") return;
    const start = performance.now();
    const tick = setInterval(() => setMs(performance.now() - start), 100);
    const end = hold ? undefined : setTimeout(() => setMode("done"), RUN_MS);
    return () => {
      clearInterval(tick);
      clearTimeout(end);
    };
  }, [mode, hold]);

  const count =
    mode === "done" ? SOURCES.length : mode === "idle" ? 0 : SOURCES.filter((s) => ms >= s.at).length;

  useEffect(() => {
    const el = rail.current;
    if (mode !== "running" || !el || count === 0 || userScrolled.current) return;
    el.scrollTo({ left: el.scrollWidth, behavior: reduce ? "auto" : "smooth" });
  }, [count, mode, reduce]);

  const isRead = (i: number) => {
    if (mode === "done") return true;
    if (hold && i === SOURCES.length - 1) return false;
    return ms >= SOURCES[i].at + SOURCES[i].readFor;
  };

  const activeIndex = selected ?? (mode === "done" ? 0 : count - 1);
  const active = activeIndex >= 0 ? SOURCES[activeIndex] : undefined;

  return (
    <section
      aria-label="Sources"
      className="w-full max-w-none rounded-2xl border border-zinc-200 bg-white p-3 text-zinc-950 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50 [corner-shape:squircle] h-[440px]"
    >
      <header className="flex h-6 items-center gap-2 px-0.5">
        <Library aria-hidden className="size-3.5 text-zinc-500 dark:text-zinc-400" />
        <h3 className="text-[13px] font-medium">Sources</h3>
        <motion.span
          key={count}
          initial={reduce ? false : { scale: 1.25 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.26, bounce: 0.3 }}
          aria-label={`${count} sources`}
          className="grid h-5 min-w-5 place-items-center rounded-md bg-zinc-100 px-1 font-mono text-[11px] tabular-nums text-zinc-700 dark:bg-white/[0.08] dark:text-zinc-300"
        >
          {count}
        </motion.span>
        <span className="ml-auto flex items-center gap-1.5 text-[11px] text-zinc-500 dark:text-zinc-400">
          {mode === "running" && (
            <>
              <span className="size-1.5 animate-pulse rounded-full bg-rose-500 motion-reduce:animate-none" />
              Reading
              <span className="font-mono tabular-nums">{(ms / 1000).toFixed(1)}s</span>
            </>
          )}
          {mode === "done" && (
            <>
              <Check aria-hidden className="size-3 text-emerald-500" strokeWidth={3} />
              Read in <span className="font-mono tabular-nums">4.9s</span>
            </>
          )}
          {mode === "idle" && "Not started"}
        </span>
      </header>

      <div
        ref={rail}
        onPointerDown={() => (userScrolled.current = true)}
        onWheel={() => (userScrolled.current = true)}
        onFocusCapture={() => (userScrolled.current = true)}
        className="-mx-3 mt-2.5 flex h-[108px] gap-2 overflow-x-auto overflow-y-hidden px-3 py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {count === 0 &&
          [0, 1, 2].map((i) => (
            <div
              key={i}
              aria-hidden
              className="h-[100px] w-[128px] shrink-0 rounded-xl border border-dashed border-zinc-200 dark:border-white/[0.1]"
            />
          ))}
        {SOURCES.slice(0, count).map((source, i) => {
          const read = isRead(i);
          const Icon = source.kind === "web" ? Globe : FileText;
          return (
            <motion.button
              key={source.title}
              type="button"
              aria-pressed={activeIndex === i}
              onClick={() => setSelected(i)}
              initial={reduce || mode === "done" ? false : { opacity: 0, x: 28 }}
              animate={{ opacity: 1, x: 0 }}
              transition={reduce ? { duration: 0 } : { type: "spring", duration: 0.28, bounce: 0.12 }}
              className={`flex h-[100px] w-[128px] shrink-0 flex-col rounded-xl border p-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-rose-600 ${
                activeIndex === i
                  ? "border-zinc-400 bg-zinc-50 dark:border-white/25 dark:bg-white/[0.06]"
                  : "border-zinc-200 hover:border-zinc-300 dark:border-white/[0.08] dark:hover:border-white/[0.16]"
              }`}
            >
              <span className="flex w-full items-center justify-between">
                <Icon aria-hidden className="size-3.5 text-zinc-500 dark:text-zinc-400" />
                {read ? (
                  <Check aria-label="Read" className="size-3 text-emerald-500" strokeWidth={3} />
                ) : (
                  <span
                    role="img"
                    aria-label="Reading"
                    className="size-1.5 animate-pulse rounded-full bg-rose-500 motion-reduce:animate-none"
                  />
                )}
              </span>
              <span className="mt-2 line-clamp-2 text-xs font-medium leading-4">{source.title}</span>
              <span className="mt-auto w-full truncate text-[11px] text-zinc-500 dark:text-zinc-400">
                {source.origin}
              </span>
            </motion.button>
          );
        })}
      </div>

      <p className="mt-2 h-9 px-0.5 text-xs leading-[18px] text-zinc-600 dark:text-zinc-400">
        <span className="line-clamp-2">
          {active ? active.note : "Pages and documents appear here as the agent opens them."}
        </span>
      </p>
    </section>
  );
}
```
