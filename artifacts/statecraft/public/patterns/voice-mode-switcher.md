# Voice Mode Switcher Bar

> Compact Text, Voice Memo and Live Call selector with a simulated recording timer, waveform, mute and end controls.

- **Slug:** `voice-mode-switcher`
- **Category:** Voice & Realtime (`voice-realtime`)
- **Docs:** https://statecraft.dev/patterns/voice-mode-switcher
- **Markdown:** https://statecraft.dev/patterns/voice-mode-switcher.md
- **Registry JSON:** https://statecraft.dev/r/voice-mode-switcher.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/voice-mode-switcher.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** lucide-react

## What is Voice Mode Switcher Bar?

Voice Mode Switcher Bar is a free Statecraft pattern in Voice & Realtime. Compact Text, Voice Memo and Live Call selector with a simulated recording timer, waveform, mute and end controls.

## When to use it

Use Voice Mode Switcher Bar when a voice or realtime agent needs a clear turn, transcript, or call summary.

## How to install it with shadcn/CLI

Install Voice Mode Switcher Bar with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/voice-mode-switcher.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/voice-mode-switcher.md or call https://statecraft.dev/api/patterns/voice-mode-switcher.

## States

- `idle`
- `running`
- `done`

## Props

- `state`: `"idle" | "running" | "done" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/voice-mode-switcher`.
3. Pass `state` from your agent run (`idle` | `running` | `done`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useEffect, useState } from "react";
import { ArrowUp, AudioLines, Check, Mic, MicOff, Pause, Phone, PhoneOff, Play, Type } from "lucide-react";

const modes = [{ name: "Text", Icon: Type }, { name: "Voice memo", Icon: Mic }, { name: "Live call", Icon: AudioLines }] as const;
const clock = (n: number) => `${Math.floor(n / 60)}:${String(Math.floor(n % 60)).padStart(2, "0")}`;
const press = "grid size-10 shrink-0 place-items-center rounded-full transition duration-200 hover:scale-105 active:scale-90 disabled:opacity-40 motion-reduce:transform-none";

export default function VoiceModeSwitcher({ state }: { state?: "idle" | "running" | "done" }) {
  const [mode, setMode] = useState(1);
  const [ticks, setTicks] = useState(0); // fifths of a second
  const [on, setOn] = useState(state !== "idle" && state !== "done");
  const [muted, setMuted] = useState(false);
  const [text, setText] = useState("");
  const [sent, setSent] = useState("");

  const select = (i: number) => { setMode(i); setTicks(0); setOn(i > 0); setMuted(false); };
  useEffect(() => {
    setMode(1); setOn(state !== "idle" && state !== "done"); setTicks(0);
    setSent(state === "done" ? "Voice memo added, 0:12" : "");
  }, [state]);
  useEffect(() => {
    if (!on) return;
    const id = window.setInterval(() => setTicks((n) => n + 1), 200);
    return () => window.clearInterval(id);
  }, [on]);
  const finish = (note: string) => { setSent(note); setOn(false); setTicks(0); };
  const time = clock(ticks / 5);

  return <section className="w-full max-w-none rounded-3xl border bg-card p-4 text-card-foreground shadow-sm [corner-shape:squircle] sm:p-5 h-[440px]" aria-label="Voice mode selector">
    <div className="relative grid grid-cols-3 rounded-2xl bg-well p-1" role="group" aria-label="Response mode">
      <span aria-hidden className="absolute inset-y-1 left-1 w-[calc((100%-.5rem)/3)] rounded-xl bg-card shadow-sm transition-transform duration-500 ease-[cubic-bezier(.34,1.4,.64,1)] motion-reduce:transition-none" style={{ transform: `translateX(${mode * 100}%)` }} />
      {modes.map(({ name, Icon }, i) => <button key={name} type="button" onClick={() => select(i)} aria-pressed={mode === i} className="relative flex items-center justify-center gap-1.5 py-2.5 text-xs font-medium text-muted-foreground transition active:scale-95 aria-pressed:text-foreground"><Icon className="size-3.5" />{name}</button>)}
    </div>
    <div key={mode} className="mt-3 flex h-20 items-center gap-3 rounded-2xl border bg-background px-3 animate-in fade-in zoom-in-95 duration-300 motion-reduce:animate-none">
      {mode === 0 ? <form className="flex w-full items-center gap-3" onSubmit={(e) => { e.preventDefault(); if (text.trim()) { finish("Message sent"); setText(""); } }}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Write a message" aria-label="Message" className="min-w-0 flex-1 bg-transparent px-1 text-sm outline-none placeholder:text-muted-foreground" />
        <button disabled={!text.trim()} aria-label="Send message" className={`${press} bg-foreground text-background`}><ArrowUp className="size-4" /></button>
      </form> : mode === 1 ? <>
        <button type="button" onClick={() => setOn(!on)} aria-label={on ? "Pause recording" : "Start recording"} className={`${press} bg-primary text-primary-foreground`}>{on ? <Pause className="size-4" /> : <Play className="size-4" />}</button>
        <div className="flex h-9 min-w-0 flex-1 items-center justify-end gap-[3px] overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_30%)]" aria-hidden>
          {Array.from({ length: 36 }, (_, i) => { const n = ticks - 35 + i; return <span key={n} className={`w-[3px] shrink-0 rounded-full transition-all duration-200 ${n > 0 ? "bg-primary" : "bg-border"}`} style={{ height: n > 0 ? 6 + Math.abs(Math.sin(n * 1.7) * Math.cos(n * 0.6)) * 28 : 4 }} />; })}
        </div>
        <span className="font-mono text-xs tabular-nums text-muted-foreground">{time}</span>
        <button type="button" disabled={!ticks} onClick={() => finish(`Voice memo added, ${time}`)} aria-label="Finish voice memo" className={`${press} border`}><Check className="size-4" /></button>
      </> : <>
        <span className="relative grid size-10 shrink-0 place-items-center">{on && <span aria-hidden className="absolute inset-0 rounded-full bg-emerald-500/40 blur-md animate-pulse motion-reduce:animate-none" />}<AudioLines className={`relative size-5 ${on ? "text-emerald-600 dark:text-emerald-400" : "text-muted-foreground"}`} /></span>
        <div className="min-w-0 flex-1"><p className="text-sm font-medium">{!on ? "Call ended" : muted ? "You’re muted" : "Alex is on the line"}</p><p className="font-mono text-xs tabular-nums text-muted-foreground">{time}</p></div>
        <button type="button" disabled={!on} onClick={() => setMuted(!muted)} aria-label={muted ? "Unmute microphone" : "Mute microphone"} aria-pressed={muted} className={`${press} border aria-pressed:bg-foreground aria-pressed:text-background`}>{muted ? <MicOff className="size-4" /> : <Mic className="size-4" />}</button>
        <button type="button" onClick={() => { if (!on) setTicks(0); setOn(!on); setMuted(false); }} aria-label={on ? "End call" : "Call again"} className={`${press} text-white ${on ? "bg-rose-600" : "bg-emerald-600"}`}>{on ? <PhoneOff className="size-4" /> : <Phone className="size-4" />}</button>
      </>}
    </div>
    <p aria-live="polite" className="mt-3 h-4 text-center text-xs text-muted-foreground">{sent && <span key={sent} className="inline-flex items-center gap-1 animate-in fade-in slide-in-from-bottom-2 motion-reduce:animate-none"><Check className="size-3 text-emerald-600" />{sent}</span>}</p>
  </section>;
}
```
