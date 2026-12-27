# Multi-Modal Attachment Strip

> Interactive dropzone and attachment pills for image, PDF and audio that animate upload and parse states.

- **Slug:** `multimodal-attachment-strip`
- **Category:** Prompt & Input (`prompt-input`)
- **Docs:** https://statecraft.dev/patterns/multimodal-attachment-strip
- **Markdown:** https://statecraft.dev/patterns/multimodal-attachment-strip.md
- **Registry JSON:** https://statecraft.dev/r/multimodal-attachment-strip.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/multimodal-attachment-strip.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** lucide-react

## What is Multi-Modal Attachment Strip?

Multi-Modal Attachment Strip is a free Statecraft pattern in Prompt & Input. Interactive dropzone and attachment pills for image, PDF and audio that animate upload and parse states.

## When to use it

Use Multi-Modal Attachment Strip when an AI product needs a clearer prompt, model, command, or context control.

## How to install it with shadcn/CLI

Install Multi-Modal Attachment Strip with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/multimodal-attachment-strip.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/multimodal-attachment-strip.md or call https://statecraft.dev/api/patterns/multimodal-attachment-strip.

## States

- `idle`
- `running`
- `done`

## Props

- `state`: `"idle" | "running" | "done" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/multimodal-attachment-strip`.
3. Pass `state` from your agent run (`idle` | `running` | `done`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useEffect, useState } from "react";
import { FileAudio, FileImage, FileText, Paperclip } from "lucide-react";

type State = "idle" | "running" | "done" | "error";
type Item = { id: string; name: string; kind: "image" | "pdf" | "audio"; status: "Uploading" | "Parsing" | "Ready" };

const SEED: Item[] = [
  { id: "img", name: "receipt.png", kind: "image", status: "Ready" },
  { id: "pdf", name: "brief.pdf", kind: "pdf", status: "Ready" },
  { id: "aud", name: "standup.m4a", kind: "audio", status: "Ready" },
];

export default function MultimodalAttachmentStrip({ state }: { state?: State }) {
  const [items, setItems] = useState<Item[]>(state === "idle" ? [] : state === "running" ? SEED.map((item, i) => ({ ...item, status: i === 0 ? "Parsing" : "Uploading" })) : SEED);

  useEffect(() => {
    if (state === "idle") {
      setItems([]);
      return;
    }
    if (state === "done") {
      setItems(SEED);
      return;
    }
    if (state === "running") {
      setItems(SEED.map((item, i) => ({ ...item, status: i === 0 ? "Parsing" : "Uploading" })));
      return;
    }
    setItems([]);
    const add = window.setTimeout(() => setItems(SEED.map((item) => ({ ...item, status: "Uploading" }))), 300);
    const parse = window.setTimeout(() => setItems(SEED.map((item) => ({ ...item, status: "Parsing" }))), 1100);
    const ready = window.setTimeout(() => setItems(SEED), 1900);
    return () => {
      window.clearTimeout(add);
      window.clearTimeout(parse);
      window.clearTimeout(ready);
    };
  }, [state]);

  const icon = (kind: Item["kind"]) => (kind === "image" ? FileImage : kind === "pdf" ? FileText : FileAudio);

  return (
    <section className="w-full max-w-none rounded-2xl border border-dashed border-zinc-300 bg-white p-3.5 text-left text-zinc-950 dark:border-white/15 dark:bg-[#111113] dark:text-zinc-50 h-[440px] [corner-shape:squircle]" aria-label="Attachment strip">
      <button
        type="button"
        onClick={() => setItems(SEED.map((item) => ({ ...item, status: "Uploading" })))}
        className="flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-zinc-50 text-xs text-zinc-500 dark:bg-[#18181B] transition-[background-color,border-color,transform,opacity] duration-150 active:scale-[.98] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA243E]"
      >
        <Paperclip className="size-3.5" /> Drop image, PDF, or audio
      </button>
      <div className="mt-2 flex min-h-10 flex-wrap gap-1.5">
        {items.map((item) => {
          const Icon = icon(item.kind);
          return (
            <span key={item.id} className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-zinc-200 px-2 text-[11px] animate-in fade-in zoom-in-95 duration-200 motion-reduce:animate-none dark:border-white/[0.08]">
              <Icon className="size-3.5" />
              {item.name}
              <span className="font-mono tabular-nums text-zinc-500">{item.status}</span>
            </span>
          );
        })}
      </div>
    </section>
  );
}
```
