"use client";

import { useState } from "react";
import { FileCode2, Globe, Pin, X } from "lucide-react";

type State = "idle" | "running" | "done" | "error";
type PinItem = { id: string; label: string; kind: "file" | "url" | "entity"; tokens: string };

const INITIAL: PinItem[] = [
  { id: "checkout", label: "checkout.ts", kind: "file", tokens: "+1.2k tok" },
  { id: "docs", label: "docs/pricing", kind: "url", tokens: "+0.8k tok" },
  { id: "acme", label: "Acme Corp", kind: "entity", tokens: "+0.3k tok" },
];

export default function ContextPinningRail({ state }: { state?: State }) {
  const [pins, setPins] = useState(state === "done" ? INITIAL.slice(0, 1) : INITIAL);
  const [hover, setHover] = useState<string | null>(null);

  return (
    <section className="w-full max-w-none rounded-2xl border border-zinc-200 bg-white p-3.5 text-left text-zinc-950 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50 h-[440px] [corner-shape:squircle]" aria-label="Pinned context rail">
      <div className="mb-2 flex items-center justify-between">
        <p className="flex items-center gap-1.5 text-[13px] font-semibold">
          <Pin className="size-3.5 text-[#FA243E]" /> Session pins
        </p>
        <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">{pins.length} pinned</span>
      </div>
      <div className="flex min-h-12 gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
        {pins.map((pin) => (
          <div
            key={pin.id}
            onMouseEnter={() => setHover(pin.id)}
            onMouseLeave={() => setHover(null)}
            className="flex h-10 shrink-0 items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-2.5 animate-in fade-in zoom-in-95 duration-150 motion-reduce:animate-none dark:border-white/[0.08] dark:bg-[#18181B]"
          >
            {pin.kind === "file" ? <FileCode2 className="size-3.5" /> : pin.kind === "url" ? <Globe className="size-3.5" /> : <span className="grid size-3.5 place-items-center rounded-full bg-zinc-300 text-[8px] dark:bg-zinc-600">E</span>}
            <span className="text-xs font-medium">{pin.label}</span>
            <span className="w-[58px] text-right font-mono text-[10px] tabular-nums text-zinc-500 dark:text-zinc-400">
              {hover === pin.id ? pin.tokens : ""}
            </span>
            <button
              type="button"
              aria-label={`Unpin ${pin.label}`}
              onClick={() => setPins((list) => list.filter((item) => item.id !== pin.id))}
              className="grid size-6 place-items-center rounded-md text-zinc-500 outline-none hover:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-[#FA243E] dark:hover:bg-white/10 transition-[background-color,border-color,transform,opacity] duration-150 active:scale-[.98] motion-reduce:transition-none motion-reduce:active:scale-100"
            >
              <X className="size-3" />
            </button>
          </div>
        ))}
        {pins.length === 0 && <p className="flex h-10 items-center text-xs text-zinc-500">No pins attached.</p>}
      </div>
      {pins.length < INITIAL.length && (
        <button type="button" onClick={() => setPins(INITIAL)} className="mt-3 h-8 rounded-lg border border-zinc-200 px-3 text-xs font-medium outline-none hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-[#FA243E] dark:border-white/[0.1] dark:hover:bg-white/[0.06] transition-[background-color,border-color,transform,opacity] duration-150 active:scale-[.98] motion-reduce:transition-none motion-reduce:active:scale-100">
          Restore pins
        </button>
      )}
    </section>
  );
}
