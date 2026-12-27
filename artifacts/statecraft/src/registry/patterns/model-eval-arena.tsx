"use client";

import { useEffect, useState } from "react";

type State = "idle" | "running" | "done" | "error";

const LEFT = "Ship Friday after QA signs off.";
const RIGHT = "Friday is viable if support coverage holds through Monday.";

export default function ModelEvalArena({ state }: { state?: State }) {
  const [left, setLeft] = useState(state === "done" ? LEFT.length : 0);
  const [right, setRight] = useState(state === "done" ? RIGHT.length : 0);
  const [winner, setWinner] = useState<"A" | "B" | null>(null);

  useEffect(() => {
    setWinner(null);
    if (state === "idle") {
      setLeft(0);
      setRight(0);
      return;
    }
    if (state === "done") {
      setLeft(LEFT.length);
      setRight(RIGHT.length);
      return;
    }
    setLeft(0);
    setRight(0);
    const a = window.setInterval(() => setLeft((n) => Math.min(LEFT.length, n + 2)), 40);
    const b = window.setInterval(() => setRight((n) => Math.min(RIGHT.length, n + 1)), 50);
    return () => {
      window.clearInterval(a);
      window.clearInterval(b);
    };
  }, [state]);

  const pane = (label: "A" | "B", text: string, shown: number, latency: string, cost: string) => (
    <div className={`rounded-xl border p-2.5 ${winner === label ? "border-[#FA243E]" : "border-zinc-200 dark:border-white/[0.08]"} rounded-2xl border border-zinc-200 bg-white p-4 dark:border-white/[0.08] dark:bg-[#111113]`}>
      <div className="mb-2 flex items-center justify-between text-[11px]">
        <span className="font-medium">Model {label}</span>
        <span className="font-mono tabular-nums text-zinc-500">{latency} · {cost}</span>
      </div>
      <p className="min-h-12 text-[12px] leading-5">{text.slice(0, shown) || "Waiting…"}</p>
      <button type="button" onClick={() => setWinner(label)} className="mt-2 h-7 rounded-lg border border-zinc-200 px-2 text-[11px] font-medium dark:border-white/[0.1] transition-[background-color,border-color,transform,opacity] duration-150 active:scale-[.98] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA243E]">
        Pick winner
      </button>
    </div>
  );

  return (
    <section className="grid w-full max-w-none grid-cols-2 gap-2 text-left text-zinc-950 dark:text-zinc-50 h-[440px] [corner-shape:squircle]" aria-label="Model eval arena">
      {pane("A", LEFT, left, "0.8s", "$0.01")}
      {pane("B", RIGHT, right, "1.9s", "$0.03")}
    </section>
  );
}
