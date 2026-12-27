# Call Summary & Action-Item Card

> Post-call summary with a simulated audio scrubber, three key decisions and one-click task and recap actions.

- **Slug:** `call-summary-action-card`
- **Category:** Voice & Realtime (`voice-realtime`)
- **Docs:** https://statecraft.dev/patterns/call-summary-action-card
- **Markdown:** https://statecraft.dev/patterns/call-summary-action-card.md
- **Registry JSON:** https://statecraft.dev/r/call-summary-action-card.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/call-summary-action-card.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** lucide-react

## What is Call Summary & Action-Item Card?

Call Summary & Action-Item Card is a free Statecraft pattern in Voice & Realtime. Post-call summary with a simulated audio scrubber, three key decisions and one-click task and recap actions.

## When to use it

Use Call Summary & Action-Item Card when a voice or realtime agent needs a clear turn, transcript, or call summary.

## How to install it with shadcn/CLI

Install Call Summary & Action-Item Card with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/call-summary-action-card.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/call-summary-action-card.md or call https://statecraft.dev/api/patterns/call-summary-action-card.

## States

- `idle`
- `running`
- `done`

## Props

- `none`: `—` (optional) — This pattern owns its own interactive state. No props are required.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/call-summary-action-card`.
3. Render the component and lift any selection it owns into your app state.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useState } from "react";
import { Check, CirclePlay, ListPlus, Send } from "lucide-react";

const duration = 138;
const time = (n: number) => `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(n % 60).padStart(2, "0")}`;

export default function CallSummaryActionCard() {
  const [position, setPosition] = useState(36);
  const [done, setDone] = useState<string[]>([]);
  const complete = (label: string) => setDone((items) => items.includes(label) ? items : [...items, label]);
  return <section className="w-full max-w-[480px] rounded-2xl border bg-card p-5 text-card-foreground shadow-sm sm:p-6" aria-label="Call summary">
    <header className="flex items-start justify-between gap-3"><div><p className="text-sm font-semibold">Call summary</p><p className="mt-1 text-xs text-muted-foreground">Product sync · Today, 10:32 AM</p></div><span className="rounded-full border px-2.5 py-1 text-[11px] text-muted-foreground">2 participants</span></header>
    <div className="mt-5 rounded-xl border bg-well p-3.5"><div className="flex items-center gap-3"><button type="button" onClick={() => setPosition((n) => n >= duration ? 0 : Math.min(duration, n + 10))} aria-label="Advance audio playback" className="grid size-9 shrink-0 place-items-center rounded-full border bg-card hover:bg-background"><CirclePlay className="size-4" /></button><div className="min-w-0 flex-1"><div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-muted-foreground"><span>{time(position)}</span><span>02:18</span></div><input type="range" min="0" max={duration} value={position} onChange={(e) => setPosition(Number(e.target.value))} aria-label="Call audio position" className="mt-2 h-1.5 w-full cursor-pointer accent-foreground" /></div></div><div className="mt-2 flex items-center gap-1"><span className="size-1.5 rounded-full bg-emerald-500" /><span className="text-[10px] text-muted-foreground">Recording available · 2:18</span></div></div>
    <div className="mt-5"><h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Key decisions</h3><ul className="mt-3 space-y-3 text-sm leading-5"><li className="flex gap-2.5"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-foreground/50" />Launch the refreshed onboarding flow on Friday.</li><li className="flex gap-2.5"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-foreground/50" />Keep the first-run checklist to three steps.</li><li className="flex gap-2.5"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-foreground/50" />Review activation metrics after the first week.</li></ul></div>
    <div className="mt-5 flex flex-wrap gap-2 border-t pt-4"><button type="button" onClick={() => complete("task")} className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-colors hover:bg-well">{done.includes("task") ? <Check className="size-3.5 text-emerald-600" /> : <ListPlus className="size-3.5" />}{done.includes("task") ? "Task created" : "Create task"}</button><button type="button" onClick={() => complete("recap")} className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-colors hover:bg-well">{done.includes("recap") ? <Check className="size-3.5 text-emerald-600" /> : <Send className="size-3.5" />}{done.includes("recap") ? "Recap sent" : "Send recap"}</button></div>
  </section>;
}
```
