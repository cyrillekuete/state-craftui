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

- `state`: `"idle" | "running" | "done" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/call-summary-action-card`.
3. Pass `state` from your agent run (`idle` | `running` | `done`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useEffect, useState } from "react";
import { Check, ListPlus, LoaderCircle, Pause, Play, Send } from "lucide-react";

const LENGTH = 138;
const BARS = 44;
const time = (n: number) => `${Math.floor(n / 60)}:${String(Math.floor(n % 60)).padStart(2, "0")}`;
const decisions = [
  { at: 24, text: "Launch the refreshed onboarding flow on Friday." },
  { at: 67, text: "Keep the first-run checklist to three steps." },
  { at: 109, text: "Review activation metrics after the first week." },
];
const actions = [
  { idle: "Create task", done: "Task created", Icon: ListPlus },
  { idle: "Send recap", done: "Recap sent", Icon: Send },
];
type Status = "idle" | "busy" | "done";

export default function CallSummaryActionCard({ state }: { state?: "idle" | "running" | "done" }) {
  const [position, setPosition] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [status, setStatus] = useState<Status[]>(["idle", "idle"]);
  useEffect(() => {
    setPlaying(state === "running");
    setPosition(state === "done" ? LENGTH : 0);
    setStatus(state === "done" ? ["done", "done"] : ["idle", "idle"]);
  }, [state]);
  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setPosition((p) => Math.min(LENGTH, p + 0.5)), 100); // 5x demo speed
    return () => window.clearInterval(id);
  }, [playing]);
  useEffect(() => { if (position >= LENGTH) setPlaying(false); }, [position]);
  useEffect(() => {
    if (!status.includes("busy")) return;
    const id = window.setTimeout(() => setStatus((s) => s.map((v) => (v === "busy" ? "done" : v))), 900);
    return () => window.clearTimeout(id);
  }, [status]);
  const active = decisions.reduce((found, d, i) => (position >= d.at ? i : found), -1);

  return <section className="w-full max-w-none rounded-3xl border bg-card p-5 text-card-foreground shadow-sm [corner-shape:squircle] sm:p-6 h-[440px]" aria-label="Call summary">
    <header><p className="text-sm font-semibold">Product sync</p><p className="mt-1 text-xs text-muted-foreground">Today at 10:32, 2 participants</p></header>
    <div className="mt-4 flex items-center gap-3 rounded-2xl bg-well p-3">
      <button type="button" onClick={() => { if (position >= LENGTH) setPosition(0); setPlaying(!playing); }} aria-label={playing ? "Pause recording" : "Play recording"} className="grid size-11 shrink-0 place-items-center rounded-full bg-foreground text-background transition hover:scale-105 active:scale-90 motion-reduce:transform-none"><span key={String(playing)} className="animate-in zoom-in-50 duration-200 motion-reduce:animate-none">{playing ? <Pause className="size-4" /> : <Play className="size-4" />}</span></button>
      <label className="relative flex h-10 min-w-0 flex-1 cursor-pointer items-center justify-between rounded-lg focus-within:ring-2 focus-within:ring-ring">
        {Array.from({ length: BARS }, (_, i) => <span key={i} aria-hidden className={`w-0.5 rounded-full transition-all duration-200 ${(i / BARS) * LENGTH < position ? "bg-foreground" : "bg-foreground/20"}`} style={{ height: 6 + Math.abs(Math.sin(i * 1.3) * Math.cos(i * 0.37)) * 26 }} />)}
        <input type="range" min={0} max={LENGTH} step={1} value={position} onChange={(e) => setPosition(Number(e.target.value))} aria-label="Call audio position" aria-valuetext={time(position)} className="absolute inset-0 w-full cursor-pointer opacity-0" />
      </label>
      <span className="w-16 text-right font-mono text-[11px] tabular-nums text-muted-foreground">{time(position)} / 2:18</span>
    </div>
    <h3 className="mt-5 text-sm font-semibold">Key decisions</h3>
    <ul className="mt-2 space-y-1">{decisions.map((d, i) => <li key={d.at}><button type="button" onClick={() => { setPosition(d.at); setPlaying(true); }} className={`flex w-full items-start gap-3 rounded-xl px-2 py-2 text-left text-sm leading-5 transition-all duration-300 hover:bg-well active:scale-[.98] ${i === active ? "bg-well" : ""}`}><span className={`mt-px rounded-md px-1.5 font-mono text-[11px] tabular-nums transition-colors duration-300 ${i === active ? "bg-foreground text-background" : "text-muted-foreground"}`}>{time(d.at)}</span>{d.text}</button></li>)}</ul>
    <div className="mt-4 grid grid-cols-2 gap-2 border-t pt-4">{actions.map(({ idle, done, Icon }, i) => {
      const s = status[i];
      return <button key={idle} type="button" disabled={s !== "idle"} onClick={() => setStatus((all) => all.map((v, j) => (j === i ? "busy" : v)))} className={`inline-flex items-center justify-center gap-2 rounded-xl border py-2.5 text-xs font-medium transition-all duration-300 active:scale-95 ${s === "done" ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 shadow-[0_0_16px_rgb(16_185_129/.2)] dark:text-emerald-400" : "hover:bg-well"}`}>
        <span key={s} className="animate-in zoom-in-50 fade-in duration-300 motion-reduce:animate-none">{s === "busy" ? <LoaderCircle className="size-3.5 animate-spin" /> : s === "done" ? <Check className="size-3.5" /> : <Icon className="size-3.5" />}</span><span aria-live="polite">{s === "done" ? done : idle}</span>
      </button>;
    })}</div>
  </section>;
}
```
