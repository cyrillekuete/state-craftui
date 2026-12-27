"use client";

import { useState } from "react";

type State = "idle" | "running" | "done" | "error";

const STEPS = [
  { q: "Which environment should I update?", options: ["Staging", "Production"] },
  { q: "Notify the on-call channel?", options: ["Yes, ping #ops", "No, stay quiet"] },
];

export default function ClarifyingQuestionCard({ state }: { state?: State }) {
  const [step, setStep] = useState(state === "done" ? 2 : 0);
  const [answers, setAnswers] = useState<string[]>(state === "done" ? ["Staging", "Yes, ping #ops"] : []);

  const choose = (option: string) => {
    const next = [...answers, option];
    setAnswers(next);
    setStep(next.length);
  };

  return (
    <section className="w-full max-w-none rounded-2xl border border-zinc-200 bg-white p-3.5 text-left text-zinc-950 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50 h-[440px] [corner-shape:squircle]" aria-label="Clarifying question">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-[13px] font-semibold">Need a detail</p>
        <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">{Math.min(step + 1, 2)} / 2</span>
      </div>
      {step < 2 ? (
        <>
          <p key={step} className="min-h-10 text-[13px] leading-5 animate-in fade-in slide-in-from-bottom-1 duration-200 motion-reduce:animate-none">{STEPS[step]?.q}</p>
          <div className="mt-3 grid gap-2">
            {STEPS[step]?.options.map((option) => (
              <button key={option} type="button" onClick={() => choose(option)} className="h-9 rounded-xl border border-zinc-200 px-3 text-left text-xs font-medium outline-none hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-[#FA243E] dark:border-white/[0.1] dark:hover:bg-white/[0.06] transition-[background-color,border-color,transform,opacity] duration-150 active:scale-[.98] motion-reduce:transition-none motion-reduce:active:scale-100">
                {option}
              </button>
            ))}
          </div>
          <button type="button" onClick={() => setStep(2)} className="mt-3 text-xs text-zinc-500 outline-none hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-[#FA243E] dark:hover:text-zinc-50 transition-[background-color,border-color,transform,opacity] duration-150 active:scale-[.98] motion-reduce:transition-none motion-reduce:active:scale-100">
            Skip
          </button>
        </>
      ) : (
        <div>
          <p className="text-[13px] leading-5 animate-in fade-in slide-in-from-bottom-1 duration-200 motion-reduce:animate-none">Thanks. I’ll apply {answers[0] ?? "the default"} and {answers[1] ? answers[1].toLowerCase() : "continue"}.</p>
          <button type="button" onClick={() => { setStep(0); setAnswers([]); }} className="mt-3 h-8 rounded-lg border border-zinc-200 px-3 text-xs font-medium dark:border-white/[0.1] transition-[background-color,border-color,transform,opacity] duration-150 active:scale-[.98] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA243E]">
            Ask again
          </button>
        </div>
      )}
    </section>
  );
}
