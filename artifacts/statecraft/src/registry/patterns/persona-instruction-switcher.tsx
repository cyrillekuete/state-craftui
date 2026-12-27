"use client";

import { useState } from "react";

type State = "idle" | "running" | "done" | "error";
type Persona = "Concise" | "Code Reviewer" | "Design Critic";

const PERSONAS: Record<Persona, { rules: string; preview: string }> = {
  Concise: { rules: "Answer in 3 short bullets. Skip preamble.", preview: "Ship Friday. Keep 3 steps. Recheck activation." },
  "Code Reviewer": { rules: "Flag risk, missing tests, and API drift. Cite files.", preview: "checkout.ts: totals drift by 1¢. Add a rounding test." },
  "Design Critic": { rules: "Judge hierarchy, contrast, and empty states first.", preview: "The CTA competes with the filter pills. Raise contrast." },
};

export default function PersonaInstructionSwitcher({ state: _state }: { state?: State }) {
  const [persona, setPersona] = useState<Persona>("Concise");
  const current = PERSONAS[persona];

  return (
    <section className="w-full max-w-none rounded-2xl border border-zinc-200 bg-white p-3.5 text-left text-zinc-950 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50 h-[440px] [corner-shape:squircle]" aria-label="Persona switcher">
      <div className="grid grid-cols-3 rounded-xl border border-zinc-200 bg-zinc-50 p-1 dark:border-white/[0.08] dark:bg-[#18181B]" role="group" aria-label="Persona">
        {(Object.keys(PERSONAS) as Persona[]).map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={persona === item}
            onClick={() => setPersona(item)}
            className="rounded-lg px-1.5 py-2 text-[11px] font-medium text-zinc-500 outline-none transition-colors aria-pressed:bg-white aria-pressed:text-zinc-950 aria-pressed:shadow-sm focus-visible:outline-2 focus-visible:outline-[#FA243E] dark:text-zinc-400 dark:aria-pressed:bg-[#111113] dark:aria-pressed:text-zinc-50 active:scale-[.98] motion-reduce:active:scale-100"
          >
            {item}
          </button>
        ))}
      </div>
      <div className="mt-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3 dark:border-white/[0.08] dark:bg-[#18181B]">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">System rules</p>
          <span className="rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-medium text-rose-700 dark:bg-rose-500/12 dark:text-rose-300">{persona}</span>
        </div>
        <p className="mt-2 min-h-10 text-[13px] leading-5">{current.rules}</p>
      </div>
      <p className="mt-3 min-h-10 text-[13px] leading-5 text-zinc-600 dark:text-zinc-300">{current.preview}</p>
    </section>
  );
}
