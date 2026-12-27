"use client";

import { useState } from "react";
import { ShieldAlert } from "lucide-react";

type State = "idle" | "running" | "done" | "error";

export default function GuardrailPolicyNotice({ state }: { state?: State }) {
  const [requested, setRequested] = useState(state === "done");
  const blocked = state !== "done" || !requested;

  return (
    <section className="w-full max-w-none rounded-2xl border border-amber-200 bg-amber-50 p-3.5 text-left text-zinc-950 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-zinc-50 h-[440px] [corner-shape:squircle]" aria-label="Guardrail notice">
      <div className="flex items-start gap-2.5">
        <ShieldAlert className="mt-0.5 size-4 shrink-0 text-amber-600 dark:text-amber-400" />
        <div>
          <p className="text-[13px] font-semibold">Action paused by policy</p>
          <p className="mt-1 text-[13px] leading-5 text-zinc-700 dark:text-zinc-300">
            Production deploys need a human owner. This run can continue on staging.
          </p>
        </div>
      </div>
      {requested ? (
        <p className="mt-3 text-xs text-zinc-600 animate-in fade-in slide-in-from-top-1 duration-200 motion-reduce:animate-none dark:text-zinc-300">Override requested · waiting on an admin.</p>
      ) : (
        <button type="button" onClick={() => setRequested(true)} className="mt-3 h-8 rounded-lg bg-zinc-950 px-3 text-xs font-medium text-white dark:bg-zinc-50 dark:text-zinc-950 transition-[background-color,border-color,transform,opacity] duration-150 active:scale-[.98] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA243E]">
          Request override
        </button>
      )}
      {state === "error" && blocked && <p className="mt-2 text-xs text-rose-600 animate-in fade-in slide-in-from-top-1 duration-200 motion-reduce:animate-none">Override denied. The deploy stayed blocked.</p>}
    </section>
  );
}
