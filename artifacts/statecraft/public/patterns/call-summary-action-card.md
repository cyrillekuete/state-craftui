# Call Summary & Action-Item Card

> Live call capture with a simulated waveform, progressive transcript, timestamped decisions, and one-click task and recap actions.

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

Call Summary & Action-Item Card is a free Statecraft pattern in Voice & Realtime. Live call capture with a simulated waveform, progressive transcript, timestamped decisions, and one-click task and recap actions.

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
import { AudioLines, Check, ListPlus, LoaderCircle, Pause, Play, Send } from "lucide-react";

const LENGTH = 60;
const BARS = 36;
const time = (n: number) => `${Math.floor(n / 60)}:${String(Math.floor(n % 60)).padStart(2, "0")}`;
const decisions = [
  { at: 14, text: "Schedule the design review for Thursday morning." },
  { at: 32, text: "Confirm the voice feedback states." },
  { at: 48, text: "Finalize the release checklist before Friday." },
];
const transcript = "Schedule a design review for Thursday morning to walk through the updated onboarding flow, confirm the voice feedback states, and finalize the release checklist before Friday.".split(" ");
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
  const complete = position >= LENGTH;
  const transcriptLength = Math.ceil((position / LENGTH) * transcript.length);
  const transcriptStatus = playing ? "Listening" : complete ? "Captured" : position > 0 ? "Paused" : "Ready";

  return <section className="flex min-h-[440px] w-full max-w-none flex-col rounded-3xl border bg-card p-4 text-card-foreground shadow-sm [corner-shape:squircle] sm:p-5" aria-label="Call summary">
    <header><p className="text-sm font-semibold">Product sync</p><p className="mt-1 text-xs text-muted-foreground">Today at 10:32, 2 participants</p></header>
    <div className="mt-3 rounded-2xl border bg-well p-3">
      <div className="flex items-center gap-3">
        <button type="button" onClick={() => { if (complete) setPosition(0); setPlaying(!playing); }} aria-label={playing ? "Pause recording" : "Play recording"} className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition hover:scale-105 active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-reduce:transform-none motion-reduce:transition-none"><span key={String(playing)} className="animate-in zoom-in-50 duration-200 motion-reduce:animate-none">{playing ? <Pause className="size-4" /> : <Play className="size-4" />}</span></button>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2 text-[11px]">
            <span className="flex items-center gap-1.5 font-medium"><span className={`size-1.5 rounded-full ${playing ? "animate-pulse bg-primary motion-reduce:animate-none" : complete ? "bg-emerald-500" : "bg-muted-foreground"}`} />{playing ? "Listening" : complete ? "Recording saved" : "Call recording"}</span>
            <span className="shrink-0 font-mono tabular-nums text-muted-foreground">{time(position)} / 1:00</span>
          </div>
          <label className="relative mt-2 flex h-8 min-w-0 cursor-pointer items-center justify-between gap-[3px] rounded-md focus-within:ring-2 focus-within:ring-ring">
            {Array.from({ length: BARS }, (_, i) => <span key={i} aria-hidden className={`w-0.5 rounded-full transition-colors duration-200 ${(i / BARS) * LENGTH < position ? "bg-primary" : "bg-foreground/20"} ${playing ? "animate-pulse motion-reduce:animate-none" : ""}`} style={{ height: 5 + Math.abs(Math.sin(i * 1.3) * Math.cos(i * 0.37)) * 22, animationDelay: `${(i % 8) * 70}ms` }} />)}
            <input type="range" min={0} max={LENGTH} step={1} value={position} onChange={(e) => setPosition(Number(e.target.value))} aria-label="Call audio position" aria-valuetext={time(position)} className="absolute inset-0 w-full cursor-pointer opacity-0" />
          </label>
        </div>
        <button type="button" onClick={() => { setPlaying(false); setPosition(LENGTH); }} aria-label={complete ? "Recording complete" : "Finish recording"} disabled={complete} className={`grid size-9 shrink-0 place-items-center rounded-full transition active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-default disabled:hover:scale-100 motion-reduce:transform-none motion-reduce:transition-none ${complete ? "bg-emerald-500 text-white" : "bg-primary text-primary-foreground hover:scale-105"}`}><Check className="size-4" /></button>
      </div>
    </div>
    <div className="mt-3 rounded-2xl border bg-background p-3">
      <div className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-2 text-xs font-semibold"><span className="grid size-7 place-items-center rounded-lg bg-primary/10 text-primary"><AudioLines className="size-3.5" /></span>Transcript</span>
        <span aria-live="polite" className="flex items-center gap-1.5 text-[11px] text-muted-foreground"><span className={`size-1.5 rounded-full ${playing ? "bg-primary" : complete ? "bg-emerald-500" : "bg-border"}`} />{transcriptStatus}</span>
      </div>
      <p className="mt-2 min-h-[2.5rem] text-sm leading-5">
        {transcriptLength > 0
          ? transcript.slice(0, transcriptLength).map((word, i) => <span key={i} className="animate-in fade-in duration-300 motion-reduce:animate-none">{word}{i < transcriptLength - 1 ? " " : ""}</span>)
          : <span className="text-muted-foreground">Play the call to follow the conversation.</span>}
        {playing && <span aria-hidden className="ml-1 inline-block h-4 w-px animate-pulse bg-primary align-middle motion-reduce:animate-none" />}
      </p>
    </div>
    <h3 className="mt-3 text-sm font-semibold">Key decisions</h3>
    <ul className="mt-1 space-y-0.5">{decisions.map((d, i) => <li key={d.at}><button type="button" onClick={() => { setPosition(d.at); setPlaying(true); }} className={`flex w-full items-start gap-2.5 rounded-xl px-2 py-1.5 text-left text-xs leading-4 transition-colors hover:bg-well focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[.99] motion-reduce:transition-none ${i === active ? "bg-well" : ""}`}><span className={`shrink-0 rounded-md px-1.5 py-0.5 font-mono text-[10px] tabular-nums transition-colors ${i === active ? "bg-foreground text-background" : "text-muted-foreground"}`}>{time(d.at)}</span>{d.text}</button></li>)}</ul>
    <div className="mt-auto grid grid-cols-2 gap-2 border-t pt-3">{actions.map(({ idle, done, Icon }, i) => {
      const s = status[i];
      return <button key={idle} type="button" disabled={s !== "idle"} onClick={() => setStatus((all) => all.map((v, j) => (j === i ? "busy" : v)))} className={`inline-flex items-center justify-center gap-2 rounded-xl border py-2 text-xs font-medium transition-all duration-300 hover:bg-well active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-default disabled:opacity-70 motion-reduce:transform-none motion-reduce:transition-none ${s === "done" ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400" : ""}`}>
        <span key={s} className="animate-in zoom-in-50 fade-in duration-300 motion-reduce:animate-none">{s === "busy" ? <LoaderCircle className="size-3.5 animate-spin motion-reduce:animate-none" /> : s === "done" ? <Check className="size-3.5 text-emerald-600 dark:text-emerald-400" /> : <Icon className="size-3.5" />}</span><span aria-live="polite">{s === "done" ? done : idle}</span>
      </button>;
    })}</div>
  </section>;
}
```
