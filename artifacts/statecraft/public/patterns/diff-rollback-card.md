# Diff & Rollback Card

> Compact before-and-after diff with Accept and Undo.

- **Slug:** `diff-rollback-card`
- **Category:** Approvals & Control (`approvals-control`)
- **Docs:** https://statecraft.dev/patterns/diff-rollback-card
- **Markdown:** https://statecraft.dev/patterns/diff-rollback-card.md
- **Registry JSON:** https://statecraft.dev/r/diff-rollback-card.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/diff-rollback-card.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** motion, lucide-react

## What is Diff & Rollback Card?

Diff & Rollback Card is a free Statecraft pattern in Approvals & Control. Compact before-and-after diff with Accept and Undo.

## When to use it

Use Diff & Rollback Card when a person must approve, reject, or roll back an agent action.

## How to install it with shadcn/CLI

Install Diff & Rollback Card with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/diff-rollback-card.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/diff-rollback-card.md or call https://statecraft.dev/api/patterns/diff-rollback-card.

## States

- `idle`
- `done`

## Props

- `state`: `"idle" | "done" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/diff-rollback-card`.
3. Pass `state` from your agent run (`idle` | `done`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, FileCode2, Undo2 } from "lucide-react";

type State = "idle" | "running" | "done" | "error";
type Phase = "proposed" | "accepted" | "reverted";

interface Line {
  kind: "same" | "removed" | "added";
  before?: number;
  after?: number;
  code: string;
}

const LINES: Line[] = [
  { kind: "same", before: 12, after: 12, code: "async function run(task: Task) {" },
  { kind: "removed", before: 13, code: "  const res = await model.call(task)" },
  { kind: "removed", before: 14, code: "  return res.text" },
  { kind: "added", after: 13, code: "  const call = () => model.call(task)" },
  { kind: "added", after: 14, code: "  const res = await retry(call, 3)" },
  { kind: "added", after: 15, code: '  return res.text ?? ""' },
  { kind: "same", before: 15, after: 16, code: "}" },
];

const button =
  "flex h-8 items-center gap-1.5 rounded-[10px] px-3 text-xs font-medium transition active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600";
const secondary = `${button} border border-zinc-200 hover:bg-zinc-50 dark:border-white/[0.1] dark:hover:bg-white/[0.06]`;

export default function DiffRollbackCard({ state }: { state?: State }) {
  return <DiffCard key={state ?? "auto"} state={state} />;
}

function DiffCard({ state }: { state?: State }) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>(state === "done" ? "accepted" : "proposed");
  const [touched, setTouched] = useState(false);

  // Demo only: accepts the change unless someone points at or focuses the card.
  useEffect(() => {
    if (state !== undefined || touched || phase !== "proposed") return;
    const id = setTimeout(() => setPhase("accepted"), 2800);
    return () => clearTimeout(id);
  }, [state, touched, phase]);

  const lines = LINES.filter(
    (l) =>
      phase === "proposed" || l.kind === "same" || l.kind === (phase === "accepted" ? "added" : "removed"),
  );
  const spring = reduce ? { duration: 0 } : { type: "spring" as const, duration: 0.28, bounce: 0.08 };

  return (
    <section
      aria-label="Proposed change to run-task.ts"
      onPointerEnter={() => setTouched(true)}
      onFocusCapture={() => setTouched(true)}
      className="w-full max-w-none overflow-hidden rounded-2xl border border-zinc-200 bg-white text-zinc-950 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50 [corner-shape:squircle] h-[440px]"
    >
      <header className="flex h-10 items-center gap-2 px-3.5">
        <FileCode2 aria-hidden className="size-3.5 text-zinc-500 dark:text-zinc-400" />
        <span className="truncate font-mono text-xs">lib/run-task.ts</span>
        <span className="ml-auto flex gap-2 font-mono text-[11px] tabular-nums">
          <span className="text-emerald-700 dark:text-emerald-400">+3</span>
          <span className="text-rose-600 dark:text-rose-400">-2</span>
        </span>
      </header>

      <div
        tabIndex={0}
        role="region"
        aria-label="Code changes"
        className="h-[144px] overflow-x-auto overflow-y-hidden border-y border-zinc-200 bg-zinc-50 py-2 font-mono text-[11px] leading-[18px] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-rose-600 dark:border-white/[0.08] dark:bg-[#0c0c0e]"
      >
        <div className="relative w-max min-w-full">
          <AnimatePresence initial={false} mode="popLayout">
            {lines.map((line) => {
              const marked = phase === "proposed" && line.kind !== "same";
              const tone = !marked
                ? ""
                : line.kind === "added"
                  ? "bg-emerald-500/[0.12] text-emerald-900 dark:text-emerald-200"
                  : "bg-rose-500/[0.12] text-rose-900 dark:text-rose-200";
              return (
                <motion.div
                  key={line.code}
                  layout={reduce ? false : "position"}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={spring}
                  className={`flex h-[18px] w-full whitespace-pre pr-3 transition-colors duration-200 ${tone}`}
                >
                  <span className="w-9 shrink-0 select-none pr-2 text-right tabular-nums text-zinc-500">
                    {phase === "reverted" ? line.before : (line.after ?? line.before)}
                  </span>
                  <span className="w-4 shrink-0 select-none">
                    {marked ? (line.kind === "added" ? "+" : "-") : " "}
                  </span>
                  <code>{line.code}</code>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      <footer className="flex h-[50px] items-center gap-2 px-3.5">
        <span role="status" className="mr-auto flex items-center gap-1.5 text-xs text-zinc-600 dark:text-zinc-400">
          {phase === "accepted" && <Check aria-hidden className="size-3.5 text-emerald-500" strokeWidth={2.5} />}
          {phase === "proposed" ? "Retry failed calls" : phase === "accepted" ? "Change applied" : "Original restored"}
        </span>
        {phase !== "reverted" && (
          <button type="button" className={secondary} onClick={() => setPhase("reverted")}>
            <Undo2 aria-hidden className="size-3" />
            Undo
          </button>
        )}
        {phase === "proposed" && (
          <button
            type="button"
            onClick={() => setPhase("accepted")}
            className={`${button} bg-zinc-900 text-zinc-50 hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-300`}
          >
            Accept
          </button>
        )}
        {phase === "reverted" && (
          <button type="button" className={secondary} onClick={() => setPhase("accepted")}>
            Reapply
          </button>
        )}
      </footer>
    </section>
  );
}
```
