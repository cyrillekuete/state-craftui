# Memory Pill & Remembered Toast

> Saved-to-memory pill that appears during a chat turn and expands to the stored fact with Edit and Forget actions.

- **Slug:** `memory-remembered-toast`
- **Category:** Memory & Context (`memory-context`)
- **Docs:** https://statecraft.dev/patterns/memory-remembered-toast
- **Markdown:** https://statecraft.dev/patterns/memory-remembered-toast.md
- **Registry JSON:** https://statecraft.dev/r/memory-remembered-toast.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/memory-remembered-toast.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** motion, lucide-react

## What is Memory Pill & Remembered Toast?

Memory Pill & Remembered Toast is a free Statecraft pattern in Memory & Context. Saved-to-memory pill that appears during a chat turn and expands to the stored fact with Edit and Forget actions.

## When to use it

Use Memory Pill & Remembered Toast when an agent needs to remember facts, index sources, switch personas, or pin session context.

## How to install it with shadcn/CLI

Install Memory Pill & Remembered Toast with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/memory-remembered-toast.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/memory-remembered-toast.md or call https://statecraft.dev/api/patterns/memory-remembered-toast.

## States

- `idle`
- `running`
- `done`

## Props

- `state`: `"idle" | "running" | "done" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/memory-remembered-toast`.
3. Pass `state` from your agent run (`idle` | `running` | `done`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Bookmark, Check, Pencil, Trash2 } from "lucide-react";

type State = "idle" | "running" | "done" | "error";
type Phase = "idle" | "saving" | "saved" | "forgotten";

const FACT = "Prefers concise replies and metric units.";
const FOCUS = "outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#FA243E]";

export default function MemoryRememberedToast({ state }: { state?: State }) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>(state === "running" ? "saving" : state === "done" ? "saved" : "idle");
  const [open, setOpen] = useState(state === "done");
  const [fact, setFact] = useState(FACT);
  const [draft, setDraft] = useState(FACT);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    setFact(FACT);
    setDraft(FACT);
    setEditing(false);
    if (state === "idle") {
      setPhase("idle");
      setOpen(false);
      return;
    }
    if (state === "running") {
      setPhase("saving");
      setOpen(false);
      return;
    }
    if (state === "done") {
      setPhase("saved");
      setOpen(true);
      return;
    }
    setPhase("idle");
    setOpen(false);
    const save = window.setTimeout(() => setPhase("saving"), 700);
    const done = window.setTimeout(() => {
      setPhase("saved");
      setOpen(true);
    }, 1800);
    return () => {
      window.clearTimeout(save);
      window.clearTimeout(done);
    };
  }, [state]);

  const spring = reduce ? { duration: 0 } : { type: "spring" as const, duration: 0.28, bounce: 0.12 };

  return (
    <section className="w-full max-w-none rounded-2xl border border-zinc-200 bg-white p-3.5 text-left text-zinc-950 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50 h-[440px] [corner-shape:squircle]" aria-label="Memory toast demo">
      <p className="rounded-2xl rounded-br-md bg-zinc-900 px-3 py-2 text-[13px] leading-5 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-900">
        Remember that I like short answers and metric units.
      </p>
      <div className="mt-3 min-h-[92px]">
        <AnimatePresence initial={false}>
          {phase !== "idle" && phase !== "forgotten" && (
            <motion.div
              key="pill"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={spring}
              className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50 dark:border-white/[0.08] dark:bg-[#18181B]"
            >
              <button
                type="button"
                onClick={() => phase === "saved" && setOpen((value) => !value)}
                className={`flex h-9 w-full items-center gap-2 px-3 text-xs font-medium ${FOCUS} transition-[background-color,border-color,transform,opacity] duration-150 active:scale-[.98] motion-reduce:transition-none motion-reduce:active:scale-100`}
              >
                {phase === "saving" ? (
                  <span className="size-3.5 animate-spin rounded-full border-2 border-rose-500/25 border-t-rose-500 motion-reduce:animate-none" />
                ) : (
                  <Bookmark className="size-3.5 text-[#FA243E]" />
                )}
                {phase === "saving" ? "Saving to memory" : "Saved to memory"}
                {phase === "saved" && <span className="ml-auto text-[11px] text-zinc-500 dark:text-zinc-400">{open ? "Hide" : "Show"}</span>}
              </button>
              <AnimatePresence initial={false}>
                {open && phase === "saved" && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={spring} className="border-t border-zinc-200 px-3 py-2.5 dark:border-white/[0.08]">
                    {editing ? (
                      <input
                        value={draft}
                        onChange={(event) => setDraft(event.target.value)}
                        aria-label="Edit remembered fact"
                        className={`h-8 w-full rounded-lg border border-zinc-300 bg-white px-2 text-xs dark:border-white/[0.14] dark:bg-[#111113] ${FOCUS}`}
                      />
                    ) : (
                      <p className="text-[13px] leading-5">{fact}</p>
                    )}
                    <div className="mt-2 flex gap-2">
                      {editing ? (
                        <button
                          type="button"
                          onClick={() => {
                            setFact(draft.trim() || FACT);
                            setEditing(false);
                          }}
                          className={`inline-flex h-7 items-center gap-1 rounded-lg bg-[#FA243E] px-2.5 text-xs font-medium text-white ${FOCUS} transition-[background-color,border-color,transform,opacity] duration-150 active:scale-[.98] motion-reduce:transition-none motion-reduce:active:scale-100`}
                        >
                          <Check className="size-3" /> Save
                        </button>
                      ) : (
                        <button type="button" onClick={() => { setDraft(fact); setEditing(true); }} className={`inline-flex h-7 items-center gap-1 rounded-lg border border-zinc-200 px-2.5 text-xs font-medium dark:border-white/[0.1] ${FOCUS} transition-[background-color,border-color,transform,opacity] duration-150 active:scale-[.98] motion-reduce:transition-none motion-reduce:active:scale-100`}>
                          <Pencil className="size-3" /> Edit
                        </button>
                      )}
                      <button type="button" onClick={() => { setPhase("forgotten"); setOpen(false); setEditing(false); }} className={`inline-flex h-7 items-center gap-1 rounded-lg px-2.5 text-xs font-medium text-rose-600 dark:text-rose-400 ${FOCUS} transition-[background-color,border-color,transform,opacity] duration-150 active:scale-[.98] motion-reduce:transition-none motion-reduce:active:scale-100`}>
                        <Trash2 className="size-3" /> Forget
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
        {phase === "forgotten" && <p className="text-xs text-zinc-500 dark:text-zinc-400">Fact removed from memory.</p>}
        {phase === "idle" && (
          <button type="button" onClick={() => { setPhase("saving"); window.setTimeout(() => { setPhase("saved"); setOpen(true); }, 900); }} className={`mt-1 h-8 rounded-lg bg-[#FA243E] px-3 text-xs font-medium text-white ${FOCUS} transition-[background-color,border-color,transform,opacity] duration-150 active:scale-[.98] motion-reduce:transition-none motion-reduce:active:scale-100`}>
            Send turn
          </button>
        )}
      </div>
    </section>
  );
}
```
