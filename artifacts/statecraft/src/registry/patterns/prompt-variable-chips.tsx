"use client";

import { useState } from "react";

type State = "idle" | "running" | "done" | "error";

export default function PromptVariableChips({ state }: { state?: State }) {
  const [doc, setDoc] = useState(state === "done" ? "pricing-q4.pdf" : "doc");
  const [audience, setAudience] = useState(state === "done" ? "execs" : "audience");
  const [count, setCount] = useState(state === "done" ? "3 bullets" : "3 bullets");
  const [editing, setEditing] = useState<"doc" | "audience" | "count" | null>(null);

  const chip = (key: "doc" | "audience" | "count", value: string, setValue: (next: string) => void) =>
    editing === key ? (
      <input
        autoFocus
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onBlur={() => setEditing(null)}
        onKeyDown={(event) => event.key === "Enter" && setEditing(null)}
        aria-label={`Edit ${key}`}
        className="mx-0.5 inline-block h-6 w-24 rounded-md border border-[#2563EB] bg-white px-1.5 text-[12px] outline-none dark:bg-[#111113]"
      />
    ) : (
      <button type="button" onClick={() => setEditing(key)} className="mx-0.5 inline-flex h-6 items-center rounded-md bg-blue-50 px-1.5 text-[12px] font-medium text-blue-700 dark:bg-blue-500/12 dark:text-blue-300">
        {value}
      </button>
    );

  return (
    <section className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-3.5 text-left text-zinc-950 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50" aria-label="Prompt variables">
      <p className="text-[13px] leading-7">
        Summarize {chip("doc", doc, setDoc)} for {chip("audience", audience, setAudience)} in {chip("count", count, setCount)}.
      </p>
      <p className="mt-2 text-[11px] text-zinc-500">Click a chip to edit the slot.</p>
    </section>
  );
}
