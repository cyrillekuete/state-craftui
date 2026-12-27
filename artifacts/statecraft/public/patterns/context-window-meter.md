# Context Window Meter

> Segmented token bar for system, files and messages with a percentage readout and an animated Compact button.

- **Slug:** `context-window-meter`
- **Category:** Prompt & Input (`prompt-input`)
- **Docs:** https://statecraft.dev/patterns/context-window-meter
- **Markdown:** https://statecraft.dev/patterns/context-window-meter.md
- **Registry JSON:** https://statecraft.dev/r/context-window-meter.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/context-window-meter.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** motion, lucide-react

## What is Context Window Meter?

Context Window Meter is a free Statecraft pattern in Prompt & Input. Segmented token bar for system, files and messages with a percentage readout and an animated Compact button.

## When to use it

Use Context Window Meter when an AI product needs a clearer prompt, model, command, or context control.

## How to install it with shadcn/CLI

Install Context Window Meter with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/context-window-meter.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/context-window-meter.md or call https://statecraft.dev/api/patterns/context-window-meter.

## States

- `idle`
- `running`
- `done`

## Props

- `state`: `"idle" | "running" | "done" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/context-window-meter`.
3. Pass `state` from your agent run (`idle` | `running` | `done`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Check, LoaderCircle, Minimize2, Undo2 } from "lucide-react";

type Phase = "filling" | "idle" | "running" | "done";
type Usage = [system: number, files: number, messages: number];

const LIMIT = 200_000;
const CELLS = 40;
const FRESH: Usage = [8_200, 9_600, 2_400];
const FULL: Usage = [8_200, 61_400, 92_300];
const COMPACTED: Usage = [8_200, 24_100, 15_900];

const SEGMENTS = [
  { label: "System", color: "bg-zinc-800 dark:bg-zinc-200" },
  { label: "Files", color: "bg-[#FA243E] dark:bg-rose-500" },
  { label: "Messages", color: "bg-rose-300 dark:bg-rose-300/60" },
];

const sum = (usage: Usage) => usage[0] + usage[1] + usage[2];
const short = (tokens: number) => `${(tokens / 1000).toFixed(1)}k`;

export default function ContextWindowMeter({
  state,
}: {
  state?: "idle" | "running" | "done" | "error";
}) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("idle");
  const [usage, setUsage] = useState<Usage>(state === "done" ? COMPACTED : state ? FULL : FRESH);
  const current = useRef<Usage>(usage);
  const frame = useRef(0);
  const timer = useRef(0);

  function stop() {
    cancelAnimationFrame(frame.current);
    window.clearTimeout(timer.current);
  }

  function put(next: Usage) {
    current.current = next;
    setUsage(next);
  }

  function tween(to: Usage, duration: number, onDone?: () => void) {
    cancelAnimationFrame(frame.current);
    const from = current.current;
    const start = performance.now();
    const step = (now: number) => {
      const progress = Math.min(Math.max((now - start) / duration, 0), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const mix = (index: 0 | 1 | 2) => from[index] + (to[index] - from[index]) * eased;
      put([mix(0), mix(1), mix(2)]);
      if (progress < 1) frame.current = requestAnimationFrame(step);
      else onDone?.();
    };
    if (reduce) {
      put(to);
      timer.current = window.setTimeout(() => onDone?.(), duration);
    } else {
      frame.current = requestAnimationFrame(step);
    }
  }

  function compact(loop = false) {
    stop();
    setPhase("running");
    timer.current = window.setTimeout(() => {
      tween(COMPACTED, 1500, () => {
        if (loop) {
          timer.current = window.setTimeout(() => {
            put(FULL);
            compact(true);
          }, 900);
        } else {
          setPhase("done");
        }
      });
    }, 500);
  }

  useEffect(() => {
    stop();
    if (state === "done") {
      put(COMPACTED);
      setPhase("done");
    } else if (state === "running") {
      put(FULL);
      compact(true);
    } else if (state) {
      put(FULL);
      setPhase("idle");
    } else {
      put(FRESH);
      setPhase("filling");
      timer.current = window.setTimeout(() => {
        tween(FULL, 2200, () => {
          setPhase("idle");
          timer.current = window.setTimeout(() => compact(), 1100);
        });
      }, 400);
    }
    return stop;
  }, [state, reduce]);

  function restore() {
    stop();
    setPhase("idle");
    tween(FULL, 600);
  }

  const total = sum(usage);
  const percent = (total / LIMIT) * 100;
  const high = percent >= 75;
  const edges = [usage[0], usage[0] + usage[1], total].map((value) => (value / LIMIT) * CELLS);
  const cellColor = (index: number) => {
    const segment = edges.findIndex((edge) => index + 0.5 < edge);
    return SEGMENTS[segment]?.color ?? "bg-zinc-200 dark:bg-white/8";
  };

  return (
    <div className="mx-auto w-full max-w-none rounded-[18px] border border-zinc-200 bg-white p-4 text-left text-zinc-950 shadow-sm shadow-zinc-900/4 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50 [corner-shape:squircle] h-[440px]">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">Context used</p>
          <p
            className={`mt-0.5 font-mono text-[28px] leading-8 tracking-tight tabular-nums transition-colors duration-200 ${
              high ? "text-amber-600 dark:text-amber-400" : ""
            }`}
          >
            {percent.toFixed(0)}%
          </p>
        </div>
        <button
          type="button"
          disabled={phase === "running" || phase === "filling"}
          onClick={() => (phase === "done" ? restore() : compact())}
          className="flex h-8 w-[112px] items-center justify-center gap-1.5 rounded-[10px] border border-zinc-200 text-xs font-medium transition-[background-color,transform,opacity] outline-none hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA243E] active:scale-[0.97] disabled:pointer-events-none disabled:text-zinc-500 dark:border-white/10 dark:hover:bg-white/5 dark:disabled:text-zinc-400"
        >
          {phase === "running" ? (
            <LoaderCircle className="size-3.5 animate-spin text-rose-500 motion-reduce:animate-none" />
          ) : phase === "done" ? (
            <Undo2 className="size-3.5" />
          ) : (
            <Minimize2 className="size-3.5" />
          )}
          {phase === "running" ? "Compacting" : phase === "done" ? "Restore" : "Compact"}
        </button>
      </div>

      <div
        role="meter"
        aria-label="Context window"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(percent)}
        aria-valuetext={`${short(total)} of 200k tokens`}
        className="mt-3.5 flex h-7 gap-[2px]"
      >
        {Array.from({ length: CELLS }, (_, index) => (
          <span
            key={index}
            className={`min-w-0 flex-1 rounded-[2px] transition-colors duration-200 motion-reduce:transition-none ${cellColor(index)}`}
          />
        ))}
      </div>

      <dl className="mt-3.5 grid grid-cols-3">
        {SEGMENTS.map((segment, index) => (
          <div key={segment.label}>
            <dt className="flex items-center gap-1.5 text-[11px] text-zinc-500 dark:text-zinc-400">
              <span className={`size-2 rounded-[2px] ${segment.color}`} />
              {segment.label}
            </dt>
            <dd className="mt-0.5 font-mono text-[13px] tabular-nums">{short(usage[index] ?? 0)}</dd>
          </div>
        ))}
      </dl>

      <p
        className="mt-3 flex h-4 items-center gap-1.5 text-[11px] text-zinc-500 dark:text-zinc-400"
        aria-live="polite"
      >
        {phase === "done" ? (
          <>
            <Check className="size-3 text-emerald-500" strokeWidth={2.5} />
            Freed {short(sum(FULL) - sum(COMPACTED))} tokens
          </>
        ) : phase === "running" ? (
          "Summarizing older messages"
        ) : high ? (
          "Compact soon to keep earlier messages"
        ) : (
          "200k token window"
        )}
      </p>
    </div>
  );
}
```
