# Knowledge Base Indexing Drawer

> Live file list animating through Chunking, Embedding and Synced with chunk counts in tabular figures.

- **Slug:** `knowledge-base-indexing`
- **Category:** Memory & Context (`memory-context`)
- **Docs:** https://statecraft.dev/patterns/knowledge-base-indexing
- **Markdown:** https://statecraft.dev/patterns/knowledge-base-indexing.md
- **Registry JSON:** https://statecraft.dev/r/knowledge-base-indexing.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/knowledge-base-indexing.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** lucide-react

## What is Knowledge Base Indexing Drawer?

Knowledge Base Indexing Drawer is a free Statecraft pattern in Memory & Context. Live file list animating through Chunking, Embedding and Synced with chunk counts in tabular figures.

## When to use it

Use Knowledge Base Indexing Drawer when an agent needs to remember facts, index sources, switch personas, or pin session context.

## How to install it with shadcn/CLI

Install Knowledge Base Indexing Drawer with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/knowledge-base-indexing.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/knowledge-base-indexing.md or call https://statecraft.dev/api/patterns/knowledge-base-indexing.

## States

- `idle`
- `running`
- `done`

## Props

- `state`: `"idle" | "running" | "done" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/knowledge-base-indexing`.
3. Pass `state` from your agent run (`idle` | `running` | `done`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useEffect, useState } from "react";
import { FileText } from "lucide-react";

type State = "idle" | "running" | "done" | "error";
type Stage = "Queued" | "Chunking" | "Embedding" | "Synced";

const FILES = [
  { name: "pricing-q4.pdf", chunks: 48 },
  { name: "api-spec.md", chunks: 22 },
  { name: "brand-guide.pdf", chunks: 36 },
];
const STAGES: Stage[] = ["Queued", "Chunking", "Embedding", "Synced"];

export default function KnowledgeBaseIndexing({ state }: { state?: State }) {
  const [tick, setTick] = useState(state === "done" ? 12 : state === "idle" ? 0 : 1);

  useEffect(() => {
    if (state === "idle") {
      setTick(0);
      return;
    }
    if (state === "done") {
      setTick(12);
      return;
    }
    setTick(state === "running" ? 1 : 0);
    const timer = window.setInterval(() => {
      setTick((value) => {
        if (value >= 12) {
          if (state === "running") return 1;
          window.clearInterval(timer);
          return 12;
        }
        return value + 1;
      });
    }, 420);
    return () => window.clearInterval(timer);
  }, [state]);

  const stageOf = (index: number): Stage => {
    const start = index * 4;
    if (tick <= start) return "Queued";
    if (tick >= start + 4) return "Synced";
    return STAGES[Math.min(3, tick - start)] ?? "Queued";
  };

  return (
    <section className="flex w-full max-w-none flex-col rounded-[19px] border border-zinc-200 bg-white p-3.5 text-left text-zinc-950 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50  [corner-shape:squircle]" aria-label="Knowledge base indexing">
      <header className="mb-3 flex shrink-0 items-center justify-between">
        <div>
          <p className="text-[13px] font-semibold">Knowledge base</p>
          <p className="text-[11px] text-zinc-500 dark:text-zinc-400">Indexing 3 sources</p>
        </div>
        <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
          {FILES.filter((_, index) => stageOf(index) === "Synced").length}/3
        </span>
      </header>
      <ul className="flex min-h-0 flex-1 flex-col justify-between gap-2">
        {FILES.map((file, index) => {
          const stage = stageOf(index);
          const tone =
            stage === "Synced"
              ? "text-emerald-600 dark:text-emerald-400"
              : stage === "Queued"
                ? "text-zinc-500 dark:text-zinc-400"
                : "text-rose-600 dark:text-rose-400";
          return (
            <li key={file.name} className="flex min-h-11 flex-1 items-center gap-2.5 rounded-xl border border-zinc-200 px-2.5 dark:border-white/[0.08]">
              <FileText className="size-3.5 shrink-0 text-zinc-500" />
              <span className="min-w-0 flex-1 truncate text-[13px]">{file.name}</span>
              <span className={`font-mono text-[11px] tabular-nums transition-colors duration-200 motion-reduce:transition-none ${tone}`}>
                {stage === "Synced" ? `${file.chunks} chunks` : stage}
              </span>
            </li>
          );
        })}
      </ul>
      {tick === 0 && (
        <button type="button" onClick={() => setTick(1)} className="mt-3 h-8 rounded-lg bg-[#FA243E] px-3 text-xs font-medium text-white outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#FA243E] transition-[background-color,border-color,transform,opacity] duration-150 active:scale-[.98] motion-reduce:transition-none motion-reduce:active:scale-100">
          Start indexing
        </button>
      )}
    </section>
  );
}
```
