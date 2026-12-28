# Rewindable Computer-Use Session

> Agent session with a previewed next click, a scrubbable action timeline, take-over controls and hold-to-approve before money moves.

- **Slug:** `computer-use-rewind`
- **Category:** Tool Calls & Citations (`tool-calls-citations`)
- **Docs:** https://statecraft.dev/patterns/computer-use-rewind
- **Markdown:** https://statecraft.dev/patterns/computer-use-rewind.md
- **Registry JSON:** https://statecraft.dev/r/computer-use-rewind.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/computer-use-rewind.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** motion

## What is Rewindable Computer-Use Session?

Rewindable Computer-Use Session is a free Statecraft pattern in Tool Calls & Citations. Agent session with a previewed next click, a scrubbable action timeline, take-over controls and hold-to-approve before money moves.

## When to use it

Use Rewindable Computer-Use Session when an agent calls tools or cites sources and people need to inspect that work.

## How to install it with shadcn/CLI

Install Rewindable Computer-Use Session with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/computer-use-rewind.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/computer-use-rewind.md or call https://statecraft.dev/api/patterns/computer-use-rewind.

## States

- `idle`
- `running`
- `done`

## Props

- `state`: `"idle" | "running" | "done" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/computer-use-rewind`.
3. Pass `state` from your agent run (`idle` | `running` | `done`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

type State = "idle" | "running" | "done" | "error";

const STEPS = [
  { short: "Rebook", intent: "Next: open rebooking for the cancelled flight", did: "Found the cancelled 9:05 AM flight" },
  { short: "Flight", intent: "Next: pick the 2:20 PM nonstop", did: "Opened rebooking options" },
  { short: "Seat", intent: "Next: keep your aisle seat, 14C", did: "Picked the 2:20 PM nonstop" },
  { short: "Pay", intent: "Needs you: this spends $86", did: "Selected seat 14C" },
  { short: "Done", intent: "Rebooked. Confirmation sent to your inbox", did: "Paid the fare difference" },
];
const GATE = 3;
const LAST = STEPS.length - 1;
const HOLD_MS = 900;

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA243E]";
const press = `transition-[background-color,border-color,color,transform,opacity] duration-150 active:scale-[.97] motion-reduce:transition-none motion-reduce:active:scale-100 ${focus}`;
const quiet = `h-8 rounded-lg border border-zinc-200 px-3 text-xs font-medium hover:bg-zinc-100 dark:border-white/10 dark:hover:bg-white/5 ${press}`;
const row = "flex items-center justify-between rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs dark:border-white/[0.08] dark:bg-[#111113]";

export default function ComputerUseRewind({ state }: { state?: State }) {
  const reduce = useReducedMotion();
  const initial = state === "done" ? LAST : 0;
  const [step, setStep] = useState(initial);
  const [view, setView] = useState<number | null>(null);
  const [playing, setPlaying] = useState(state !== "idle" && state !== "done");
  const [driving, setDriving] = useState(false);
  const [holding, setHolding] = useState(false);
  const [declined, setDeclined] = useState(false);
  const holdTimer = useRef<number | undefined>(undefined);

  const reset = (play: boolean, at = 0) => {
    window.clearTimeout(holdTimer.current);
    setStep(at); setView(null); setPlaying(play);
    setDriving(false); setHolding(false); setDeclined(false);
  };

  useEffect(() => {
    reset(state !== "idle" && state !== "done", initial);
    return () => window.clearTimeout(holdTimer.current);
  }, [state]);

  const shown = view ?? step;
  const replaying = view !== null;
  const waiting = step === GATE && !replaying && !declined && !driving;
  const working = playing && !driving && !replaying && step < GATE;

  useEffect(() => {
    if (!working) return;
    const id = window.setTimeout(() => setStep((s) => s + 1), 1700);
    return () => window.clearTimeout(id);
  }, [working, step]);

  const advance = () => setStep((s) => Math.min(s + 1, LAST));
  const startHold = () => {
    window.clearTimeout(holdTimer.current);
    setHolding(true);
    holdTimer.current = window.setTimeout(() => { setHolding(false); setPlaying(true); advance(); }, HOLD_MS);
  };
  const endHold = () => { window.clearTimeout(holdTimer.current); setHolding(false); };
  const scrub = (i: number) => { endHold(); setView(i === step ? null : i); };

  // The ring and cursor live inside the target, so they always line up with it.
  const target = (label: ReactNode, className: string, at: number) => {
    const active = shown === at && !declined;
    const mine = active && driving && !replaying;
    return (
      <button type="button" disabled={!mine} onClick={advance} className={`relative ${active ? "z-20" : ""} ${className} ${mine ? "cursor-pointer" : ""} ${focus}`}>
        {label}
        {active && !(at === GATE && waiting) && !driving && (
          <motion.span aria-hidden layoutId={reduce ? undefined : "cu-rewind-cursor"} transition={{ type: "spring", duration: 0.55, bounce: 0.15 }} className="pointer-events-none absolute -right-1.5 -bottom-2.5">
            <svg width="18" height="18" viewBox="0 0 18 18" className="drop-shadow"><path d="M3 2l12 7-5.5 1L7 15z" className="fill-zinc-950 stroke-white dark:fill-white dark:stroke-zinc-900" strokeWidth="1.5" strokeLinejoin="round" /></svg>
          </motion.span>
        )}
        {active && <span aria-hidden className="pointer-events-none absolute -inset-1 rounded-[10px] border-2 border-dashed border-[#FA243E]" />}
      </button>
    );
  };

  const screens = [
    <>
      <p className="text-xs font-semibold">My trips</p>
      <div className={row}><span><b className="font-medium">SFO to JFK</b><br /><span className="text-rose-600 dark:text-rose-400">9:05 AM cancelled</span></span>{target("Rebook", "h-7 rounded-md bg-zinc-950 px-3 text-white dark:bg-white dark:text-zinc-950", 0)}</div>
      <div className={row}><span className="text-zinc-500 dark:text-zinc-400">JFK to SFO, Jan 9</span><span className="text-emerald-700 dark:text-emerald-400">On time</span></div>
    </>,
    <>
      <p className="text-xs font-semibold">Choose a new flight</p>
      <div className={row}><span className="tabular-nums">11:45 AM, 1 stop</span><span className="tabular-nums text-zinc-500 dark:text-zinc-400">+$0</span></div>
      {target(<><span>2:20 PM, nonstop</span><span>+$86</span></>, `${row} w-full tabular-nums`, 1)}
      <div className={row}><span className="tabular-nums">7:10 PM, nonstop</span><span className="tabular-nums text-zinc-500 dark:text-zinc-400">+$142</span></div>
    </>,
    <>
      <p className="text-xs font-semibold">Pick a seat</p>
      <div className="mx-auto grid w-fit grid-cols-[repeat(3,32px)_16px_repeat(3,32px)] gap-1.5">
        {[13, 14, 15].flatMap((r) => ["A", "B", "C", "", "D", "E", "F"].map((c) => {
          if (!c) return <span key={`${r}gap`} className="self-center text-center text-[10px] text-zinc-500">{r}</span>;
          if (r === 14 && c === "C") return <span key="14C" className="contents">{target("14C", "h-7 rounded-md bg-[#FA243E] text-[10px] font-semibold text-white", 2)}</span>;
          return <span key={r + c} className={`h-7 rounded-md border border-zinc-200 dark:border-white/10 ${(r + c.charCodeAt(0)) % 3 ? "bg-zinc-200 dark:bg-white/10" : "bg-white dark:bg-transparent"}`} />;
        }))}
      </div>
    </>,
    <>
      <p className="text-xs font-semibold">Review and pay</p>
      <div className={row}><span>2:20 PM nonstop, seat 14C</span><span className="tabular-nums">+$86.00</span></div>
      <div className={row}><span className="text-zinc-500 dark:text-zinc-400">Card</span><span className="tabular-nums">Visa ending 4417</span></div>
      <div className="flex justify-end pt-1">{target("Pay $86", "h-8 rounded-md bg-[#FA243E] px-4 text-xs font-semibold text-white", GATE)}</div>
    </>,
    <div className="grid h-full place-content-center gap-1 text-center">
      <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">You're on the 2:20 PM</p>
      <p className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">Seat 14C, code R7KQ2M</p>
    </div>,
  ];

  const message = declined ? "Stopped. Nothing was charged"
    : replaying ? `Replay: ${STEPS[shown].did}`
    : driving && step < LAST ? "You're driving. Click the outlined control"
    : STEPS[step].intent;

  return (
    <section aria-label="Computer use session with rewind" className="flex min-h-[440px] w-full max-w-none flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white text-left text-zinc-950 [corner-shape:squircle] dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50">
      <header className="flex h-11 items-center gap-2 border-b border-zinc-200 px-3 dark:border-white/[0.08]">
        <span aria-hidden className={`size-2 rounded-full ${working || waiting ? "bg-[#FA243E]" : "bg-zinc-300 dark:bg-zinc-600"}`} />
        <span className="truncate font-mono text-[11px] text-zinc-500 dark:text-zinc-400">fly.example.com</span>
        <span className="text-xs font-medium">{replaying ? "Replaying" : declined ? "Stopped" : driving ? "You" : step === LAST ? "Finished" : waiting ? "Waiting" : working ? "Agent working" : "Paused"}</span>
        <button type="button" disabled={step === LAST || declined} aria-pressed={driving} onClick={() => { endHold(); setView(null); setDriving(!driving); setPlaying(driving); }} className={`ml-auto shrink-0 whitespace-nowrap disabled:opacity-40 ${quiet}`}>
          {driving ? "Hand back" : "Take over"}
        </button>
      </header>

      <div className={`relative flex h-[232px] flex-col gap-2 p-4 transition-colors motion-reduce:transition-none ${replaying ? "bg-zinc-200/70 dark:bg-black/40" : "bg-zinc-50 dark:bg-[#18181B]"}`}>
        {waiting && <div aria-hidden className="absolute inset-0 z-10 bg-zinc-950/35 dark:bg-black/60" />}
        {screens[shown]}
      </div>

      <div className="flex min-h-[92px] flex-col justify-center gap-2 border-t border-zinc-200 px-3 py-2 dark:border-white/[0.08]">
        <p role="status" className="text-sm font-medium">{message}</p>
        <div className="flex flex-wrap items-center gap-2">
          {waiting ? (
            <>
              <button type="button" onPointerDown={startHold} onPointerUp={endHold} onPointerLeave={endHold} onPointerCancel={endHold} onBlur={endHold}
                onKeyDown={(e) => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); startHold(); } }}
                onKeyUp={endHold} onContextMenu={(e) => e.preventDefault()}
                className={`relative h-8 touch-none select-none overflow-hidden rounded-lg bg-[#FA243E] px-4 text-xs font-semibold text-white ${press}`}>
                <span aria-hidden className="absolute inset-0 origin-left bg-black/30" style={{ transform: `scaleX(${holding ? 1 : 0})`, transition: reduce ? "none" : `transform ${holding ? HOLD_MS : 180}ms ${holding ? "linear" : "ease-out"}` }} />
                <span className="relative">{holding ? "Keep holding" : "Hold to pay $86"}</span>
              </button>
              <button type="button" onClick={() => { endHold(); setDeclined(true); setPlaying(false); }} className={quiet}>Don't pay</button>
            </>
          ) : replaying ? (
            <button type="button" onClick={() => setView(null)} className={quiet}>Back to live</button>
          ) : step === LAST || declined ? (
            <button type="button" onClick={() => reset(true)} className={quiet}>Run again</button>
          ) : !driving ? (
            <button type="button" onClick={() => setPlaying(!playing)} className={quiet}>{playing ? "Pause" : step ? "Resume" : "Start session"}</button>
          ) : null}
        </div>
      </div>

      <ol aria-label="Session timeline" className="mt-auto grid grid-cols-5 gap-1 px-3 pb-3">
        {STEPS.map((s, i) => (
          <li key={s.short}>
            <button type="button" disabled={i > step} aria-current={i === shown ? "step" : undefined} aria-label={`${i > step ? "Upcoming" : "View"}: ${s.short}${i === GATE ? ", needs approval" : ""}`} onClick={() => scrub(i)} className={`group block w-full rounded-md py-1.5 text-left disabled:cursor-default ${focus}`}>
              <span className="block h-1.5 overflow-hidden rounded-full bg-zinc-200 dark:bg-white/10">
                <motion.span className={`block h-full origin-left rounded-full ${i === shown ? "bg-[#FA243E]" : "bg-zinc-400 group-hover:bg-zinc-600 dark:bg-zinc-500 dark:group-hover:bg-zinc-300"}`} initial={false} animate={{ scaleX: i <= step ? 1 : 0 }} transition={{ duration: reduce ? 0 : 0.3 }} />
              </span>
              <span className={`mt-1 flex items-center gap-1 text-[11px] ${i === shown ? "font-semibold" : "text-zinc-500 dark:text-zinc-400"}`}>
                {i === GATE && <span aria-hidden className="size-1.5 rotate-45 bg-amber-500" />}
                {s.short}
              </span>
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}
```
