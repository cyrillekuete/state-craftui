"use client";

import { useState } from "react";
import { FileSearch, PenLine, Sparkles, Wrench } from "lucide-react";

type State = "idle" | "running" | "done" | "error";

const PROMPTS = [
  { icon: FileSearch, label: "Summarize a spec", text: "Summarize the Q4 pricing spec in 5 bullets." },
  { icon: Wrench, label: "Debug a failure", text: "Find why checkout totals drift by a cent." },
  { icon: PenLine, label: "Rewrite a note", text: "Rewrite this launch note for customers." },
  { icon: Sparkles, label: "Plan a rollout", text: "Draft a Friday rollout plan with owners." },
];

export default function AiOnboardingSuggestions({ state }: { state?: State }) {
  const [value, setValue] = useState(state === "done" ? PROMPTS[0].text : "");

  return (
    <section className="w-full max-w-none text-left text-zinc-950 dark:text-zinc-50 h-[440px] [corner-shape:squircle] rounded-2xl border border-zinc-200 bg-white p-4 dark:border-white/[0.08] dark:bg-[#111113]" aria-label="Onboarding suggestions">
      <div className="grid grid-cols-2 gap-2">
        {PROMPTS.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => setValue(item.text)}
            className="flex h-[72px] flex-col items-start justify-between rounded-xl border border-zinc-200 bg-white p-2.5 text-left outline-none hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-[#FA243E] dark:border-white/[0.08] dark:bg-[#111113] dark:hover:bg-[#18181B] transition-[background-color,border-color,transform,opacity] duration-150 active:scale-[.98] motion-reduce:transition-none motion-reduce:active:scale-100"
          >
            <item.icon className="size-3.5 text-[#FA243E]" />
            <span className="text-[12px] font-medium">{item.label}</span>
          </button>
        ))}
      </div>
      <div className="mt-2 min-h-10 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-[13px] dark:border-white/[0.08] dark:bg-[#111113]">
        <span key={value || "empty"} className="animate-in fade-in slide-in-from-bottom-1 duration-200 motion-reduce:animate-none">
          {value || <span className="text-zinc-400">Pick a starter prompt</span>}
        </span>
      </div>
    </section>
  );
}
