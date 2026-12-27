# Tool Call Accordion

> One-line tool row that turns from spinner to check and expands to JSON arguments and output.

- **Slug:** `tool-call-accordion`
- **Category:** Tool Calls & Citations (`tool-calls-citations`)
- **Docs:** https://statecraft.dev/patterns/tool-call-accordion
- **Markdown:** https://statecraft.dev/patterns/tool-call-accordion.md
- **Registry JSON:** https://statecraft.dev/r/tool-call-accordion.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/tool-call-accordion.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** motion, lucide-react

## What is Tool Call Accordion?

Tool Call Accordion is a free Statecraft pattern in Tool Calls & Citations. One-line tool row that turns from spinner to check and expands to JSON arguments and output.

## When to use it

Use Tool Call Accordion when an agent calls tools or cites sources and people need to inspect that work.

## How to install it with shadcn/CLI

Install Tool Call Accordion with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/tool-call-accordion.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/tool-call-accordion.md or call https://statecraft.dev/api/patterns/tool-call-accordion.

## States

- `idle`
- `running`
- `done`
- `error`

## Props

- `state`: `"idle" | "running" | "done" | "error" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/tool-call-accordion`.
3. Pass `state` from your agent run (`idle` | `running` | `done` | `error`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, ChevronRight, Copy, LoaderCircle, RotateCw, Wrench, X } from "lucide-react";

type Phase = "idle" | "running" | "done" | "error";
type Run = { phase: Phase; loop: boolean };

const TOOL = "search_docs";
const LATENCY = 320;
const RUN_MS = 1700; // Slowed down so the transition is visible.

const ARGS = { query: "rotate api keys", limit: 3 };
const OUTPUT = {
  matches: 3,
  top: { title: "Key rotation", path: "/docs/security/keys", score: 0.92 },
};
const FAILURE = { error: "index_unavailable", status: 503 };

const FOCUS = "outline-none focus-visible:outline-2 focus-visible:outline-[#FA243E]";

/** Colors keys, strings and numbers without a syntax highlighting dependency. */
function Json({ value }: { value: unknown }) {
  const parts = JSON.stringify(value, null, 2).split(/("(?:[^"\\]|\\.)*"(?:\s*:)?|-?\d+(?:\.\d+)?)/);
  return (
    <pre className="font-mono text-[11.5px] leading-[17px] break-words whitespace-pre-wrap text-zinc-500 dark:text-zinc-400">
      {parts.map((part, index) => {
        let color = "";
        if (/^".*:$/.test(part)) color = "text-zinc-900 dark:text-zinc-100";
        else if (part.startsWith('"')) color = "text-emerald-700 dark:text-emerald-400";
        else if (/^-?\d/.test(part)) color = "text-rose-700 dark:text-rose-400";
        return (
          <span key={index} className={color}>
            {part}
          </span>
        );
      })}
    </pre>
  );
}

export default function ToolCallAccordion({
  state,
}: {
  state?: "idle" | "running" | "done" | "error";
}) {
  const reduce = useReducedMotion();
  const id = useId();
  const [run, setRun] = useState<Run>({ phase: state ?? "running", loop: state === "running" });
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(state === "done" || state === "error");
  const [copied, setCopied] = useState(false);
  const autoOpen = useRef(true);
  const copyTimer = useRef(0);

  const spring = reduce
    ? { duration: 0 }
    : { type: "spring" as const, duration: 0.26, bounce: 0.08 };

  useEffect(() => {
    autoOpen.current = true;
    setOpen(state === "done" || state === "error");
    setRun({ phase: state ?? "running", loop: state === "running" });
  }, [state]);

  useEffect(() => {
    setProgress(run.phase === "idle" || run.phase === "running" ? 0 : 1);
    if (run.phase !== "running") return;
    let start = performance.now();
    const timer = window.setInterval(() => {
      const next = (performance.now() - start) / RUN_MS;
      if (next < 1) setProgress(next);
      else if (run.loop) {
        start = performance.now();
        setProgress(0);
      } else {
        window.clearInterval(timer);
        setRun({ phase: "done", loop: false });
      }
    }, 50);
    return () => window.clearInterval(timer);
  }, [run]);

  // Open once the result lands, unless the reader already chose for themselves.
  useEffect(() => {
    if (run.phase !== "done" || !autoOpen.current) return;
    const timer = window.setTimeout(() => setOpen(true), 450);
    return () => window.clearTimeout(timer);
  }, [run.phase]);

  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  const { phase } = run;
  const result = phase === "error" ? FAILURE : OUTPUT;

  function start() {
    setCopied(false);
    setRun({ phase: "running", loop: false });
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(JSON.stringify({ args: ARGS, output: result }, null, 2));
    } catch {
      return;
    }
    setCopied(true);
    window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="flex h-[440px] w-full max-w-none flex-col rounded-[18px] border border-zinc-200 bg-white p-5 text-left text-zinc-950 [corner-shape:squircle] dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        onClick={() => {
          autoOpen.current = false;
          setOpen((value) => !value);
        }}
        className={`relative z-10 flex h-11 w-full shrink-0 items-center gap-2.5 rounded-[14px] border border-zinc-200 bg-white px-3 shadow-sm shadow-zinc-900/4 transition-[border-color,box-shadow,transform] duration-200 hover:bg-zinc-50 focus-visible:outline-offset-2 dark:border-white/[0.08] dark:bg-[#111113] dark:hover:bg-[#18181b] [corner-shape:squircle] ${FOCUS}`}
      >
        <span className="relative grid size-4 shrink-0 place-items-center">
          <AnimatePresence initial={false}>
            <motion.span
              key={phase}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={spring}
              className="absolute inset-0"
            >
              {phase === "idle" && <Wrench className="size-4 text-zinc-500 dark:text-zinc-400" />}
              {phase === "running" && (
                <LoaderCircle className="size-4 animate-spin text-rose-500 motion-reduce:animate-none" />
              )}
              {phase === "done" && <Check className="size-4 text-emerald-500" strokeWidth={2.75} />}
              {phase === "error" && <X className="size-4 text-rose-500" strokeWidth={2.75} />}
            </motion.span>
          </AnimatePresence>
        </span>
        <span className="truncate font-mono text-[13px]">{TOOL}</span>
        <span
          className={`ml-auto shrink-0 font-mono text-xs tabular-nums ${
            phase === "error" ? "text-rose-600 dark:text-rose-400" : "text-zinc-500 dark:text-zinc-400"
          }`}
        >
          {phase === "idle" ? "Queued" : phase === "error" ? "503" : `${Math.round(progress * LATENCY)}ms`}
        </span>
        <span className="sr-only" role="status">
          {phase === "done" ? "Completed" : phase === "error" ? "Failed" : phase === "running" ? "Running" : ""}
        </span>
        <ChevronRight
          className={`size-3.5 shrink-0 text-zinc-500 transition-transform duration-200 motion-reduce:transition-none dark:text-zinc-400 ${open ? "rotate-90" : ""}`}
        />
      </button>

      <div id={`${id}-panel`} className="min-h-0 flex-1 pt-1.5">
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={spring}
              tabIndex={0}
              role="region"
              aria-label={`${TOOL} details`}
              className={`max-h-full overflow-y-auto rounded-[14px] border border-zinc-200 bg-white [scrollbar-width:thin] dark:border-white/[0.08] dark:bg-[#111113] ${FOCUS}`}
            >
              <div className="flex gap-3 border-b border-zinc-200 px-3 py-2 dark:border-white/[0.08]">
                <div className="min-w-0 flex-1">
                  <p className="mb-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">Arguments</p>
                  <Json value={ARGS} />
                </div>
                <button
                  type="button"
                  aria-label={copied ? "Copied" : "Copy arguments and output"}
                  onClick={copy}
                  className={`grid size-7 shrink-0 place-items-center rounded-lg text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-white/8 dark:hover:text-zinc-50 ${FOCUS}`}
                >
                  {copied ? (
                    <Check className="size-3.5 text-emerald-500" strokeWidth={2.5} />
                  ) : (
                    <Copy className="size-3.5" />
                  )}
                </button>
              </div>
              <div className="px-3 py-2">
                <div className="mb-0.5 flex min-h-4 items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400">
                  Output
                  {(phase === "error" || phase === "idle") && (
                    <button
                      type="button"
                      onClick={start}
                      className={`flex h-6 items-center gap-1 rounded-md px-1.5 text-xs font-medium text-zinc-800 hover:bg-zinc-100 dark:text-zinc-100 dark:hover:bg-white/8 ${FOCUS}`}
                    >
                      <RotateCw className="size-3" />
                      {phase === "error" ? "Retry" : "Run"}
                    </button>
                  )}
                </div>
                {phase === "done" || phase === "error" ? (
                  <Json value={result} />
                ) : phase === "running" ? (
                  <div className="space-y-1.5 py-1" aria-label="Waiting for output">
                    {["w-2/5", "w-4/5", "w-3/5"].map((width) => (
                      <div
                        key={width}
                        className={`h-2.5 animate-pulse rounded bg-zinc-100 motion-reduce:animate-none dark:bg-white/8 ${width}`}
                      />
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">Not called yet</p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
```
