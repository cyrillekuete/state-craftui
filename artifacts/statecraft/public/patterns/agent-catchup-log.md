# Agent Catch-up Task Log

> Running agent tasks with a segmented progress log that separates read from new updates, expandable history, per-task pause and a foldable digest.

- **Slug:** `agent-catchup-log`
- **Category:** Multi-Agent & Artifacts (`multi-agent-artifacts`)
- **Docs:** https://statecraft.dev/patterns/agent-catchup-log
- **Markdown:** https://statecraft.dev/patterns/agent-catchup-log.md
- **Registry JSON:** https://statecraft.dev/r/agent-catchup-log.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/agent-catchup-log.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** motion

## What is Agent Catch-up Task Log?

Agent Catch-up Task Log is a free Statecraft pattern in Multi-Agent & Artifacts. Running agent tasks with a segmented progress log that separates read from new updates, expandable history, per-task pause and a foldable digest.

## When to use it

Use Agent Catch-up Task Log when several agents, traces, artifacts, or spend signals need a compact status view.

## How to install it with shadcn/CLI

Install Agent Catch-up Task Log with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/agent-catchup-log.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/agent-catchup-log.md or call https://statecraft.dev/api/patterns/agent-catchup-log.

## States

- `idle`
- `running`
- `done`

## Props

- `state`: `"idle" | "running" | "done" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/agent-catchup-log`.
3. Pass `state` from your agent run (`idle` | `running` | `done`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

type State = "idle" | "running" | "done" | "error";

const TASKS = [
  { id: "checkout", title: "Fix checkout on Safari", agent: "Builder", lines: ["Reproduced the frozen Pay button", "Traced it to a date parser", "Patched the parser", "Running 24 tests", "24 of 24 tests passed", "Opened the pull request"] },
  { id: "pricing", title: "Refresh the pricing page", agent: "Designer", lines: ["Read the brief", "Drafted two layouts", "Comparing with the design system", "Fixed spacing on mobile", "Checked dark mode", "Ready for review"] },
  { id: "digest", title: "Send the weekly digest", agent: "Writer", lines: ["Collected 18 updates", "Wrote the summary", "Cut it to five items", "Checked every link", "Scheduled for 9:00 AM", "Digest scheduled"] },
];
const END = TASKS[0].lines.length;

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA243E]";
const press = `transition-[background-color,border-color,color,transform] duration-150 active:scale-[.97] motion-reduce:transition-none motion-reduce:active:scale-100 ${focus}`;
const quiet = `h-7 rounded-lg border border-zinc-200 px-2.5 text-xs font-medium hover:bg-zinc-100 dark:border-white/10 dark:hover:bg-white/5 ${press}`;
const muted = "text-zinc-500 dark:text-zinc-400";

export default function AgentCatchupLog({ state }: { state?: State }) {
  const reduce = useReducedMotion();
  const initial = state === "done" ? END : 3;
  const [count, setCount] = useState(initial);
  const [seen, setSeen] = useState<Record<string, number>>({});
  const [paused, setPaused] = useState<Record<string, number>>({});
  const [open, setOpen] = useState<string | null>("checkout");
  const [folded, setFolded] = useState(false);

  useEffect(() => {
    setCount(initial); setSeen({}); setPaused({}); setOpen("checkout"); setFolded(false);
    if (state === "idle" || state === "done") return;
    const id = window.setInterval(() => setCount((c) => (c < END ? c + 1 : c)), 2200);
    return () => window.clearInterval(id);
  }, [state]);

  const at = (id: string) => paused[id] ?? count;
  const seenAt = (id: string) => seen[id] ?? 2;
  const unread = TASKS.reduce((n, t) => n + Math.max(0, at(t.id) - seenAt(t.id)), 0);
  const finished = TASKS.filter((t) => at(t.id) === END).length;
  const catchUp = () => setSeen(Object.fromEntries(TASKS.map((t) => [t.id, at(t.id)])));
  const togglePause = (id: string) => setPaused((p) => {
    const next = { ...p };
    if (id in next) delete next[id]; else next[id] = count;
    return next;
  });
  const move = { duration: reduce ? 0 : 0.22 };

  return (
    <section aria-label="Agent task catch-up log" className="flex min-h-[440px] w-full max-w-none flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white text-left text-zinc-950 [corner-shape:squircle] dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50">
      <header className="flex items-center gap-2 border-b border-zinc-200 px-3 py-2.5 dark:border-white/[0.08]">
        <button type="button" aria-expanded={!folded} onClick={() => setFolded(!folded)} className={`min-w-0 flex-1 rounded-md text-left ${focus}`}>
          <span className="flex items-center gap-1.5 text-sm font-semibold">Since you looked <span aria-hidden className={`text-[10px] ${muted}`}>{folded ? "▼" : "▲"}</span></span>
          <span role="status" className={`block text-xs tabular-nums ${muted}`}>{unread} new {unread === 1 ? "update" : "updates"}, {finished} of {TASKS.length} finished</span>
        </button>
        <button type="button" disabled={!unread} onClick={catchUp} className={`shrink-0 disabled:opacity-40 ${quiet}`}>Mark all read</button>
      </header>

      {folded ? (
        <p className={`m-auto max-w-[32ch] px-4 text-center text-sm ${muted}`}>{unread ? TASKS.filter((t) => at(t.id) > seenAt(t.id)).map((t) => `${t.title}: ${t.lines[at(t.id) - 1]}`).join(". ") : "You’re caught up"}</p>
      ) : (
        <ul className="divide-y divide-zinc-200 dark:divide-white/[0.08]">
          {TASKS.map((t) => {
            const n = at(t.id);
            const fresh = Math.max(0, n - seenAt(t.id));
            const done = n === END;
            const held = t.id in paused && !done;
            const expanded = open === t.id;
            return (
              <li key={t.id} className="px-3 py-2.5">
                <button type="button" aria-expanded={expanded} onClick={() => setOpen(expanded ? null : t.id)} className={`block w-full rounded-md text-left ${focus}`}>
                  <span className="flex items-center gap-2 text-sm">
                    <span className="truncate font-medium">{t.title}</span>
                    <span className={`ml-auto shrink-0 text-xs ${done ? "text-emerald-700 dark:text-emerald-400" : held ? "text-amber-700 dark:text-amber-400" : muted}`}>{done ? "Finished" : held ? "Paused" : t.agent}</span>
                  </span>
                  {/* One segment per log line: grey is read, red is new, empty is still to come. */}
                  <span aria-hidden className="my-1.5 flex gap-1">
                    {t.lines.map((line, i) => (
                      <span key={line} className="h-1 flex-1 overflow-hidden rounded-full bg-zinc-100 dark:bg-white/[0.07]">
                        <motion.span initial={false} animate={{ scaleX: i < n ? 1 : 0 }} transition={move} className={`block h-full origin-left ${i < seenAt(t.id) ? "bg-zinc-400 dark:bg-zinc-500" : "bg-[#FA243E]"}`} />
                      </span>
                    ))}
                  </span>
                  <span className={`flex items-center gap-2 text-xs ${muted}`}>
                    <motion.span key={n} initial={reduce ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={move} className="truncate">{t.lines[n - 1]}</motion.span>
                    {fresh > 0 && <span className="ml-auto shrink-0 tabular-nums font-medium text-zinc-950 dark:text-zinc-50">{fresh} new</span>}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={move} className="overflow-hidden">
                      <ol aria-label={`Log for ${t.title}`} className="mt-2 space-y-1 border-l border-zinc-200 pl-3 text-xs dark:border-white/10">
                        {t.lines.slice(0, n).map((line, i) => (
                          <li key={line} className={i < seenAt(t.id) ? muted : "font-medium"}>{line}{i >= seenAt(t.id) && <span className="sr-only"> (new)</span>}</li>
                        ))}
                      </ol>
                      <div className="flex gap-2 pt-2">
                        {!done && <button type="button" onClick={() => togglePause(t.id)} className={quiet}>{held ? "Resume" : "Pause"}</button>}
                        {fresh > 0 && <button type="button" onClick={() => setSeen((s) => ({ ...s, [t.id]: n }))} className={quiet}>Mark read</button>}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
```
