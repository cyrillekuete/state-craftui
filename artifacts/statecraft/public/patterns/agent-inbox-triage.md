# Agent Inbox & Triage List

> Asynchronous queue of background runs grouped by Needs review, Running and Done with status dots and one-click inspect.

- **Slug:** `agent-inbox-triage`
- **Category:** Multi-Agent & Artifacts (`multi-agent-artifacts`)
- **Docs:** https://statecraft.dev/patterns/agent-inbox-triage
- **Markdown:** https://statecraft.dev/patterns/agent-inbox-triage.md
- **Registry JSON:** https://statecraft.dev/r/agent-inbox-triage.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/agent-inbox-triage.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** none

## What is Agent Inbox & Triage List?

Agent Inbox & Triage List is a free Statecraft pattern in Multi-Agent & Artifacts. Asynchronous queue of background runs grouped by Needs review, Running and Done with status dots and one-click inspect.

## When to use it

Use Agent Inbox & Triage List when several agents, traces, artifacts, or spend signals need a compact status view.

## How to install it with shadcn/CLI

Install Agent Inbox & Triage List with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/agent-inbox-triage.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/agent-inbox-triage.md or call https://statecraft.dev/api/patterns/agent-inbox-triage.

## States

- `idle`
- `running`
- `done`

## Props

- `state`: `"idle" | "running" | "done" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/agent-inbox-triage`.
3. Pass `state` from your agent run (`idle` | `running` | `done`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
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
```
