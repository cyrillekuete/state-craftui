# Agent Task Log

> A foldable board column of agent tasks, each card showing its latest log line, agents, timer and unread chat. Folding gathers the agent marks in the header.

- **Slug:** `agent-task-log`
- **Category:** Multi-Agent & Artifacts (`multi-agent-artifacts`)
- **Docs:** https://statecraft.dev/patterns/agent-task-log
- **Markdown:** https://statecraft.dev/patterns/agent-task-log.md
- **Registry JSON:** https://statecraft.dev/r/agent-task-log.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/agent-task-log.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** motion

## What is Agent Task Log?

Agent Task Log is a free Statecraft pattern in Multi-Agent & Artifacts. A foldable board column of agent tasks, each card showing its latest log line, agents, timer and unread chat. Folding gathers the agent marks in the header.

## When to use it

Use Agent Task Log when several agents, traces, artifacts, or spend signals need a compact status view.

## How to install it with shadcn/CLI

Install Agent Task Log with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/agent-task-log.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/agent-task-log.md or call https://statecraft.dev/api/patterns/agent-task-log.

## States

- `idle`
- `running`
- `done`

## Props

- `state`: `"idle" | "running" | "done" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/agent-task-log`.
3. Pass `state` from your agent run (`idle` | `running` | `done`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

type State = "idle" | "running" | "done" | "error";
type Task = { id: number; title: string; priority?: boolean; lines: string[]; agents: string[]; time: number; unread: number };

const TASKS: Task[] = [
  { id: 194, title: "Fix checkout on Safari", priority: true, agents: ["Builder"], time: 252, unread: 2, lines: ["Reading the error report", "Patching the date parser", "Running 24 tests", "Opening a pull request"] },
  { id: 193, title: "Redesign the pricing page", agents: ["Reviewer", "Writer"], time: 1130, unread: 0, lines: ["Comparing with the design", "Rewriting plan names", "Checking mobile spacing", "Ready for review"] },
  { id: 192, title: "Send the weekly digest", agents: ["Courier"], time: 96, unread: 0, lines: ["Collecting 18 updates", "Writing the summary", "Checking every link", "Scheduled for 9:00 AM"] },
];
const TINTS: Record<string, string> = { Builder: "bg-sky-600", Reviewer: "bg-violet-600", Writer: "bg-emerald-700", Courier: "bg-amber-700" };

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA243E]";
const press = `transition-[background-color,border-color,color,transform] duration-150 active:scale-[.97] motion-reduce:transition-none motion-reduce:active:scale-100 ${focus}`;
const muted = "text-zinc-500 dark:text-zinc-400";
const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export default function AgentTaskLog({ state, size }: { state?: State; size?: "large" }) {
  const reduce = useReducedMotion();
  const [tasks, setTasks] = useState(TASKS);
  const [tick, setTick] = useState(0);
  const [folded, setFolded] = useState(false);
  const [paused, setPaused] = useState(false);
  const [draft, setDraft] = useState<string | null>(null);

  useEffect(() => {
    setTasks(TASKS); setTick(state === "done" ? 12 : 0); setFolded(false); setPaused(false); setDraft(null);
  }, [state]);

  const live = !paused && state !== "idle" && state !== "done";
  useEffect(() => {
    if (!live) return;
    const id = window.setInterval(() => setTick((t) => t + 1), 1000);
    return () => window.clearInterval(id);
  }, [live]);

  const spring = reduce ? { duration: 0 } : { type: "spring" as const, duration: 0.45, bounce: 0.12 };
  const marks = [...new Set(tasks.flatMap((t) => t.agents))];

  const mark = (name: string, key: string) => (
    <motion.span key={name} layoutId={reduce ? undefined : `atl-${key}`} transition={spring} title={name} className={`grid size-5 place-items-center rounded-full text-[9px] font-semibold text-white ring-2 ring-white dark:ring-[#18181B] ${TINTS[name] ?? "bg-zinc-600"}`}>
      {name[0]}<span className="sr-only">{name.slice(1)}</span>
    </motion.span>
  );

  const add = (e: FormEvent) => {
    e.preventDefault();
    const title = draft?.trim();
    if (!title) return;
    setTasks((list) => [{ id: list[0].id + 1, title, agents: ["Builder"], time: -tick, unread: 0, lines: ["Queued", "Reading the task", "Making a plan", "Working on it"] }, ...list]);
    setDraft(null);
  };

  return (
    <section aria-label="Agent task log" className="flex min- w-full max-w-none justify-center rounded-[19px] border border-zinc-200 bg-white p-3 text-left text-zinc-950 [corner-shape:squircle] dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50">
      <div className={`flex w-full ${size === "large" ? "max-w-[340px]" : "max-w-none"} flex-col gap-2 self-start rounded-xl bg-zinc-100 p-2 dark:bg-white/[0.04]`}>
        <div className="flex items-center gap-2">
          <button type="button" aria-expanded={!folded} onClick={() => setFolded(!folded)} className={`flex h-8 min-w-0 flex-1 items-center gap-2 rounded-lg px-1 text-sm font-semibold ${focus}`}>
            <span aria-hidden className={`size-3 shrink-0 rounded-full border-2 ${live ? "border-[#FA243E]" : "border-zinc-400"}`} />
            In progress
            <span className={`font-normal tabular-nums ${muted}`}>{tasks.length}</span>
            {folded && <span className="ml-auto flex -space-x-1">{marks.map((m) => mark(m, m))}</span>}
          </button>
          <button type="button" aria-pressed={paused} onClick={() => setPaused(!paused)} className={`h-7 rounded-lg px-2 text-xs font-medium hover:bg-zinc-200 dark:hover:bg-white/10 ${muted} ${press}`}>{paused ? "Resume" : "Pause"}</button>
        </div>

        <AnimatePresence initial={false}>
          {!folded && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reduce ? 0 : 0.22 }} className="overflow-hidden">
              <ul className="max-h-[320px] space-y-2 overflow-y-auto p-0.5">
                {tasks.map((t) => {
                  const age = Math.max(0, tick + Math.min(t.time, 0));
                  const line = t.lines[Math.min(t.lines.length - 1, Math.floor(age / 3))];
                  return (
                    <motion.li layout={!reduce} key={t.id} className="rounded-lg border border-zinc-200 bg-white p-2.5 dark:border-white/[0.08] dark:bg-[#18181B]">
                      <div className={`flex items-center justify-between font-mono text-[11px] ${muted}`}>
                        <span>TASK-{t.id}</span>
                        {t.priority && <span className="font-sans font-medium text-rose-600 dark:text-rose-400">High priority</span>}
                      </div>
                      <p className="mt-1 truncate text-sm font-medium" title={t.title}>{t.title}</p>
                      <motion.p key={line} initial={reduce ? false : { opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className={`mt-0.5 truncate text-xs ${muted}`}>{line}</motion.p>
                      <div className="mt-2 flex h-7 items-center gap-2">
                        {/* The first card to show an agent owns its shared mark, so folding gathers it. */}
                        <span className="flex -space-x-1">{t.agents.map((a) => mark(a, tasks.find((x) => x.agents.includes(a))?.id === t.id ? a : `${a}-${t.id}`))}</span>
                        <span className={`text-xs tabular-nums ${muted}`}>{clock(Math.max(0, t.time + tick))}</span>
                        <button type="button" aria-label={`Chat about ${t.title}${t.unread ? `, ${t.unread} unread` : ""}`} onClick={() => setTasks((list) => list.map((x) => (x.id === t.id ? { ...x, unread: 0 } : x)))} className={`ml-auto flex h-7 items-center gap-1.5 rounded-lg border border-zinc-200 px-2.5 text-xs font-medium hover:bg-zinc-100 dark:border-white/10 dark:hover:bg-white/5 ${press}`}>
                          Chat
                          {t.unread > 0 && <span className="grid size-4 place-items-center rounded-full bg-[#FA243E] text-[10px] text-white">{t.unread}</span>}
                        </button>
                      </div>
                    </motion.li>
                  );
                })}
              </ul>
              {draft === null ? (
                <button type="button" onClick={() => setDraft("")} className={`mt-1 h-8 w-full rounded-lg px-2 text-left text-xs font-medium hover:bg-zinc-200 dark:hover:bg-white/10 ${muted} ${press}`}>+ New task</button>
              ) : (
                <form onSubmit={add} className="p-0.5 pt-1.5">
                  <input autoFocus aria-label="New task" placeholder="Describe the task, then press Enter" value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === "Escape" && setDraft(null)} className={`h-8 w-full rounded-lg border border-zinc-200 bg-white px-2.5 text-xs dark:border-white/10 dark:bg-[#18181B] ${focus}`} />
                </form>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
```
