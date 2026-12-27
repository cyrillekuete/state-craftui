# Action Approval Card

> Human-in-the-loop gate showing exact tool parameters with Approve, Edit and Deny.

- **Slug:** `action-approval-card`
- **Category:** Approvals & Control (`approvals-control`)
- **Docs:** https://statecraft.dev/patterns/action-approval-card
- **Markdown:** https://statecraft.dev/patterns/action-approval-card.md
- **Registry JSON:** https://statecraft.dev/r/action-approval-card.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/action-approval-card.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** motion, lucide-react

## What is Action Approval Card?

Action Approval Card is a free Statecraft pattern in Approvals & Control. Human-in-the-loop gate showing exact tool parameters with Approve, Edit and Deny.

## When to use it

Use Action Approval Card when a person must approve, reject, or roll back an agent action.

## How to install it with shadcn/CLI

Install Action Approval Card with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/action-approval-card.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/action-approval-card.md or call https://statecraft.dev/api/patterns/action-approval-card.

## States

- `idle`
- `running`
- `done`

## Props

- `state`: `"idle" | "running" | "done" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/action-approval-card`.
3. Pass `state` from your agent run (`idle` | `running` | `done`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, LoaderCircle, Mail, Pencil, X } from "lucide-react";

type State = "idle" | "running" | "done" | "error";
type Phase = "pending" | "editing" | "sending" | "sent" | "denied";
type Field = "to" | "subject" | "body";
type Params = Record<Field, string>;

const FIELDS: Field[] = ["to", "subject", "body"];
const INITIAL: Params = {
  to: "team@acme.com",
  subject: "Release 2.4 ships Thursday",
  body: "Changelog attached. Freeze starts at noon.",
};

const button =
  "flex h-8 items-center justify-center gap-1.5 rounded-[10px] px-3 text-xs font-medium transition active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600";
const primary = `${button} bg-rose-600 text-zinc-50 hover:bg-rose-700`;
const secondary = `${button} border border-zinc-200 hover:bg-zinc-50 dark:border-white/[0.1] dark:hover:bg-white/[0.06]`;
const quiet = `${button} text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-white/[0.06]`;

const STATUS: Record<Phase, { label: string; dot: string }> = {
  pending: { label: "Needs approval", dot: "bg-amber-500" },
  editing: { label: "Editing", dot: "bg-amber-500" },
  sending: { label: "Sending", dot: "bg-rose-500 animate-pulse motion-reduce:animate-none" },
  sent: { label: "Sent", dot: "bg-emerald-500" },
  denied: { label: "Denied", dot: "bg-rose-500" },
};

export default function ActionApprovalCard({ state }: { state?: State }) {
  return <ApprovalCard key={state ?? "auto"} state={state} />;
}

function ApprovalCard({ state }: { state?: State }) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>(state === "running" ? "sending" : state === "done" ? "sent" : "pending");
  const [params, setParams] = useState(INITIAL);
  const [draft, setDraft] = useState(INITIAL);
  const [touched, setTouched] = useState(false);
  const firstInput = useRef<HTMLInputElement>(null);
  const edited = FIELDS.some((f) => params[f] !== INITIAL[f]);

  // Demo only: approves itself unless someone points at or focuses the card.
  useEffect(() => {
    if (state !== undefined || touched || phase !== "pending") return;
    const id = setTimeout(() => setPhase("sending"), 3000);
    return () => clearTimeout(id);
  }, [state, touched, phase]);

  useEffect(() => {
    if (phase !== "sending" || state === "running") return;
    const id = setTimeout(() => setPhase("sent"), 1400);
    return () => clearTimeout(id);
  }, [phase, state]);

  useEffect(() => {
    if (phase === "editing") firstInput.current?.focus({ preventScroll: true });
  }, [phase]);

  function save(event: FormEvent) {
    event.preventDefault();
    setParams(draft);
    setPhase("pending");
  }

  return (
    <form
      onSubmit={save}
      onPointerEnter={() => setTouched(true)}
      onFocusCapture={() => setTouched(true)}
      onKeyDown={(e) => {
        if (e.key === "Escape" && phase === "editing") {
          e.stopPropagation();
          setPhase("pending");
        }
      }}
      aria-label="Approve send_email"
      className="w-full max-w-none rounded-2xl border border-zinc-200 bg-white p-3.5 text-zinc-950 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50 [corner-shape:squircle] h-[440px]"
    >
      <header className="flex h-7 items-center gap-2.5">
        <span className="grid size-7 place-items-center rounded-lg bg-zinc-100 text-zinc-600 dark:bg-white/[0.08] dark:text-zinc-300">
          <Mail aria-hidden className="size-3.5" />
        </span>
        <span className="font-mono text-[13px]">send_email</span>
        <span role="status" className="ml-auto flex items-center gap-1.5 text-[11px] text-zinc-600 dark:text-zinc-400">
          <span className={`size-1.5 rounded-full ${STATUS[phase].dot}`} />
          {STATUS[phase].label}
        </span>
      </header>

      <div
        className={`mt-3 rounded-xl border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 transition-opacity dark:border-white/[0.08] dark:bg-[#18181B] ${
          phase === "denied" ? "opacity-60" : ""
        }`}
      >
        {FIELDS.map((field, i) => (
          <label key={field} className="grid h-[30px] grid-cols-[52px_minmax(0,1fr)] items-center text-xs">
            <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">{field}</span>
            {phase === "editing" ? (
              <input
                ref={i === 0 ? firstInput : undefined}
                required
                type={field === "to" ? "email" : "text"}
                value={draft[field]}
                onChange={(e) => setDraft({ ...draft, [field]: e.target.value })}
                className="-ml-1.5 h-6 min-w-0 rounded-md border border-zinc-300 bg-white px-1.5 outline-none focus-visible:border-rose-600 focus-visible:ring-1 focus-visible:ring-rose-600 dark:border-white/[0.14] dark:bg-[#111113]"
              />
            ) : (
              <span title={params[field]} className={`truncate ${phase === "denied" ? "line-through" : ""}`}>
                {params[field]}
              </span>
            )}
          </label>
        ))}
      </div>

      <footer className="relative mt-3 h-8">
        <AnimatePresence initial={false}>
          <motion.div
            key={phase}
            initial={{ opacity: 0, y: reduce ? 0 : 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : -6, pointerEvents: "none" }}
            transition={reduce ? { duration: 0 } : { type: "spring", duration: 0.24, bounce: 0.1 }}
            className="absolute inset-0 flex items-center gap-2"
          >
            {phase === "pending" && (
              <>
                <button type="button" className={primary} onClick={() => setPhase("sending")}>
                  Approve
                </button>
                <button
                  type="button"
                  className={secondary}
                  onClick={() => {
                    setDraft(params);
                    setPhase("editing");
                  }}
                >
                  <Pencil aria-hidden className="size-3" />
                  Edit
                </button>
                {edited && <span className="text-[11px] text-zinc-500 dark:text-zinc-400">Edited</span>}
                <button type="button" className={`${quiet} ml-auto`} onClick={() => setPhase("denied")}>
                  Deny
                </button>
              </>
            )}
            {phase === "editing" && (
              <>
                <button type="submit" className={primary}>
                  Save changes
                </button>
                <button type="button" className={quiet} onClick={() => setPhase("pending")}>
                  Cancel
                </button>
              </>
            )}
            {phase === "sending" && (
              <span className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                <LoaderCircle aria-hidden className="size-3.5 animate-spin text-rose-500 motion-reduce:animate-none" />
                Approved, sending now
              </span>
            )}
            {phase === "sent" && (
              <>
                <Check aria-hidden className="size-3.5 text-emerald-500" strokeWidth={2.5} />
                <span className="text-xs">Delivered to 14 people</span>
                <span className="ml-auto font-mono text-[11px] tabular-nums text-zinc-500 dark:text-zinc-400">1.4s</span>
              </>
            )}
            {phase === "denied" && (
              <>
                <X aria-hidden className="size-3.5 text-rose-500" strokeWidth={2.5} />
                <span className="text-xs">Nothing was sent</span>
                <button type="button" className={`${quiet} ml-auto`} onClick={() => setPhase("pending")}>
                  Reconsider
                </button>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </footer>
    </form>
  );
}
```
