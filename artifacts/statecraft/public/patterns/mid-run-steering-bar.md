# Mid-Run Steering / Interrupt Bar

> Live running agent status bar with an inline redirect input that injects a course correction without canceling the run.

- **Slug:** `mid-run-steering-bar`
- **Category:** Approvals & Control (`approvals-control`)
- **Docs:** https://statecraft.dev/patterns/mid-run-steering-bar
- **Markdown:** https://statecraft.dev/patterns/mid-run-steering-bar.md
- **Registry JSON:** https://statecraft.dev/r/mid-run-steering-bar.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/mid-run-steering-bar.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** lucide-react

## What is Mid-Run Steering / Interrupt Bar?

Mid-Run Steering / Interrupt Bar is a free Statecraft pattern in Approvals & Control. Live running agent status bar with an inline redirect input that injects a course correction without canceling the run.

## When to use it

Use Mid-Run Steering / Interrupt Bar when a person must approve, reject, or roll back an agent action.

## How to install it with shadcn/CLI

Install Mid-Run Steering / Interrupt Bar with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/mid-run-steering-bar.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/mid-run-steering-bar.md or call https://statecraft.dev/api/patterns/mid-run-steering-bar.

## States

- `idle`
- `running`
- `done`

## Props

- `state`: `"idle" | "running" | "done" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/mid-run-steering-bar`.
3. Pass `state` from your agent run (`idle` | `running` | `done`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CornerDownLeft } from "lucide-react";

type State = "idle" | "running" | "done" | "error";

const STEPS = ["Scan invoices", "Match vendors", "Draft payouts"];

export default function MidRunSteeringBar({ state }: { state?: State }) {
  const [running, setRunning] = useState(state !== "idle" && state !== "done");
  const [step, setStep] = useState(state === "done" ? 2 : 0);
  const [note, setNote] = useState(state === "done" ? "Skip vendor matching" : "");
  const [draft, setDraft] = useState("");
  const [ms, setMs] = useState(0);

  useEffect(() => {
    if (state === "idle") {
      setRunning(false);
      setStep(0);
      setNote("");
      setMs(0);
      return;
    }
    if (state === "done") {
      setRunning(false);
      setStep(2);
      setNote("Skip vendor matching");
      return;
    }
    setRunning(true);
    setStep(0);
    const clock = window.setInterval(() => setMs((value) => value + 100), 100);
    const advance = window.setInterval(() => setStep((value) => Math.min(2, value + 1)), 1400);
    return () => {
      window.clearInterval(clock);
      window.clearInterval(advance);
    };
  }, [state]);

  const steer = (event: FormEvent) => {
    event.preventDefault();
    if (!draft.trim()) return;
    setNote(draft.trim());
    setDraft("");
    setStep(2);
  };

  return (
    <section className="w-full max-w-none rounded-2xl border border-zinc-200 bg-white p-3.5 text-left text-zinc-950 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50 h-[440px] [corner-shape:squircle]" aria-label="Mid-run steering">
      <div className="flex h-9 items-center gap-2">
        <span className={`size-2 rounded-full ${running ? "animate-pulse bg-rose-500 motion-reduce:animate-none" : "bg-emerald-500"}`} />
        <span className="min-w-0 flex-1 truncate text-[13px] font-medium">{note ? `Redirected: ${STEPS[step]}` : STEPS[step]}</span>
        <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">{(ms / 1000).toFixed(1)}s</span>
      </div>
      {note && <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">Course correction applied without canceling the run.</p>}
      <form onSubmit={steer} className="mt-3 flex h-9 items-center gap-2 rounded-xl border border-zinc-200 px-2 dark:border-white/[0.08]">
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Redirect agent…"
          aria-label="Redirect agent"
          className="min-w-0 flex-1 bg-transparent text-xs outline-none placeholder:text-zinc-400"
        />
        <button type="submit" aria-label="Send redirect" className="grid size-7 place-items-center rounded-lg text-zinc-500 hover:bg-zinc-100 dark:hover:bg-white/8 transition-[background-color,border-color,transform,opacity] duration-150 active:scale-[.98] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA243E]">
          <CornerDownLeft className="size-3.5" />
        </button>
      </form>
    </section>
  );
}
```
