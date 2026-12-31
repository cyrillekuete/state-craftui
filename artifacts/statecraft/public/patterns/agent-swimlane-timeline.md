# Agent Swimlane Timeline

> Compact horizontal lanes for Orchestrator, Researcher and Coder with animated task bars and handoff connectors.

- **Slug:** `agent-swimlane-timeline`
- **Category:** Multi-Agent & Artifacts (`multi-agent-artifacts`)
- **Docs:** https://statecraft.dev/patterns/agent-swimlane-timeline
- **Markdown:** https://statecraft.dev/patterns/agent-swimlane-timeline.md
- **Registry JSON:** https://statecraft.dev/r/agent-swimlane-timeline.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/agent-swimlane-timeline.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** motion

## What is Agent Swimlane Timeline?

Agent Swimlane Timeline is a free Statecraft pattern in Multi-Agent & Artifacts. Compact horizontal lanes for Orchestrator, Researcher and Coder with animated task bars and handoff connectors.

## When to use it

Use Agent Swimlane Timeline when several agents, traces, artifacts, or spend signals need a compact status view.

## How to install it with shadcn/CLI

Install Agent Swimlane Timeline with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/agent-swimlane-timeline.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/agent-swimlane-timeline.md or call https://statecraft.dev/api/patterns/agent-swimlane-timeline.

## States

- `idle`
- `running`
- `done`

## Props

- `state`: `"idle" | "running" | "done" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/agent-swimlane-timeline`.
3. Pass `state` from your agent run (`idle` | `running` | `done`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

type State = "idle" | "running" | "done" | "error";

const LANES = [
  { name: "Orchestrator", start: 0, width: 38 },
  { name: "Researcher", start: 28, width: 42 },
  { name: "Coder", start: 58, width: 36 },
];

export default function AgentSwimlaneTimeline({ state }: { state?: State }) {
  const reduce = useReducedMotion();
  const [progress, setProgress] = useState(state === "done" ? 1 : state === "idle" ? 0 : 0.15);

  useEffect(() => {
    if (state === "idle") {
      setProgress(0);
      return;
    }
    if (state === "done") {
      setProgress(1);
      return;
    }
    setProgress(0);
    const timer = window.setInterval(() => {
      setProgress((value) => {
        if (value >= 1) return state === "running" ? 0 : 1;
        return Math.min(1, value + 0.04);
      });
    }, 80);
    return () => window.clearInterval(timer);
  }, [state]);

  return (
    <section className="flex w-full max-w-none flex-col rounded-[19px] border border-zinc-200 bg-white p-3.5 text-left text-zinc-950 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50  [corner-shape:squircle]" aria-label="Agent swimlanes">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-[13px] font-semibold">Run lanes</p>
        <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">{Math.round(progress * 100)}%</span>
      </div>
      <div className="flex min-h-0 flex-1 flex-col justify-between py-2">
        {LANES.map((lane, index) => {
          const local = Math.max(0, Math.min(1, (progress * 100 - lane.start) / lane.width));
          return (
            <div key={lane.name} className="grid min-h-[36px] flex-1 grid-cols-[88px_1fr] items-center gap-2">
              <span className="truncate text-[11px] text-zinc-500 dark:text-zinc-400">{lane.name}</span>
              <div className="relative h-7 rounded-lg bg-zinc-100 dark:bg-white/[0.06]">
                <motion.div
                  initial={false}
                  animate={{ width: `${lane.width * local}%`, left: `${lane.start}%` }}
                  transition={reduce ? { duration: 0 } : { duration: 0.12 }}
                  className={`absolute top-1 h-5 rounded-md ${index === 2 ? "bg-emerald-500" : "bg-[#FA243E]"}`}
                />
                {index < LANES.length - 1 && progress * 100 > lane.start + lane.width - 4 && (
                  <span className="absolute top-7 left-[68%] h-2 w-px bg-zinc-300 dark:bg-white/20" />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
```
