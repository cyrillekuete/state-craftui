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

- `none`: `—` (optional) — This pattern owns its own interactive state. No props are required.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/voice-mode-switcher`.
3. Render the component and lift any selection it owns into your app state.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useEffect, useState } from "react";
import { Check, Mic, MicOff, PhoneOff, Type, AudioLines } from "lucide-react";

type Mode = "Text" | "Voice Memo" | "Live Call";
const bars = [8, 14, 10, 20, 13, 17, 9, 22, 12, 16, 8, 19, 11, 15, 9, 20, 13, 7, 16, 10, 18, 11, 15, 8];
const clock = (n: number) => `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(n % 60).padStart(2, "0")}`;

export default function VoiceModeSwitcher() {
  const [mode, setMode] = useState<Mode>("Voice Memo");
  const [seconds, setSeconds] = useState(0);
  const [muted, setMuted] = useState(false);
  const [ended, setEnded] = useState(false);
  useEffect(() => {
    if (mode !== "Voice Memo" || ended) return;
    const id = window.setInterval(() => setSeconds((n) => n + 1), 1000);
    return () => window.clearInterval(id);
  }, [mode, ended]);
  const select = (item: Mode) => { setMode(item); setEnded(false); };
  return <section className="w-full max-w-[470px] rounded-2xl border bg-card p-4 text-card-foreground shadow-sm sm:p-5" aria-label="Voice mode selector">
    <div className="flex items-center justify-between gap-3"><div><p className="text-sm font-semibold">Message composer</p><p className="mt-1 text-xs text-muted-foreground">Choose how you want to respond</p></div><span className="rounded-full border px-2.5 py-1 text-[11px] text-muted-foreground">Ready</span></div>
    <div className="mt-5 grid grid-cols-3 rounded-xl border bg-well p-1" role="group" aria-label="Response mode">{(["Text", "Voice Memo", "Live Call"] as const).map((item) => <button key={item} type="button" onClick={() => select(item)} aria-pressed={mode === item} className="flex items-center justify-center gap-1.5 rounded-lg px-2 py-2.5 text-xs font-medium text-muted-foreground transition-colors aria-pressed:bg-card aria-pressed:text-foreground aria-pressed:shadow-sm"><span className="hidden sm:inline">{item === "Text" ? <Type className="size-3.5" /> : item === "Voice Memo" ? <Mic className="size-3.5" /> : <AudioLines className="size-3.5" />}</span>{item}</button>)}</div>
    <div className="mt-4 min-h-[92px] rounded-xl border bg-background p-4">
      {mode === "Text" ? <div className="flex items-center gap-3 text-sm text-muted-foreground"><span className="grid size-8 place-items-center rounded-lg border"><Type className="size-4" /></span>Write a message… <span className="ml-auto rounded-md border px-2 py-1 text-[10px]">↵</span></div> : mode === "Voice Memo" ? <div className="flex h-full items-center gap-3"><button type="button" onClick={() => setEnded((v) => !v)} aria-label={ended ? "Resume recording" : "Pause recording"} className="grid size-9 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"><span className={`size-2.5 rounded-sm bg-current ${ended ? "" : "animate-pulse motion-reduce:animate-none"}`} /></button><div className="min-w-0 flex-1"><div className="flex items-center justify-between"><span className="text-xs font-medium">{ended ? "Recording paused" : "Recording"}</span><span className="font-mono text-xs tabular-nums text-muted-foreground">{clock(seconds)}</span></div><div className="mt-3 flex h-6 items-center justify-between gap-[3px]" role="img" aria-label="Voice memo waveform">{bars.map((h, i) => <span key={i} className={`w-1 rounded-full ${i < (seconds % bars.length) ? "bg-primary" : "bg-border"}`} style={{ height: `${h}px` }} />)}</div></div><button type="button" onClick={() => { setEnded(true); setMode("Text"); }} aria-label="Finish voice memo" className="rounded-lg border p-2 hover:bg-well"><Check className="size-4" /></button></div> : <div className="flex items-center justify-between gap-3"><div className="flex items-center gap-3"><span className={`grid size-9 place-items-center rounded-full ${ended ? "bg-well text-muted-foreground" : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"}`}><AudioLines className="size-4" /></span><div><p className="text-xs font-medium">{ended ? "Call ended" : "Live call connected"}</p><p className="mt-1 font-mono text-[11px] tabular-nums text-muted-foreground">{ended ? "00:42" : "00:42 · Alex"}</p></div></div><div className="flex gap-2"><button type="button" onClick={() => setMuted((v) => !v)} aria-label={muted ? "Unmute microphone" : "Mute microphone"} aria-pressed={muted} className="grid size-9 place-items-center rounded-full border hover:bg-well">{muted ? <MicOff className="size-4" /> : <Mic className="size-4" />}</button><button type="button" onClick={() => setEnded(true)} aria-label="End call" className="grid size-9 place-items-center rounded-full bg-rose-600 text-white hover:bg-rose-700"><PhoneOff className="size-4" /></button></div></div>}
    </div><p className="mt-3 text-center text-[11px] text-muted-foreground">{mode === "Voice Memo" ? "Recording is simulated locally" : mode === "Live Call" ? "Call controls are a local preview" : "Your message stays in this composer"}</p>
  </section>;
}
```
