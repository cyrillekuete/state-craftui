# Live Transcript & Interruption Stream

> Streaming conversation captions with mono timestamps and an animated user barge-in that interrupts the AI sentence.

- **Slug:** `live-transcript-interruption`
- **Category:** Voice & Realtime (`voice-realtime`)
- **Docs:** https://statecraft.dev/patterns/live-transcript-interruption
- **Markdown:** https://statecraft.dev/patterns/live-transcript-interruption.md
- **Registry JSON:** https://statecraft.dev/r/live-transcript-interruption.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/live-transcript-interruption.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** lucide-react

## What is Live Transcript & Interruption Stream?

Live Transcript & Interruption Stream is a free Statecraft pattern in Voice & Realtime. Streaming conversation captions with mono timestamps and an animated user barge-in that interrupts the AI sentence.

## When to use it

Use Live Transcript & Interruption Stream when a voice or realtime agent needs a clear turn, transcript, or call summary.

## How to install it with shadcn/CLI

Install Live Transcript & Interruption Stream with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/live-transcript-interruption.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/live-transcript-interruption.md or call https://statecraft.dev/api/patterns/live-transcript-interruption.

## States

- `idle`
- `running`
- `done`

## Props

- `none`: `—` (optional) — This pattern owns its own interactive state. No props are required.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/live-transcript-interruption`.
3. Render the component and lift any selection it owns into your app state.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useEffect, useState } from "react";
import { AudioLines, RotateCcw } from "lucide-react";

export default function LiveTranscriptInterruption() {
  const [interrupted, setInterrupted] = useState(false);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (interrupted) return;
    const timer = window.setTimeout(() => setInterrupted(true), 2500);
    return () => window.clearTimeout(timer);
  }, [interrupted, tick]);
  const replay = () => { setInterrupted(false); setTick((n) => n + 1); };
  return <section className="w-full max-w-[470px] rounded-2xl border bg-card p-5 text-card-foreground shadow-sm sm:p-6" aria-label="Live transcript demo">
    <header className="flex items-center justify-between border-b pb-4"><div><p className="text-sm font-semibold">Live transcript</p><p className="mt-1 text-xs text-muted-foreground">Product planning · 2 participants</p></div><span className="flex items-center gap-1.5 text-xs text-muted-foreground"><span className="size-1.5 animate-pulse rounded-full bg-emerald-500 motion-reduce:animate-none" />LIVE</span></header>
    <div className="space-y-5 py-5" aria-live="polite"><div className="flex gap-3"><time className="w-10 shrink-0 pt-0.5 font-mono text-[11px] tabular-nums text-muted-foreground">00:14</time><div><p className="text-[11px] font-medium text-muted-foreground">MAYA</p><p className="mt-1 text-sm leading-6">We can ship the updated flow on Thursday.</p></div></div>
      <div className="flex gap-3"><time className="w-10 shrink-0 pt-0.5 font-mono text-[11px] tabular-nums text-muted-foreground">00:18</time><div className="min-w-0"><p className="text-[11px] font-medium text-muted-foreground">ASSISTANT</p><p className="mt-1 text-sm leading-6">That works. I’ll make sure the release notes include the onboarding changes{interrupted ? <><span className="text-muted-foreground">— and I can also prepare a short customer update for the launch.</span><span className="ml-2 inline-flex rounded-full border px-2 py-0.5 align-middle text-[10px] font-medium text-muted-foreground">Interrupted</span></> : <span className="ml-0.5 inline-block h-4 w-px animate-pulse bg-foreground align-middle motion-reduce:animate-none" />}</p></div></div>
      {interrupted && <div className="animate-in slide-in-from-bottom-1 fade-in duration-300 motion-reduce:animate-none flex gap-3"><time className="w-10 shrink-0 pt-0.5 font-mono text-[11px] tabular-nums text-muted-foreground">00:21</time><div><p className="text-[11px] font-medium text-sky-600 dark:text-sky-400">YOU</p><p className="mt-1 text-sm leading-6">Wait, can we move it to Friday?</p></div></div>}
    </div><footer className="flex items-center justify-between border-t pt-4"><span className="flex items-center gap-2 text-xs text-muted-foreground"><AudioLines className="size-4" /> Voice activity detected</span><button type="button" onClick={replay} className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium hover:bg-well"><RotateCcw className="size-3.5" /> Replay</button></footer>
  </section>;
}
```
