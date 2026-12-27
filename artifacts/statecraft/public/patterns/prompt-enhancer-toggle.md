# Prompt Enhancer Toggle

> One-click Enhance button that rewrites a rough prompt into a structured prompt with Undo.

- **Slug:** `prompt-enhancer-toggle`
- **Category:** Prompt & Input (`prompt-input`)
- **Docs:** https://statecraft.dev/patterns/prompt-enhancer-toggle
- **Markdown:** https://statecraft.dev/patterns/prompt-enhancer-toggle.md
- **Registry JSON:** https://statecraft.dev/r/prompt-enhancer-toggle.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/prompt-enhancer-toggle.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** lucide-react

## What is Prompt Enhancer Toggle?

Prompt Enhancer Toggle is a free Statecraft pattern in Prompt & Input. One-click Enhance button that rewrites a rough prompt into a structured prompt with Undo.

## When to use it

Use Prompt Enhancer Toggle when an AI product needs a clearer prompt, model, command, or context control.

## How to install it with shadcn/CLI

Install Prompt Enhancer Toggle with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/prompt-enhancer-toggle.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/prompt-enhancer-toggle.md or call https://statecraft.dev/api/patterns/prompt-enhancer-toggle.

## States

- `idle`
- `running`
- `done`

## Props

- `state`: `"idle" | "running" | "done" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/prompt-enhancer-toggle`.
3. Pass `state` from your agent run (`idle` | `running` | `done`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";

type State = "idle" | "running" | "done" | "error";

const ROUGH = "fix checkout totals maybe rounding??";
const CRISP = "Find the checkout rounding bug, add a regression test, and keep currency in cents.";

export default function PromptEnhancerToggle({ state }: { state?: State }) {
  const [text, setText] = useState(state === "done" ? CRISP : ROUGH);
  const [busy, setBusy] = useState(state === "running");
  const [prev, setPrev] = useState<string | null>(state === "done" ? ROUGH : null);

  useEffect(() => {
    if (state === "idle") {
      setText(ROUGH);
      setBusy(false);
      setPrev(null);
      return;
    }
    if (state === "running") {
      setText(ROUGH);
      setBusy(true);
      setPrev(null);
      return;
    }
    if (state === "done") {
      setText(CRISP);
      setBusy(false);
      setPrev(ROUGH);
      return;
    }
    setText(ROUGH);
    setBusy(false);
    setPrev(null);
  }, [state]);

  const enhance = () => {
    setBusy(true);
    window.setTimeout(() => {
      setPrev(text);
      setText(CRISP);
      setBusy(false);
    }, 700);
  };

  return (
    <section className="w-full max-w-none rounded-2xl border border-zinc-200 bg-white p-3.5 text-left text-zinc-950 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50 h-[440px] [corner-shape:squircle]" aria-label="Prompt enhancer">
      <p key={busy ? "busy" : text} className="min-h-12 text-[13px] leading-5 animate-in fade-in slide-in-from-bottom-1 duration-200 motion-reduce:animate-none">{busy ? "Enhancing prompt…" : text}</p>
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={enhance} disabled={busy} className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#FA243E] px-3 text-xs font-medium text-white disabled:opacity-60 transition-[background-color,border-color,transform,opacity] duration-150 active:scale-[.98] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA243E]">
          <Sparkles className={`size-3.5 ${busy ? "animate-pulse motion-reduce:animate-none" : ""}`} /> Enhance
        </button>
        {prev && (
          <button type="button" onClick={() => { setText(prev); setPrev(null); }} className="h-8 rounded-lg border border-zinc-200 px-3 text-xs font-medium dark:border-white/[0.1] transition-[background-color,border-color,transform,opacity] duration-150 active:scale-[.98] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA243E]">
            Undo
          </button>
        )}
      </div>
    </section>
  );
}
```
