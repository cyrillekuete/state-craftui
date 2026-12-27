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

- `state`: `"idle" | "running" | "done" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/voice-waveform-orb`.
3. Pass `state` from your agent run (`idle` | `running` | `done`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Headphones, RotateCcw, Sparkles, Volume2 } from "lucide-react";

const turns = [
  { name: "Listening", hint: "Go ahead, I’m listening", rgb: "14 165 233", Icon: Headphones },
  { name: "Thinking", hint: "Working out a reply", rgb: "139 92 246", Icon: Sparkles },
  { name: "Speaking", hint: "Reading the reply aloud", rgb: "16 185 129", Icon: Volume2 },
] as const;
const BARS = 25;
const spring = "cubic-bezier(.34,1.4,.64,1)";

export default function VoiceWaveformOrb({ state }: { state?: "idle" | "running" | "done" }) {
  const [turn, setTurn] = useState(0);
  const [auto, setAuto] = useState(true);
  const bars = useRef<(HTMLSpanElement | null)[]>([]);
  const glow = useRef<HTMLSpanElement>(null);
  const done = state === "done" && auto;
  const quiet = done || (state === "idle" && auto);

  useEffect(() => { setAuto(true); setTurn(0); }, [state]);
  useEffect(() => {
    if (!auto || quiet) return;
    const id = window.setTimeout(() => setTurn((t) => (t + 1) % 3), [3200, 1800, 3600][turn]);
    return () => window.clearTimeout(id);
  }, [auto, quiet, turn]);

  // One frame loop; each bar eases toward its target so turn changes morph instead of jumping.
  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const level = Array<number>(BARS).fill(0.1);
    let frame = 0;
    const draw = (ms: number) => {
      const t = still ? 0 : ms / 1000;
      let sum = 0;
      for (let i = 0; i < BARS; i++) {
        const centre = Math.sin((Math.PI * (i + 0.5)) / BARS);
        const target = quiet ? 0.1
          : turn === 0 ? 0.12 + centre * 0.5 * Math.abs(Math.sin(t * 3.1 + i * 0.7) * Math.sin(t * 1.3 + i * 0.23))
          : turn === 1 ? 0.12 + 0.45 * Math.max(0, Math.cos(t * 4 - i * 0.34)) ** 6
          : 0.15 + centre * 0.85 * Math.abs(Math.sin(t * 6 + i * 0.55) * Math.cos(t * 2.2 - i * 0.31));
        level[i] += (target - level[i]) * (still ? 1 : 0.16);
        sum += level[i];
        const bar = bars.current[i];
        if (bar) bar.style.transform = `scaleY(${level[i]})`;
      }
      if (glow.current) glow.current.style.opacity = String(0.18 + (sum / BARS) * 0.7);
      if (!still) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [turn, quiet]);

  const current = turns[turn];
  const color = `rgb(${current.rgb})`;
  const pick = (i: number) => { setAuto(false); setTurn(i); };
  return (
    <section className="w-full max-w-none rounded-3xl border bg-card p-5 text-card-foreground shadow-sm [corner-shape:squircle] sm:p-6 h-[440px]" aria-label="Voice turn state demo">
      <div className="flex flex-col items-center pb-6 pt-4">
        <div className="relative grid size-32 place-items-center">
          <span ref={glow} aria-hidden className="absolute -inset-3 rounded-full blur-2xl transition-colors duration-700" style={{ backgroundColor: color }} />
          <span className="relative grid size-24 place-items-center rounded-[2rem] text-white shadow-[inset_0_1px_0_rgb(255_255_255/.35)] transition-colors duration-700 [corner-shape:squircle]" style={{ backgroundColor: color }}>
            {turns.map(({ name, Icon }, i) => {
              const on = !done && i === turn;
              return <Icon key={name} aria-hidden className="col-start-1 row-start-1 size-8 transition-all duration-500 motion-reduce:transition-none" style={{ opacity: on ? 1 : 0, transform: on ? "none" : "scale(.5) rotate(-30deg)", transitionTimingFunction: spring }} />;
            })}
          {done && <Check aria-hidden className="col-start-1 row-start-1 size-9 animate-in zoom-in-50 duration-300 motion-reduce:animate-none" />}
          </span>
        </div>
        <div className="mt-6 flex h-12 items-center gap-1" aria-hidden>
          {Array.from({ length: BARS }, (_, i) => <span key={i} ref={(el) => { bars.current[i] = el; }} className="h-full w-1 rounded-full transition-colors duration-700" style={{ backgroundColor: color, transform: "scaleY(.1)" }} />)}
        </div>
        <p aria-live="polite" key={done ? "done" : turn} className="mt-4 text-sm font-medium animate-in fade-in slide-in-from-bottom-1 duration-300 motion-reduce:animate-none">{done ? "Turn complete" : current.hint}</p>
      </div>
      <div className="flex items-center gap-2">
        <div className="relative grid flex-1 grid-cols-3 rounded-2xl bg-well p-1" role="group" aria-label="Choose voice state">
          <span aria-hidden className="absolute inset-y-1 left-1 w-[calc((100%-.5rem)/3)] rounded-xl bg-card shadow-sm transition-transform duration-500 motion-reduce:transition-none" style={{ transform: `translateX(${turn * 100}%)`, transitionTimingFunction: spring }} />
          {turns.map(({ name }, i) => <button key={name} type="button" onClick={() => pick(i)} aria-pressed={i === turn} className="relative rounded-xl py-2 text-xs font-medium text-muted-foreground transition active:scale-95 aria-pressed:text-foreground">{name}</button>)}
        </div>
        <button type="button" onClick={() => { setAuto(true); setTurn(0); }} aria-label="Replay the voice turn" className="group grid size-10 place-items-center rounded-2xl border transition hover:bg-well active:scale-90"><RotateCcw className="size-4 transition-transform duration-500 group-active:-rotate-180" /></button>
      </div>
    </section>
  );
}
```
