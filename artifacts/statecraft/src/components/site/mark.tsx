import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/** queued, running, done */
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 46 16" fill="none" aria-hidden="true" className={cn("h-4 w-auto", className)}>
      <circle cx="7" cy="8" r="5" stroke="currentColor" strokeWidth="2" opacity="0.35" />
      <circle className="mark-pulse" cx="22.5" cy="8" r="5" fill="currentColor" />
      <rect x="32" y="1.5" width="13" height="13" rx="4" fill="currentColor" />
      <path d="m35.6 8.2 2 2 3.8-4.2" stroke="hsl(var(--background))" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export type Phase = "queued" | "running" | "done";
const phases: Phase[] = ["queued", "running", "done"];
const hold: Record<Phase, number> = { queued: 1400, running: 3200, done: 2600 };
const spring = { type: "spring", duration: 0.28, bounce: 0.15 } as const;

/** One shape that becomes each state: ring, filled dot, checked square. */
export function StateGlyph({ phase, className }: { phase: Phase; className?: string }) {
  const done = phase === "done";
  return (
    <svg viewBox="0 0 200 200" fill="none" aria-hidden="true" className={className}>
      {phase === "running" && <circle className="halo" cx="100" cy="100" r="56" fill="#3B82F6" />}
      <motion.rect
        x="44"
        y="44"
        width="112"
        height="112"
        initial={false}
        animate={{
          rx: done ? 30 : 56,
          scale: phase === "queued" ? 0.92 : done ? 1.06 : 1,
          fill: phase === "queued" ? "rgba(59,130,246,0)" : done ? "hsl(var(--foreground))" : "#3B82F6",
          stroke: phase === "queued" ? "hsl(var(--input))" : done ? "hsl(var(--foreground))" : "#3B82F6",
        }}
        transition={spring}
        strokeWidth="8"
      />
      <motion.path
        d="m76 102 17 17 33-37"
        stroke="hsl(var(--background))"
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={false}
        animate={{ pathLength: done ? 1 : 0, opacity: done ? 1 : 0 }}
        transition={{ duration: done ? 0.28 : 0.05, delay: done ? 0.08 : 0 }}
      />
    </svg>
  );
}

/** The logo at exhibit size. It runs by itself; picking a state holds it there. */
export function StateExhibit() {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("queued");
  const [held, setHeld] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const paused = held || Boolean(reduce);
  const shown: Phase = reduce && !held ? "done" : phase;

  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(() => setPhase(phases[(phases.indexOf(phase) + 1) % phases.length]), hold[phase]);
    return () => window.clearTimeout(timer);
  }, [phase, paused]);

  useEffect(() => {
    if (phase === "queued") setElapsed(0);
    if (phase !== "running" || reduce) return;
    const start = performance.now();
    const timer = window.setInterval(() => setElapsed((performance.now() - start) / 1000), 100);
    return () => window.clearInterval(timer);
  }, [phase, reduce]);

  return (
    <div className="flex w-full max-w-[340px] flex-col items-center" data-testid="state-exhibit">
      <StateGlyph phase={shown} className="size-[230px] lg:size-[260px]" />
      <div role="group" aria-label="Agent state" className="grid w-full grid-cols-3 border-t">
        {phases.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={shown === item}
            data-testid={`button-exhibit-${item}`}
            onClick={() => {
              const release = held && phase === item;
              setHeld(!release);
              setPhase(item);
            }}
            className="relative pt-3 text-left font-mono text-xs text-faint transition-colors hover:text-foreground aria-pressed:text-foreground"
          >
            {shown === item && (
              <motion.span layoutId="exhibit-line" transition={spring} className="absolute inset-x-0 -top-px h-px bg-foreground" />
            )}
            <span className="block">{item}</span>
            <span className="block text-faint">{item === "running" ? `${elapsed.toFixed(1)}s` : "\u00a0"}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
