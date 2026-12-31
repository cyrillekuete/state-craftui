# Voice Dictation Card

> Hands-free dictation card with a live waveform, word-by-word transcript that resolves as you speak, Pause, and a morphing result view with Retry, Copy and Insert.

- **Slug:** `voice-dictation-card`
- **Category:** Voice & Realtime (`voice-realtime`)
- **Docs:** https://statecraft.dev/patterns/voice-dictation-card
- **Markdown:** https://statecraft.dev/patterns/voice-dictation-card.md
- **Registry JSON:** https://statecraft.dev/r/voice-dictation-card.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/voice-dictation-card.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** motion, lucide-react

## What is Voice Dictation Card?

Voice Dictation Card is a free Statecraft pattern in Voice & Realtime. Hands-free dictation card with a live waveform, word-by-word transcript that resolves as you speak, Pause, and a morphing result view with Retry, Copy and Insert.

## When to use it

Use Voice Dictation Card when a voice or realtime agent needs a clear turn, transcript, or call summary.

## How to install it with shadcn/CLI

Install Voice Dictation Card with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/voice-dictation-card.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/voice-dictation-card.md or call https://statecraft.dev/api/patterns/voice-dictation-card.

## States

- `idle`
- `running`
- `done`

## Props

- `state`: `"idle" | "running" | "done" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/voice-dictation-card`.
3. Pass `state` from your agent run (`idle` | `running` | `done`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Copy, Mic, Pause, Play, RotateCcw, X } from "lucide-react";

const PHRASE =
  "Schedule a design review for Thursday morning to walk through the updated onboarding flow, confirm the voice feedback states, and finalize the release checklist before Friday.";
const WORDS = PHRASE.split(" ");
const BARS = 32;
const LIMIT = 60; // seconds, the 1:00 cap shown beside the capture timer
const SPOKEN_MS = 8000; // simulated time needed to speak the phrase
const TRANSCRIBE_MS = 600;
const HOLD_MS = 4200; // autoplay pause on the finished transcript
const COPY_MS = 1600;
const INSERT_MS = 1100;

type Phase = "listening" | "paused" | "transcribing" | "result";
type State = "idle" | "running" | "done";

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA243E]";
const press = "transition-[background-color,color,transform,opacity] duration-150 active:scale-90 motion-reduce:transition-none motion-reduce:active:scale-100";
const pill = "inline-flex h-6 items-center justify-center gap-1 rounded-full px-2.5 text-[11px] leading-none font-medium transition-[background-color,color,transform,opacity] duration-150 active:scale-95 motion-reduce:transition-none motion-reduce:active:scale-100";
const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

export default function VoiceDictationCard({ state, size }: { state?: State; size?: "large" }) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>(state === "done" ? "result" : "listening");
  const [elapsed, setElapsed] = useState(state === "done" ? SPOKEN_MS : 0);
  const [running, setRunning] = useState(state === undefined || state === "running");
  const [manual, setManual] = useState(false); // user took over; stop auto-looping
  const [copied, setCopied] = useState(false);
  const [inserted, setInserted] = useState(false);
  const bars = useRef<(HTMLSpanElement | null)[]>([]);

  const spring = reduce ? { duration: 0 } : { type: "spring" as const, duration: 0.34, bounce: 0.16 };

  function resetBars() {
    for (const bar of bars.current) if (bar) bar.style.height = "3px";
  }

  function restart(start: boolean) {
    setElapsed(0);
    setCopied(false);
    setInserted(false);
    setPhase("listening");
    setRunning(start);
    resetBars();
  }

  // Pin the demo to the state prop whenever it changes (or on first mount).
  useEffect(() => {
    setManual(false);
    setCopied(false);
    setInserted(false);
    if (state === "done") {
      setPhase("result");
      setElapsed(SPOKEN_MS);
      setRunning(false);
    } else {
      setPhase("listening");
      setElapsed(0);
      setRunning(state !== "idle");
      resetBars();
    }
  }, [state]);

  // Capture clock: ticks only while listening.
  useEffect(() => {
    if (phase !== "listening" || !running) return;
    const id = window.setInterval(() => setElapsed((ms) => Math.min(SPOKEN_MS, ms + 100)), 100);
    return () => window.clearInterval(id);
  }, [phase, running]);

  // The phrase is fully spoken -> transcribe.
  useEffect(() => {
    if (phase !== "listening" || elapsed < SPOKEN_MS) return;
    setRunning(false);
    setPhase("transcribing");
  }, [phase, elapsed]);

  // Transcribing finishes into the result card.
  useEffect(() => {
    if (phase !== "transcribing") return;
    const id = window.setTimeout(() => setPhase("result"), TRANSCRIBE_MS);
    return () => window.clearTimeout(id);
  }, [phase]);

  // Autoplay loops back into a fresh recording; a manual Retry stays on the result.
  const loops = state === undefined || state === "running";
  useEffect(() => {
    if (phase !== "result" || manual || !loops) return;
    const id = window.setTimeout(() => restart(true), HOLD_MS);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, manual, loops]);

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), COPY_MS);
    return () => window.clearTimeout(id);
  }, [copied]);

  useEffect(() => {
    if (!inserted) return;
    const id = window.setTimeout(() => {
      setManual(true);
      restart(false);
    }, INSERT_MS);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inserted]);

  // One frame loop drives the waveform: speech bursts while listening, a travelling ripple while transcribing. Paused heights freeze in place.
  useEffect(() => {
    const nodes = bars.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const active = (phase === "listening" && running) || phase === "transcribing";
    if (!active) return;
    let frame = 0;
    const start = performance.now();
    const levels = nodes.map((node) => Number.parseFloat(node?.style.height || "3"));
    const draw = (now: number) => {
      const t = still ? 0 : (now - start) / 1000;
      for (let i = 0; i < nodes.length; i++) {
        const centre = Math.sin((Math.PI * (i + 0.5)) / nodes.length);
        let target: number;
        if (still) {
          target =
            phase === "transcribing"
              ? 3 + ((i * 7) % 5 === 0 ? 6 : (i * 3) % 7 === 0 ? 3 : 1)
              : 4 + 18 * Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.37)) * (0.6 + 0.4 * centre);
        } else if (phase === "transcribing") {
          target = 3 + 12 * Math.max(0, Math.sin(t * 4.8 - i * 0.52)) ** 5 * (0.45 + 0.55 * centre);
        } else {
          const breath = 0.5 + 0.5 * Math.sin(t * 1.9 - 0.7);
          const syllable = Math.abs(Math.sin(t * 7.4 + i * 0.42) * Math.cos(t * 2.6 - i * 0.19));
          target = breath < 0.22 ? 3 : 3 + 20 * (0.22 + 0.78 * syllable) * (0.55 + 0.45 * centre) * Math.min(1, (breath - 0.22) * 4);
        }
        levels[i] += (target - levels[i]) * (still ? 1 : 0.2);
        const node = nodes[i];
        if (node) node.style.height = `${levels[i].toFixed(2)}px`;
      }
      if (!still) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [phase, running]);

  const seconds = Math.floor(elapsed / 1000);
  const progress = Math.min(1, elapsed / SPOKEN_MS);
  const revealed = phase === "result" ? WORDS.length : elapsed > 0 ? Math.min(WORDS.length, Math.floor(progress * WORDS.length) + 1) : 0;
  const faded = progress < 1 && revealed > 0 ? revealed - 1 : -1; // the word still being recognised
  const speaking = phase === "listening" && running;
  const paused = phase === "paused";
  const transcribing = phase === "transcribing";
  const result = phase === "result";

  const label = result ? "Transcript" : transcribing ? "Transcribing" : paused ? "Paused" : "Listening";
  const showRipple = !paused && !result; // the animated 3x3 "voice" mark
  const timeText = result ? clock(SPOKEN_MS / 1000) : `${clock(seconds)} / ${clock(LIMIT)}`;
  const status = inserted
    ? "Transcript inserted"
    : copied
      ? "Transcript copied"
      : result
        ? "Transcript ready"
        : transcribing
          ? "Transcribing audio"
          : paused
            ? "Recording paused"
            : speaking
              ? "Listening"
              : "Ready to record";

  const togglePause = () => {
    setManual(true);
    if (phase === "paused") {
      setRunning(true);
      setPhase("listening");
    } else if (phase === "listening") {
      if (running) {
        setRunning(false);
        setPhase("paused");
      } else {
        setRunning(true); // ready -> begin capturing
      }
    }
  };

  const finish = () => {
    if (phase === "transcribing" || phase === "result") return;
    setManual(true);
    if (elapsed === 0) {
      // Nothing captured yet: start the take instead of transcribing silence.
      setPhase("listening");
      setRunning(true);
      return;
    }
    setRunning(false);
    setPhase("transcribing");
  };

  const discard = () => {
    if (manual) restart(false);
    else restart(true);
  };

  const retry = () => {
    setManual(true);
    restart(true);
  };

  const copy = () => {
    setManual(true);
    void navigator.clipboard?.writeText(PHRASE).catch(() => {});
    setCopied(true);
  };

  const insert = () => {
    if (inserted) return;
    setManual(true);
    setInserted(true);
  };

  const barTone = paused ? "text-zinc-400 dark:text-zinc-500" : transcribing ? "text-zinc-500 dark:text-zinc-400" : "text-zinc-900 dark:text-zinc-100";
  const mutedTone = paused || transcribing ? "text-zinc-500 dark:text-zinc-400" : "text-zinc-600 dark:text-zinc-300";

  return (
    <section
      aria-label="Voice dictation"
      className="relative my-4 flex w-full max-w-none items-center justify-center overflow-hidden rounded-[19px] border border-zinc-200 bg-white px-4 py-12 text-zinc-900 [corner-shape:squircle] dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50"
    >
      <span className="sr-only" role="status">{status}</span>

      <div className={`relative w-full ${size === "large" ? "max-w-[372px]" : "max-w-none"}`}>
        {/* Floating record-again button above the result card */}
        <div className="pointer-events-none absolute inset-x-0 -top-[42px] z-10 flex justify-center">
          <AnimatePresence>
            {result && (
              <motion.button
                key="mic"
                type="button"
                onClick={retry}
                aria-label="Record again"
                initial={{ opacity: 0, scale: 0.55, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.55, y: 6 }}
                transition={spring}
                className={`pointer-events-auto grid size-9 place-items-center rounded-full bg-white text-zinc-800 shadow-[0_1px_2px_rgba(0,0,0,0.08),0_8px_18px_-8px_rgba(0,0,0,0.28)] ring-1 ring-black/[0.05] hover:bg-zinc-50 dark:bg-[#232327] dark:text-zinc-100 dark:ring-white/10 dark:hover:bg-[#2a2a30] ${press} ${focus}`}
              >
                <Mic className="size-4" strokeWidth={2} />
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* The voice card */}
        <div className="rounded-[20px] bg-[#f4f4f4] p-1 text-zinc-900 shadow-[0_1px_2px_rgba(0,0,0,0.05),0_14px_30px_-20px_rgba(0,0,0,0.28)] ring-1 ring-black/[0.03] dark:bg-[#1c1c20] dark:text-zinc-50 dark:shadow-none dark:ring-white/[0.06]">
          {/* Capture bar: discard, live waveform, pause, finish */}
          <AnimatePresence initial={false}>
            {!result && (
              <motion.div
                key="bar"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 38, opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={spring}
                className="overflow-hidden"
              >
                <div className="flex h-[38px] items-center px-0.5">
                  <button
                    type="button"
                    onClick={discard}
                    aria-label="Discard recording"
                    className={`grid size-7 shrink-0 place-items-center rounded-full text-zinc-500 hover:bg-black/[0.06] hover:text-zinc-800 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-zinc-100 ${press} ${focus}`}
                  >
                    <X className="size-3.5" strokeWidth={2.4} />
                  </button>

                  <span className="relative ml-[3px] mr-1 flex size-[7px] shrink-0 items-center justify-center" aria-hidden="true">
                    {speaking && <span className="absolute inset-[-2px] animate-ping rounded-full bg-[#ff222e]/50 [animation-duration:1.6s] motion-reduce:hidden" />}
                    <span className={`relative size-[7px] rounded-full transition-colors duration-300 ${paused || transcribing ? "bg-zinc-400 dark:bg-zinc-500" : "bg-[#ff222e]"}`} />
                  </span>

                  <span className={`text-[11px] leading-none font-medium tabular-nums ${mutedTone}`}>{clock(seconds)}</span>

                  <div aria-hidden="true" className={`ml-2.5 flex h-7 min-w-0 flex-1 items-center justify-between ${barTone}`}>
                    {Array.from({ length: BARS }, (_, i) => (
                      <span
                        key={i}
                        ref={(node) => {
                          bars.current[i] = node;
                        }}
                        className="w-[2.5px] shrink-0 rounded-full bg-current transition-colors duration-300"
                        style={{ height: 3 }}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={togglePause}
                    disabled={transcribing}
                    aria-label={paused ? "Resume recording" : running ? "Pause recording" : "Start recording"}
                    className={`ml-1 grid size-7 shrink-0 place-items-center rounded-full text-zinc-700 hover:bg-black/[0.06] dark:text-zinc-200 dark:hover:bg-white/10 ${transcribing ? "invisible" : ""} ${press} ${focus}`}
                  >
                    {paused ? <Play className="size-3.5 translate-x-px fill-current" strokeWidth={0} /> : <Pause className="size-3.5 fill-current" strokeWidth={0} />}
                  </button>

                  <button
                    type="button"
                    onClick={finish}
                    disabled={transcribing}
                    aria-label={transcribing ? "Transcribing" : elapsed === 0 ? "Start recording" : "Finish recording and transcribe"}
                    className={`ml-0.5 grid size-[26px] shrink-0 place-items-center rounded-full text-white ${focus} ${
                      transcribing
                        ? "cursor-default bg-[#3b82f6]/45"
                        : "bg-[#3b82f6] shadow-[0_1px_2px_rgba(37,99,235,0.35)] hover:bg-[#2d74ec] active:scale-90 motion-reduce:active:scale-100"
                    } transition-[background-color,transform] duration-150 motion-reduce:transition-none`}
                  >
                    <Check className="size-3.5" strokeWidth={3} />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* White panel: phase label, timer and transcript */}
          <div className="rounded-[16px] bg-white px-3.5 pt-3 pb-4 dark:bg-[#232327]">
            <div className="flex items-center justify-between gap-2 text-[11px] leading-none">
              <span className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400">
                {showRipple && (
                  <span aria-hidden="true" className="grid grid-cols-3 gap-[1.5px]">
                    {Array.from({ length: 9 }, (_, i) => (
                      <span
                        key={i}
                        className={`size-[3px] animate-pulse rounded-full motion-reduce:animate-none ${i % 3 === 1 ? "bg-[#6366f1]" : i % 2 ? "bg-[#60a5fa]" : "bg-[#3b82f6]"}`}
                        style={{ animationDelay: `${((i % 3) + Math.floor(i / 3)) * 140}ms`, animationDuration: "1.15s" }}
                      />
                    ))}
                  </span>
                )}
                <span className="font-medium">{label}</span>
              </span>
              <span className="tabular-nums text-zinc-500 dark:text-zinc-400">{timeText}</span>
            </div>

            <p
              className={`mt-1.5 min-h-9 text-[13px] leading-[18px] tracking-[-0.005em] ${
                transcribing
                  ? "animate-pulse text-zinc-400 motion-reduce:animate-none dark:text-zinc-500"
                  : revealed === 0
                    ? "text-zinc-400 dark:text-zinc-500"
                    : "text-zinc-900 dark:text-zinc-100"
              }`}
            >
              {result || transcribing ? (
                PHRASE
              ) : revealed === 0 ? (
                "Start speaking..."
              ) : (
                WORDS.slice(0, revealed).map((word, i) => (
                  <span key={i} className={`transition-colors duration-300 ${i === faded ? "text-zinc-300 dark:text-zinc-600" : "text-zinc-900 dark:text-zinc-100"}`}>
                    {word}
                    {i < revealed - 1 ? " " : ""}
                  </span>
                ))
              )}
            </p>
          </div>

          {/* Result actions */}
          <AnimatePresence initial={false}>
            {result && (
              <motion.div
                key="actions"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={spring}
                className="overflow-hidden"
              >
                <div className="flex items-center justify-end gap-2 px-1.5 pt-2 pb-1.5">
                  <button type="button" onClick={retry} className={`${pill} bg-white px-2.5 text-zinc-700 shadow-[0_1px_2px_rgba(0,0,0,0.06)] ring-1 ring-black/[0.03] hover:bg-zinc-50 dark:bg-white/[0.07] dark:text-zinc-100 dark:ring-0 dark:hover:bg-white/[0.12] ${focus}`}>
                    <RotateCcw className="size-3" strokeWidth={2.4} />
                    Retry
                  </button>
                  <button
                    type="button"
                    onClick={copy}
                    aria-label={copied ? "Transcript copied" : "Copy transcript"}
                    className={`${pill} min-w-[58px] bg-white px-2.5 text-zinc-700 shadow-[0_1px_2px_rgba(0,0,0,0.06)] ring-1 ring-black/[0.03] hover:bg-zinc-50 dark:bg-white/[0.07] dark:text-zinc-100 dark:ring-0 dark:hover:bg-white/[0.12] ${focus}`}
                  >
                    {copied ? (
                      <Check key="copied-icon" className="size-3 animate-in zoom-in-50 text-emerald-600 duration-200 motion-reduce:animate-none dark:text-emerald-400" strokeWidth={2.6} />
                    ) : (
                      <Copy key="copy-icon" className="size-3 animate-in zoom-in-50 duration-200 motion-reduce:animate-none" strokeWidth={2.2} />
                    )}
                    <span key={copied ? "copied" : "copy"} className="animate-in fade-in duration-200 motion-reduce:animate-none">{copied ? "Copied" : "Copy"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={insert}
                    disabled={inserted}
                    aria-label={inserted ? "Transcript inserted" : "Insert transcript"}
                    className={`${pill} min-w-[52px] bg-[#3b82f6] px-3 text-white shadow-[0_1px_2px_rgba(37,99,235,0.35)] enabled:hover:bg-[#2d74ec] disabled:cursor-default ${focus}`}
                  >
                    {inserted && <Check className="size-3 animate-in zoom-in-50 duration-200 motion-reduce:animate-none" strokeWidth={2.6} />}
                    <span key={inserted ? "inserted" : "insert"} className="animate-in fade-in duration-200 motion-reduce:animate-none">{inserted ? "Inserted" : "Insert"}</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
```
