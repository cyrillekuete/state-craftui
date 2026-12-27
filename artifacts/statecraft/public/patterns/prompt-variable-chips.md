# Prompt Variable & Template Chips

> Inline editable pill slots inside a structured prompt such as Summarize a document for an audience in three bullets.

- **Slug:** `prompt-variable-chips`
- **Category:** Prompt & Input (`prompt-input`)
- **Docs:** https://statecraft.dev/patterns/prompt-variable-chips
- **Markdown:** https://statecraft.dev/patterns/prompt-variable-chips.md
- **Registry JSON:** https://statecraft.dev/r/prompt-variable-chips.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/prompt-variable-chips.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** none

## What is Prompt Variable & Template Chips?

Prompt Variable & Template Chips is a free Statecraft pattern in Prompt & Input. Inline editable pill slots inside a structured prompt such as Summarize a document for an audience in three bullets.

## When to use it

Use Prompt Variable & Template Chips when an AI product needs a clearer prompt, model, command, or context control.

## How to install it with shadcn/CLI

Install Prompt Variable & Template Chips with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/prompt-variable-chips.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/prompt-variable-chips.md or call https://statecraft.dev/api/patterns/prompt-variable-chips.

## States

- `idle`
- `done`

## Props

- `state`: `"idle" | "done" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/prompt-variable-chips`.
3. Pass `state` from your agent run (`idle` | `done`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useState } from "react";

type State = "idle" | "running" | "done" | "error";

export default function PromptVariableChips({ state }: { state?: State }) {
  const [doc, setDoc] = useState(state === "done" ? "pricing-q4.pdf" : "doc");
  const [audience, setAudience] = useState(state === "done" ? "execs" : "audience");
  const [count, setCount] = useState(state === "done" ? "3 bullets" : "3 bullets");
  const [editing, setEditing] = useState<"doc" | "audience" | "count" | null>(null);

  const chip = (key: "doc" | "audience" | "count", value: string, setValue: (next: string) => void) =>
    editing === key ? (
      <input
        autoFocus
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onBlur={() => setEditing(null)}
        onKeyDown={(event) => event.key === "Enter" && setEditing(null)}
        aria-label={`Edit ${key}`}
        className="mx-0.5 inline-block h-6 w-24 rounded-md border border-[#FA243E] bg-white px-1.5 text-[12px] outline-none animate-in fade-in zoom-in-95 duration-150 motion-reduce:animate-none focus-visible:ring-2 focus-visible:ring-[#FA243E]/20 dark:bg-[#111113]"
      />
    ) : (
      <button type="button" onClick={() => setEditing(key)} className="mx-0.5 inline-flex h-6 items-center rounded-md bg-rose-50 px-1.5 text-[12px] font-medium text-rose-700 dark:bg-rose-500/12 dark:text-rose-300 transition-[background-color,border-color,transform,opacity] duration-150 active:scale-[.98] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA243E]">
        {value}
      </button>
    );

  return (
    <section className="w-full max-w-none rounded-2xl border border-zinc-200 bg-white p-3.5 text-left text-zinc-950 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50 h-[440px] [corner-shape:squircle]" aria-label="Prompt variables">
      <p className="text-[13px] leading-7">
        Summarize {chip("doc", doc, setDoc)} for {chip("audience", audience, setAudience)} in {chip("count", count, setCount)}.
      </p>
      <p className="mt-2 text-[11px] text-zinc-500">Click a chip to edit the slot.</p>
    </section>
  );
}
```
