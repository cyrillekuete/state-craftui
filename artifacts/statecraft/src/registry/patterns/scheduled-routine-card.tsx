"use client";

import { useState } from "react";

type State = "idle" | "running" | "done" | "error";

const LOG = ["08:00 Started weekly digest", "08:01 Pulled 14 threads", "08:02 Sent recap to #ops"];

export default function ScheduledRoutineCard({ state }: { state?: State }) {
  const [on, setOn] = useState(state !== "idle");
  const [open, setOpen] = useState(state === "done" || state === "running");
  const status = !on ? "Paused" : state === "running" ? "Running" : "Last run ok";

  return (
    <section className="w-full max-w-none rounded-2xl border border-zinc-200 bg-white p-3.5 text-left text-zinc-950 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50 h-[440px] [corner-shape:squircle]" aria-label="Scheduled routine">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[13px] font-semibold">Weekly digest</p>
          <p className="mt-1 font-mono text-[11px] tabular-nums text-zinc-500 dark:text-zinc-400">Every Mon · 08:00</p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-label="Toggle routine"
          onClick={() => setOn((value) => !value)}
          className={`relative h-5 w-9 rounded-full outline-none focus-visible:outline-2 focus-visible:outline-[#FA243E] ${on ? "bg-[#FA243E]" : "bg-zinc-200 dark:bg-white/15"} transition-[background-color,border-color,transform,opacity] duration-150 active:scale-[.98] motion-reduce:transition-none motion-reduce:active:scale-100`}
        >
          <span className={`absolute top-0.5 size-4 rounded-full bg-white transition-transform duration-200 motion-reduce:transition-none ${on ? "left-4" : "left-0.5"}`} />
        </button>
      </div>
      <button type="button" onClick={() => setOpen((value) => !value)} className="mt-3 flex w-full items-center gap-2 text-xs text-zinc-500 transition-[background-color,border-color,transform,opacity] duration-150 active:scale-[.98] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA243E]">
        <span className={`size-1.5 rounded-full ${!on ? "bg-zinc-400" : state === "running" ? "bg-rose-500" : "bg-emerald-500"}`} />
        {status}
        <span className="ml-auto">{open ? "Hide log" : "Show log"}</span>
      </button>
      {open && (
        <ul className="mt-2 space-y-1 rounded-xl bg-zinc-50 p-2.5 font-mono text-[11px] tabular-nums text-zinc-600 animate-in fade-in slide-in-from-top-1 duration-200 motion-reduce:animate-none dark:bg-[#18181B] dark:text-zinc-300">
          {LOG.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
