"use client";

import { useState } from "react";

type State = "idle" | "running" | "done" | "error";

const BARS = [8, 10, 9, 14, 22, 28, 18, 12];

export default function IncidentRollbackCard({ state }: { state?: State }) {
  const [open, setOpen] = useState(state === "error" || state === "done");
  const [rolled, setRolled] = useState(state === "done");

  return (
    <section className="w-full max-w-none rounded-2xl border border-zinc-200 bg-white p-3.5 text-left text-zinc-950 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50 h-[440px] [corner-shape:squircle]" aria-label="Incident rollback">
      <button type="button" onClick={() => setOpen((value) => !value)} className="w-full text-left transition-[background-color,border-color,transform,opacity] duration-150 active:scale-[.98] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA243E]">
        <p className="text-[13px] font-semibold">{rolled ? "Rolled back to v18" : "Error rate spiked after v19"}</p>
        <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{rolled ? "Traffic is healthy again." : "Prompt change landed 12 minutes ago."}</p>
      </button>
      {open && (
        <div className="mt-3 border-t border-zinc-200 pt-3 animate-in fade-in slide-in-from-top-1 duration-200 motion-reduce:animate-none dark:border-white/[0.08]">
          <div className="flex h-10 items-end gap-1" role="img" aria-label="Error sparkline">
            {BARS.map((height, index) => (
              <span key={index} className={`w-3 rounded-sm ${index >= 4 && !rolled ? "bg-rose-500" : "bg-zinc-300 dark:bg-white/20"}`} style={{ height }} />
            ))}
          </div>
          <div className="mt-3 rounded-lg bg-zinc-50 p-2 font-mono text-[11px] leading-5 dark:bg-[#18181B]">
            <p className="text-rose-600 dark:text-rose-400">- model: gpt-4.1</p>
            <p className="text-emerald-700 dark:text-emerald-400">+ model: gpt-4.1-mini</p>
          </div>
          {!rolled && (
            <button type="button" onClick={() => setRolled(true)} className="mt-3 h-8 rounded-lg bg-[#FA243E] px-3 text-xs font-medium text-white transition-[background-color,border-color,transform,opacity] duration-150 active:scale-[.98] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA243E]">
              Rollback
            </button>
          )}
        </div>
      )}
    </section>
  );
}
