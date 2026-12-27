"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type State = "idle" | "running" | "done" | "error";

const VARIANTS = [
  "Ship Friday after QA signs off on Thursday.",
  "Hold until Monday so support can staff the weekend.",
  "Soft-launch Friday to 10% of accounts, then expand.",
];

export default function BranchingReplyNavigator({ state }: { state?: State }) {
  const [index, setIndex] = useState(state === "done" ? 1 : 0);

  return (
    <section className="w-full max-w-none rounded-2xl border border-zinc-200 bg-white p-3.5 text-left text-zinc-950 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50 h-[440px] [corner-shape:squircle]" aria-label="Reply variants">
      <div className="mb-2 flex items-center justify-end gap-1">
        <button type="button" aria-label="Previous variant" onClick={() => setIndex((value) => (value + VARIANTS.length - 1) % VARIANTS.length)} className="grid size-7 place-items-center rounded-md hover:bg-zinc-100 dark:hover:bg-white/8 transition-[background-color,border-color,transform,opacity] duration-150 active:scale-[.98] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA243E]">
          <ChevronLeft className="size-3.5" />
        </button>
        <span className="min-w-10 text-center font-mono text-xs tabular-nums">{index + 1} / {VARIANTS.length}</span>
        <button type="button" aria-label="Next variant" onClick={() => setIndex((value) => (value + 1) % VARIANTS.length)} className="grid size-7 place-items-center rounded-md hover:bg-zinc-100 dark:hover:bg-white/8 transition-[background-color,border-color,transform,opacity] duration-150 active:scale-[.98] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA243E]">
          <ChevronRight className="size-3.5" />
        </button>
      </div>
      <p key={index} className="min-h-12 text-[13px] leading-5 animate-in fade-in duration-200 motion-reduce:animate-none">{VARIANTS[index]}</p>
    </section>
  );
}
