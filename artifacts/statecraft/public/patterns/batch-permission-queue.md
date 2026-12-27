# Batch Permission Queue

> Stacked deck of three pending agent actions to approve or reject one by one, or all at once.

- **Slug:** `batch-permission-queue`
- **Category:** Approvals & Control (`approvals-control`)
- **Docs:** https://statecraft.dev/patterns/batch-permission-queue
- **Markdown:** https://statecraft.dev/patterns/batch-permission-queue.md
- **Registry JSON:** https://statecraft.dev/r/batch-permission-queue.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/batch-permission-queue.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** motion, lucide-react

## What is Batch Permission Queue?

Batch Permission Queue is a free Statecraft pattern in Approvals & Control. Stacked deck of three pending agent actions to approve or reject one by one, or all at once.

## When to use it

Use Batch Permission Queue when a person must approve, reject, or roll back an agent action.

## How to install it with shadcn/CLI

Install Batch Permission Queue with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/batch-permission-queue.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/batch-permission-queue.md or call https://statecraft.dev/api/patterns/batch-permission-queue.

## States

- `idle`
- `done`

## Props

- `state`: `"idle" | "done" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/batch-permission-queue`.
3. Pass `state` from your agent run (`idle` | `done`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Database, GitBranch, Rocket, RotateCcw, X } from "lucide-react";

type State = "idle" | "running" | "done" | "error";
type Decision = "approved" | "rejected";

const ACTIONS = [
  { tool: "git_push", target: "origin/fix-session-expiry", effect: "Pushes 3 commits to a feature branch", icon: GitBranch },
  { tool: "run_migration", target: "0042_add_session_index", effect: "Locks the sessions table for about 8s", icon: Database },
  { tool: "deploy_preview", target: "web-app, preview", effect: "Creates a temporary public URL", icon: Rocket },
];
const DEMO: Decision[] = ["approved", "rejected", "approved"];

const button =
  "flex h-8 items-center justify-center gap-1.5 rounded-[10px] text-xs font-medium transition active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600";

export default function BatchPermissionQueue({ state }: { state?: State }) {
  return <Queue key={state ?? "auto"} state={state} />;
}

function Queue({ state }: { state?: State }) {
  const reduce = useReducedMotion();
  const [decisions, setDecisions] = useState<Decision[]>(state === "done" ? DEMO : []);
  const [touched, setTouched] = useState(false);
  const current = decisions.length;
  const finished = current === ACTIONS.length;
  const approved = decisions.filter((d) => d === "approved").length;

  // Demo only: works through the deck until someone points at or focuses it.
  useEffect(() => {
    if (state !== undefined || touched || finished) return;
    const id = setTimeout(() => setDecisions((d) => [...d, DEMO[d.length]]), 1900);
    return () => clearTimeout(id);
  }, [state, touched, finished, current]);

  const decide = (d: Decision) => setDecisions((all) => (all.length < ACTIONS.length ? [...all, d] : all));
  const spring = reduce ? { duration: 0 } : { type: "spring" as const, duration: 0.28, bounce: 0.12 };

  return (
    <section
      aria-label="Pending agent actions"
      onPointerEnter={() => setTouched(true)}
      onFocusCapture={() => setTouched(true)}
      className="w-full max-w-none rounded-2xl border border-zinc-200 bg-white p-3.5 text-zinc-950 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50 [corner-shape:squircle] h-[440px]"
    >
      <header className="flex h-7 items-center gap-2">
        <span className={`size-1.5 rounded-full ${finished ? "bg-emerald-500" : "bg-amber-500"}`} />
        <h3 role="status" className="text-[13px] font-medium">
          {finished ? (
            "Queue cleared"
          ) : (
            <>
              <span className="font-mono tabular-nums">{ACTIONS.length - current}</span> waiting for you
            </>
          )}
        </h3>
        {!finished && (
          <button
            type="button"
            onClick={() => setDecisions((d) => [...d, ...ACTIONS.slice(d.length).map((): Decision => "approved")])}
            className={`${button} -mr-1.5 ml-auto px-2 text-rose-600 hover:bg-rose-600/[0.07] dark:text-rose-400 dark:hover:bg-rose-400/10`}
          >
            Approve all
          </button>
        )}
      </header>

      <div className="relative mt-2.5 h-[116px] overflow-hidden">
        {ACTIONS.map((action, i) => {
          const decision = decisions[i];
          const depth = i - current;
          const Icon = action.icon;
          return (
            <motion.article
              key={action.tool}
              aria-hidden={depth !== 0}
              initial={false}
              animate={
                decision
                  ? { x: decision === "approved" ? "105%" : "-105%", y: 0, scale: 1, opacity: 0 }
                  : { x: 0, y: depth * 10, scale: 1 - depth * 0.05, opacity: 1 }
              }
              transition={spring}
              style={{ zIndex: ACTIONS.length - i, transformOrigin: "bottom center" }}
              className="pointer-events-none absolute inset-x-0 top-0 h-[94px] rounded-xl border border-zinc-200 bg-zinc-50 p-3 dark:border-white/[0.1] dark:bg-[#18181B]"
            >
              <motion.div initial={false} animate={{ opacity: depth <= 0 ? 1 : 0 }} transition={spring}>
                <p className="flex items-center gap-2">
                  <Icon aria-hidden className="size-3.5 text-zinc-500 dark:text-zinc-400" />
                  <span className="font-mono text-[13px]">{action.tool}</span>
                  <span className="ml-auto font-mono text-[11px] tabular-nums text-zinc-500 dark:text-zinc-400">
                    {i + 1}/{ACTIONS.length}
                  </span>
                </p>
                <p className="mt-2 truncate font-mono text-[11px] text-zinc-600 dark:text-zinc-400">{action.target}</p>
                <p className="mt-1.5 truncate text-xs">{action.effect}</p>
              </motion.div>
            </motion.article>
          );
        })}

        <AnimatePresence initial={false}>
          {finished && (
            <motion.ul
              initial={{ opacity: 0, y: reduce ? 0 : 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={spring}
              className="absolute inset-0 divide-y divide-zinc-200 dark:divide-white/[0.08]"
            >
              {ACTIONS.map((action, i) => {
                const ok = decisions[i] === "approved";
                return (
                  <li key={action.tool} className="flex h-[38px] items-center gap-2.5">
                    {ok ? (
                      <Check aria-hidden className="size-3.5 text-emerald-500" strokeWidth={2.5} />
                    ) : (
                      <X aria-hidden className="size-3.5 text-rose-500" strokeWidth={2.5} />
                    )}
                    <span className="font-mono text-xs">{action.tool}</span>
                    <span className="ml-auto text-[11px] text-zinc-500 dark:text-zinc-400">
                      {ok ? "Approved" : "Rejected"}
                    </span>
                  </li>
                );
              })}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>

      <footer className="mt-2.5 h-8">
        {finished ? (
          <div className="flex h-8 items-center justify-between">
            <span className="text-xs text-zinc-600 dark:text-zinc-400">
              <span className="font-mono tabular-nums">{approved}</span> of {ACTIONS.length} will run
            </span>
            <button
              type="button"
              onClick={() => setDecisions([])}
              className={`${button} -mr-1.5 px-2 text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-white/[0.06]`}
            >
              <RotateCcw aria-hidden className="size-3" />
              Review again
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              aria-label={`Reject ${ACTIONS[current].tool}`}
              onClick={() => decide("rejected")}
              className={`${button} border border-zinc-200 hover:bg-zinc-50 dark:border-white/[0.1] dark:hover:bg-white/[0.06]`}
            >
              <X aria-hidden className="size-3.5" />
              Reject
            </button>
            <button
              type="button"
              aria-label={`Approve ${ACTIONS[current].tool}`}
              onClick={() => decide("approved")}
              className={`${button} bg-zinc-900 text-zinc-50 hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-300`}
            >
              <Check aria-hidden className="size-3.5" />
              Approve
            </button>
          </div>
        )}
      </footer>
    </section>
  );
}
```
