"use client";

import { useState } from "react";
import { ThumbsDown, ThumbsUp } from "lucide-react";

type State = "idle" | "running" | "done" | "error";

const REASONS = ["Hallucination", "Too long", "Wrong tool", "Great UX"];

export default function FeedbackEvalDrawer({ state }: { state?: State }) {
  const [vote, setVote] = useState<"up" | "down" | null>(state === "done" ? "down" : null);
  const [reason, setReason] = useState<string | null>(state === "done" ? "Too long" : null);

  return (
    <section className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-3.5 text-left text-zinc-950 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50" aria-label="Feedback drawer">
      <p className="text-[13px] leading-5">The rollout can start Friday if QA signs off Thursday afternoon.</p>
      <div className="mt-3 flex gap-2">
        <button type="button" aria-pressed={vote === "up"} onClick={() => { setVote("up"); setReason(null); }} className="grid size-8 place-items-center rounded-lg border border-zinc-200 aria-pressed:border-emerald-500 dark:border-white/[0.1]">
          <ThumbsUp className="size-3.5" />
        </button>
        <button type="button" aria-pressed={vote === "down"} onClick={() => { setVote("down"); setReason(null); }} className="grid size-8 place-items-center rounded-lg border border-zinc-200 aria-pressed:border-rose-500 dark:border-white/[0.1]">
          <ThumbsDown className="size-3.5" />
        </button>
      </div>
      {vote && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {REASONS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setReason(item)}
              className={`h-7 rounded-full border px-2.5 text-[11px] ${reason === item ? "border-[#2563EB] bg-blue-50 dark:bg-blue-500/12" : "border-zinc-200 dark:border-white/[0.1]"}`}
            >
              {item}
            </button>
          ))}
        </div>
      )}
      {reason && <p className="mt-2 text-xs text-zinc-500">Saved · {reason}</p>}
    </section>
  );
}
