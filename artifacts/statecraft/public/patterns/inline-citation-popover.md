# Inline Citation Popover

> Streamed paragraph with numbered citation pills that reveal source cards on hover or focus.

- **Slug:** `inline-citation-popover`
- **Category:** Tool Calls & Citations (`tool-calls-citations`)
- **Docs:** https://statecraft.dev/patterns/inline-citation-popover
- **Markdown:** https://statecraft.dev/patterns/inline-citation-popover.md
- **Registry JSON:** https://statecraft.dev/r/inline-citation-popover.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/inline-citation-popover.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** motion, lucide-react

## What is Inline Citation Popover?

Inline Citation Popover is a free Statecraft pattern in Tool Calls & Citations. Streamed paragraph with numbered citation pills that reveal source cards on hover or focus.

## When to use it

Use Inline Citation Popover when an agent calls tools or cites sources and people need to inspect that work.

## How to install it with shadcn/CLI

Install Inline Citation Popover with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/inline-citation-popover.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/inline-citation-popover.md or call https://statecraft.dev/api/patterns/inline-citation-popover.

## States

- `idle`
- `running`
- `done`

## Props

- `state`: `"idle" | "running" | "done" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/inline-citation-popover`.
3. Pass `state` from your agent run (`idle` | `running` | `done`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUp, ArrowUpRight } from "lucide-react";

type Phase = "idle" | "running" | "done";
type Popover = { index: number; left: number; top: number; above: boolean };

const SOURCES = [
  {
    title: "CREATE INDEX",
    domain: "postgresql.org",
    url: "https://www.postgresql.org/docs/current/sql-createindex.html",
    excerpt: "Builds the index without taking locks that prevent concurrent inserts, updates, or deletes.",
  },
  {
    title: "Explicit Locking",
    domain: "postgresql.org",
    url: "https://www.postgresql.org/docs/current/explicit-locking.html",
    excerpt: "SHARE UPDATE EXCLUSIVE protects a table against concurrent schema changes and VACUUM runs.",
  },
  {
    title: "REINDEX",
    domain: "postgresql.org",
    url: "https://www.postgresql.org/docs/current/sql-reindex.html",
    excerpt: "An index build that fails with the CONCURRENTLY option is left behind as invalid.",
  },
];

// Numbers in brackets become citation pills.
const ANSWER =
  "Yes. Build the index concurrently and writes keep flowing while it runs. [1] It takes a lighter lock, so schema changes wait but queries do not. [2] If the build fails, drop the invalid index and try again. [3]";
const WORDS = ANSWER.split(" ");
const WORD_MS = 70;
const POPOVER_WIDTH = 236;
const POPOVER_HEIGHT = 104;

const FOCUS =
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#FA243E]";

export default function InlineCitationPopover({
  state,
}: {
  state?: "idle" | "running" | "done" | "error";
}) {
  const reduce = useReducedMotion();
  const id = useId();
  const [phase, setPhase] = useState<Phase>("idle");
  const [count, setCount] = useState(0);
  const [popover, setPopover] = useState<Popover | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const pills = useRef<(HTMLButtonElement | null)[]>([]);
  const interval = useRef(0);
  const timers = useRef<number[]>([]);

  function clearTimers() {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
  }

  function show(index: number) {
    clearTimers();
    const box = root.current?.getBoundingClientRect();
    const pill = pills.current[index]?.getBoundingClientRect();
    if (!box || !pill) return;
    const above = pill.bottom - box.top + POPOVER_HEIGHT + 10 > box.height;
    const left = pill.left - box.left + pill.width / 2 - POPOVER_WIDTH / 2;
    setPopover({
      index,
      above,
      left: Math.max(8, Math.min(left, box.width - POPOVER_WIDTH - 10)),
      top: above ? pill.top - box.top - POPOVER_HEIGHT - 6 : pill.bottom - box.top + 4,
    });
  }

  function hideSoon() {
    clearTimers();
    timers.current.push(window.setTimeout(() => setPopover(null), 140));
  }

  function stream(loop = false) {
    window.clearInterval(interval.current);
    clearTimers();
    let next = 0;
    setCount(0);
    setPopover(null);
    setPhase("running");
    interval.current = window.setInterval(() => {
      next += 1;
      if (next <= WORDS.length) setCount(next);
      else if (!loop) {
        window.clearInterval(interval.current);
        setPhase("done");
        // Briefly preview the first source so the interaction is discoverable.
        timers.current.push(
          window.setTimeout(() => {
            show(0);
            timers.current.push(window.setTimeout(() => setPopover(null), 2600));
          }, 400),
        );
      } else if (next > WORDS.length + 18) {
        next = 0;
        setPopover(null);
        setCount(0);
      }
    }, WORD_MS);
  }

  useEffect(() => {
    setPopover(null);
    if (state === "idle") {
      setCount(0);
      setPhase("idle");
    } else if (state === "done") {
      setCount(WORDS.length);
      setPhase("done");
    } else {
      stream(state === "running");
    }
    return () => {
      window.clearInterval(interval.current);
      clearTimers();
    };
  }, [state]);

  const source = popover ? SOURCES[popover.index] : undefined;
  const cited = WORDS.slice(0, count).filter((word) => word.startsWith("[")).length;

  return (
    <div
      ref={root}
      onKeyDown={(event) => {
        if (event.key === "Escape" && popover) {
          event.stopPropagation();
          clearTimers();
          setPopover(null);
        }
      }}
      className="relative mx-auto flex h-[440px] w-full max-w-none flex-col rounded-[18px] border border-zinc-200 bg-white px-4 pt-3.5 pb-3 text-left text-zinc-950 shadow-sm shadow-zinc-900/4 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50 [corner-shape:squircle]"
    >
      {phase === "idle" ? (
        <>
          <p className="mt-auto text-lg leading-6 font-medium tracking-tight text-balance">
            Can I add an index without blocking writes?
          </p>
          <button
            type="button"
            onClick={() => stream()}
            className={`mt-3 flex h-7 items-center gap-1.5 self-start rounded-lg bg-[#FA243E] px-2.5 text-xs font-medium text-white transition-colors hover:bg-rose-700 ${FOCUS}`}
          >
            <ArrowUp className="size-3.5" />
            Ask
          </button>
        </>
      ) : (
        <>
          <p
            aria-busy={phase === "running"}
            className="min-h-0 flex-1 overflow-y-auto text-[13.5px] leading-[22px] text-zinc-700 [scrollbar-width:none] dark:text-zinc-300"
          >
            {WORDS.map((word, position) => {
              const visible = position < count;
              const fade = `transition-opacity duration-200 motion-reduce:transition-none ${visible ? "opacity-100" : "opacity-0"}`;
              const citation = /^\[(\d+)\]$/.exec(word);
              if (!citation)
                return (
                  <span key={position} aria-hidden={!visible} className={fade}>
                    {word}{" "}
                  </span>
                );
              const index = Number(citation[1]) - 1;
              const selected = popover?.index === index;
              return (
                <span key={position} className={fade}>
                  <button
                    ref={(node) => {
                      pills.current[index] = node;
                    }}
                    type="button"
                    disabled={!visible}
                    aria-label={`Source ${index + 1}: ${SOURCES[index]?.title ?? ""}`}
                    aria-describedby={selected ? `${id}-source` : undefined}
                    onPointerEnter={() => show(index)}
                    onPointerLeave={hideSoon}
                    onFocus={() => show(index)}
                    onBlur={hideSoon}
                    onClick={() => show(index)}
                    className={`inline-grid h-[18px] min-w-[18px] place-items-center rounded-md px-1 align-[1px] font-mono text-[11px] leading-none tabular-nums transition-colors ${FOCUS} ${
                      selected
                        ? "bg-[#FA243E] text-white"
                        : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-white/10 dark:text-zinc-200 dark:hover:bg-white/15"
                    }`}
                  >
                    {index + 1}
                  </button>{" "}
                </span>
              );
            })}
          </p>
          <p className="mt-2 flex h-4 shrink-0 items-center gap-2 text-[11px] text-zinc-500 dark:text-zinc-400">
            <span
              className={`size-1.5 rounded-full ${
                phase === "running" ? "animate-pulse bg-rose-500 motion-reduce:animate-none" : "bg-emerald-500"
              }`}
            />
            {cited} {cited === 1 ? "source" : "sources"} cited
          </p>
        </>
      )}

      <AnimatePresence>
        {popover && source && (
          <motion.div
            key={popover.index}
            id={`${id}-source`}
            initial={{ opacity: 0, y: popover.above ? 5 : -5, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={reduce ? { duration: 0 } : { type: "spring", duration: 0.24, bounce: 0.1 }}
            onPointerEnter={clearTimers}
            onPointerLeave={hideSoon}
            onFocus={clearTimers}
            onBlur={hideSoon}
            style={{ left: popover.left, top: popover.top, width: POPOVER_WIDTH, height: POPOVER_HEIGHT }}
            className="absolute z-10 rounded-xl border border-zinc-200 bg-white p-3 shadow-lg shadow-zinc-900/12 dark:border-white/12 dark:bg-zinc-900 dark:shadow-black/50"
          >
            <a
              href={source.url}
              target="_blank"
              rel="noreferrer"
              className={`flex items-center gap-1 rounded text-[13px] leading-4 font-medium hover:underline ${FOCUS}`}
            >
              <span className="truncate">{source.title}</span>
              <ArrowUpRight className="size-3 shrink-0 text-zinc-500 dark:text-zinc-400" />
            </a>
            <p className="mt-0.5 text-[11px] leading-4 text-zinc-500 dark:text-zinc-400">{source.domain}</p>
            <p className="mt-1 line-clamp-2 text-xs leading-4 text-zinc-600 dark:text-zinc-300">{source.excerpt}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
```
