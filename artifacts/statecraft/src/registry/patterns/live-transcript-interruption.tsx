"use client";

import { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";

const reply = "That works. I’ll make sure the release notes include the onboarding changes, and I can also prepare a short customer update for the launch.".split(" ");
const CUT = 13; // words spoken before the barge-in
const END = CUT + 6;
const enter = "animate-in fade-in slide-in-from-bottom-2 duration-500 ease-[cubic-bezier(.34,1.4,.64,1)] motion-reduce:animate-none";

function Line({ time, who, tone = "text-muted-foreground", children }: { time: string; who: string; tone?: string; children: React.ReactNode }) {
  return <div className={`flex gap-3 ${enter}`}><time className="w-10 shrink-0 pt-0.5 font-mono text-[11px] tabular-nums text-muted-foreground">{time}</time><div className="min-w-0"><p className={`text-xs font-medium ${tone}`}>{who}</p><p className="mt-1 text-sm leading-6">{children}</p></div></div>;
}

export default function LiveTranscriptInterruption({ state }: { state?: "idle" | "running" | "done" }) {
  const first = state === "done" ? END : 0;
  const [step, setStep] = useState(first);
  useEffect(() => setStep(first), [first]);
  useEffect(() => {
    if (state === "idle" || step >= END) return;
    const id = window.setTimeout(() => setStep((s) => s + 1), step === CUT ? 450 : 170);
    return () => window.clearTimeout(id);
  }, [step, state]);
  const cut = step > CUT;
  const live = step < END && state !== "idle";

  return <section className="w-full max-w-none rounded-3xl border bg-card p-5 text-card-foreground shadow-sm [corner-shape:squircle] sm:p-6 h-[440px]" aria-label="Live transcript demo">
    <header className="flex items-center justify-between border-b pb-4"><p className="text-sm font-semibold">Product planning</p><span className="flex items-center gap-2 text-xs text-muted-foreground"><span className="relative flex size-2">{live && <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500 motion-reduce:hidden" />}<span className={`relative size-2 rounded-full transition-colors ${live ? "bg-emerald-500" : "bg-border"}`} /></span>{live ? "Live" : state === "idle" ? "Waiting" : "Captured"}</span></header>
    {/* Fixed height, so arriving captions never push the footer. */}
    <div className="h-[18.5rem] space-y-5 overflow-y-auto py-5" aria-live="polite" aria-busy={live}>
      <Line time="00:14" who="Maya">We can ship the updated flow on Thursday.</Line>
      {step > 0 && <Line time="00:18" who="Assistant">
        {reply.map((word, i) => <span key={i} className={`transition-all duration-500 motion-reduce:transition-none ${i >= step && !cut ? "opacity-0" : cut && i >= CUT ? "text-muted-foreground line-through opacity-40" : "opacity-100"}`}>{word} </span>)}
        {cut && <span className="inline-block rounded-full bg-rose-500/10 px-2 text-[11px] font-medium text-rose-600 animate-in zoom-in-50 fade-in motion-reduce:animate-none dark:text-rose-400">Interrupted</span>}
      </Line>}
      {cut && <Line time="00:21" who="You" tone="text-rose-600 dark:text-rose-400">Wait, can we move it to Friday?</Line>}
    </div>
    <footer className="flex items-center justify-between border-t pt-4">
      <span className="flex items-center gap-2 text-xs text-muted-foreground"><span className="flex h-4 items-center gap-0.5" aria-hidden>{[0, 1, 2, 3].map((i) => <span key={i} className={`w-0.5 rounded-full transition-all duration-300 ${live ? "h-4 animate-pulse motion-reduce:animate-none" : "h-1"} ${cut ? "bg-rose-500" : "bg-emerald-500"}`} style={{ animationDelay: `${i * 160}ms` }} />)}</span>{!live ? "Mic idle" : cut ? "You’re speaking" : "Assistant speaking"}</span>
      <button type="button" onClick={() => setStep(state === "idle" ? END : 0)} className="group inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition hover:bg-well active:scale-95"><RotateCcw className="size-3.5 transition-transform duration-500 group-active:-rotate-180" />Replay</button>
    </footer>
  </section>;
}
