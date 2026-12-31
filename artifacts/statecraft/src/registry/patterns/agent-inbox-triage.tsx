"use client";

import { useState } from "react";

type State = "idle" | "running" | "done" | "error";
type Item = { id: string; title: string; group: "Needs review" | "Running" | "Done"; detail: string };

const ITEMS: Item[] = [
  { id: "refund", title: "Refund policy rewrite", group: "Needs review", detail: "3 files changed · waiting on you" },
  { id: "sync", title: "Nightly CRM sync", group: "Running", detail: "Step 2 of 4 · 18s" },
  { id: "notes", title: "Standup notes", group: "Done", detail: "Posted to #team · 2m ago" },
];

export default function AgentInboxTriage({ state }: { state?: State }) {
  const [open, setOpen] = useState<string | null>(state === "done" ? "notes" : "refund");
  const groups = ["Needs review", "Running", "Done"] as const;

  return (
    <section className="flex w-full max-w-none flex-col rounded-[19px] border border-zinc-200 bg-white p-3 text-left text-zinc-950 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50  [corner-shape:squircle]" aria-label="Agent inbox">
      {groups.map((group) => (
        <div key={group} className="mb-2 flex min-h-0 flex-1 flex-col last:mb-0">
          <p className="shrink-0 px-1.5 pb-1 text-[11px] font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">{group}</p>
          {ITEMS.filter((item) => item.group === group).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setOpen(item.id)}
              className={`mb-1 flex w-full flex-1 flex-col justify-center rounded-xl px-2.5 py-2 text-left outline-none focus-visible:outline-2 focus-visible:outline-[#FA243E] ${open === item.id ? "bg-zinc-100 dark:bg-white/[0.08]" : "hover:bg-zinc-50 dark:hover:bg-white/[0.04]"} transition-[background-color,border-color,transform,opacity] duration-150 active:scale-[.98] motion-reduce:transition-none motion-reduce:active:scale-100`}
            >
              <span className="flex items-center gap-2 text-[13px] font-medium">
                <span className={`size-1.5 rounded-full ${group === "Needs review" ? "bg-amber-500" : group === "Running" ? "bg-rose-500" : "bg-emerald-500"}`} />
                {item.title}
              </span>
              {open === item.id && <span className="mt-1 pl-3.5 text-xs text-zinc-500 animate-in fade-in slide-in-from-top-1 duration-150 motion-reduce:animate-none dark:text-zinc-400">{item.detail}</span>}
            </button>
          ))}
        </div>
      ))}
    </section>
  );
}
