"use client";

import { useEffect, useState } from "react";
import { FileText } from "lucide-react";

type State = "idle" | "running" | "done" | "error";
type Stage = "Queued" | "Chunking" | "Embedding" | "Synced";

const FILES = [
  { name: "pricing-q4.pdf", chunks: 48 },
  { name: "api-spec.md", chunks: 22 },
  { name: "brand-guide.pdf", chunks: 36 },
];
const STAGES: Stage[] = ["Queued", "Chunking", "Embedding", "Synced"];

export default function KnowledgeBaseIndexing({ state }: { state?: State }) {
  const [tick, setTick] = useState(state === "done" ? 12 : state === "idle" ? 0 : 1);

  useEffect(() => {
    if (state === "idle") {
      setTick(0);
      return;
    }
    if (state === "done") {
      setTick(12);
      return;
    }
    setTick(state === "running" ? 1 : 0);
    const timer = window.setInterval(() => {
      setTick((value) => {
        if (value >= 12) {
          if (state === "running") return 1;
          window.clearInterval(timer);
          return 12;
        }
        return value + 1;
      });
    }, 420);
    return () => window.clearInterval(timer);
  }, [state]);

  const stageOf = (index: number): Stage => {
    const start = index * 4;
    if (tick <= start) return "Queued";
    if (tick >= start + 4) return "Synced";
    return STAGES[Math.min(3, tick - start)] ?? "Queued";
  };

  return (
    <section className="flex w-full max-w-none flex-col rounded-[19px] border border-zinc-200 bg-white p-3.5 text-left text-zinc-950 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50  [corner-shape:squircle]" aria-label="Knowledge base indexing">
      <header className="mb-3 flex shrink-0 items-center justify-between">
        <div>
          <p className="text-[13px] font-semibold">Knowledge base</p>
          <p className="text-[11px] text-zinc-500 dark:text-zinc-400">Indexing 3 sources</p>
        </div>
        <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
          {FILES.filter((_, index) => stageOf(index) === "Synced").length}/3
        </span>
      </header>
      <ul className="flex min-h-0 flex-1 flex-col justify-between gap-2">
        {FILES.map((file, index) => {
          const stage = stageOf(index);
          const tone =
            stage === "Synced"
              ? "text-emerald-600 dark:text-emerald-400"
              : stage === "Queued"
                ? "text-zinc-500 dark:text-zinc-400"
                : "text-rose-600 dark:text-rose-400";
          return (
            <li key={file.name} className="flex min-h-11 flex-1 items-center gap-2.5 rounded-xl border border-zinc-200 px-2.5 dark:border-white/[0.08]">
              <FileText className="size-3.5 shrink-0 text-zinc-500" />
              <span className="min-w-0 flex-1 truncate text-[13px]">{file.name}</span>
              <span className={`font-mono text-[11px] tabular-nums transition-colors duration-200 motion-reduce:transition-none ${tone}`}>
                {stage === "Synced" ? `${file.chunks} chunks` : stage}
              </span>
            </li>
          );
        })}
      </ul>
      {tick === 0 && (
        <button type="button" onClick={() => setTick(1)} className="mt-3 h-8 rounded-lg bg-[#FA243E] px-3 text-xs font-medium text-white outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#FA243E] transition-[background-color,border-color,transform,opacity] duration-150 active:scale-[.98] motion-reduce:transition-none motion-reduce:active:scale-100">
          Start indexing
        </button>
      )}
    </section>
  );
}
