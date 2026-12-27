# Voice Waveform & Turn-State Orb

> Tactile voice orb and bar visualizer that morph between Listening, Thinking and Speaking, with state switching and replay.

- **Slug:** `voice-waveform-orb`
- **Category:** Voice & Realtime (`voice-realtime`)
- **Docs:** https://statecraft.dev/patterns/voice-waveform-orb
- **Markdown:** https://statecraft.dev/patterns/voice-waveform-orb.md
- **Registry JSON:** https://statecraft.dev/r/voice-waveform-orb.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/voice-waveform-orb.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** lucide-react

## What is Voice Waveform & Turn-State Orb?

Voice Waveform & Turn-State Orb is a free Statecraft pattern in Voice & Realtime. Tactile voice orb and bar visualizer that morph between Listening, Thinking and Speaking, with state switching and replay.

## When to use it

Use Voice Waveform & Turn-State Orb when a voice or realtime agent needs a clear turn, transcript, or call summary.

## How to install it with shadcn/CLI

Install Voice Waveform & Turn-State Orb with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/voice-waveform-orb.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/voice-waveform-orb.md or call https://statecraft.dev/api/patterns/voice-waveform-orb.

## States

- `idle`
- `running`
- `done`

## Props

- `none`: `—` (optional) — This pattern owns its own interactive state. No props are required.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/voice-waveform-orb`.
3. Render the component and lift any selection it owns into your app state.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useState } from "react";
import { Headphones, Play, RotateCcw } from "lucide-react";

const states = ["Listening", "Thinking", "Speaking"] as const;
const bars = [10, 18, 13, 24, 16, 30, 20, 26, 12, 22, 15, 28, 17, 10, 21, 14, 25, 12];

export default function VoiceWaveformOrb() {
  const [state, setState] = useState<(typeof states)[number]>("Listening");
  const [replay, setReplay] = useState(0);
  const index = states.indexOf(state);
  const colors = ["bg-sky-500", "bg-violet-500", "bg-emerald-500"];
  return (
    <section className="w-full max-w-[430px] rounded-2xl border bg-card p-5 text-card-foreground shadow-sm sm:p-6" aria-label="Voice turn state demo">
      <header className="flex items-center justify-between"><div><p className="text-sm font-semibold">Voice session</p><p className="mt-1 text-xs text-muted-foreground">Turn state visualization</p></div><span className="flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs text-muted-foreground"><span className={`size-1.5 rounded-full ${colors[index]}`} />{state}</span></header>
      <div className="flex flex-col items-center py-8">
        <div key={`${state}-${replay}`} className={`relative grid size-32 place-items-center rounded-full border bg-background transition-all duration-500 motion-reduce:transition-none ${index === 0 ? "border-sky-500/30 shadow-[0_0_0_12px_color-mix(in_oklab,var(--color-sky-500)_8%,transparent)]" : index === 1 ? "border-violet-500/40 shadow-[0_0_0_12px_color-mix(in_oklab,var(--color-violet-500)_8%,transparent)]" : "border-emerald-500/40 shadow-[0_0_0_12px_color-mix(in_oklab,var(--color-emerald-500)_8%,transparent)]"}`}>
          <span className={`absolute inset-3 rounded-full opacity-20 blur-xl transition-colors duration-500 ${colors[index]}`} /><span className={`relative grid size-[4.25rem] place-items-center rounded-full text-white transition-all duration-500 motion-reduce:transition-none ${colors[index]} ${index === 0 ? "animate-pulse motion-reduce:animate-none" : ""}`}>{index === 0 ? <Headphones className="size-7" /> : <span className="text-xl font-semibold">{index === 1 ? "···" : "〰"}</span>}</span>
        </div>
        <div className="mt-7 flex h-9 items-center gap-1.5" aria-label={`${state} waveform`} role="img">{bars.map((height, i) => <span key={i} className={`w-1 rounded-full transition-all duration-500 motion-reduce:transition-none ${colors[index]} ${index === 2 && i % 2 === 0 ? "animate-pulse motion-reduce:animate-none" : ""}`} style={{ height: `${height * (index === 1 ? 0.55 : 1)}px`, opacity: index === 1 ? 0.5 : 0.8, transitionDelay: `${i * 18}ms` }} />)}</div>
        <p className="mt-3 text-xs text-muted-foreground">{index === 0 ? "Listening for your voice" : index === 1 ? "Preparing a response" : "Speaking response aloud"}</p>
      </div>
      <div className="flex items-center justify-between gap-3 border-t pt-4"><div className="inline-flex rounded-xl border bg-well p-1" role="group" aria-label="Choose voice state">{states.map((item) => <button key={item} type="button" onClick={() => setState(item)} aria-pressed={item === state} className="rounded-lg px-2.5 py-1.5 text-xs text-muted-foreground transition-colors aria-pressed:bg-card aria-pressed:text-foreground aria-pressed:shadow-sm">{item}</button>)}</div><button type="button" onClick={() => { setState("Listening"); setReplay((n) => n + 1); }} className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors hover:bg-well"><RotateCcw className="size-3.5" /> Replay</button></div>
      <span className="sr-only" aria-live="polite">{state} state selected</span><Play className="sr-only" />
    </section>
  );
}
```
