# Smart Agent Composer

> Auto-growing prompt bar with @context file chips, attachment pills, and a Cmd+Enter submit that animates into a sent state.

- **Slug:** `smart-agent-composer`
- **Category:** Prompt & Input (`prompt-input`)
- **Docs:** https://statecraft.dev/patterns/smart-agent-composer
- **Markdown:** https://statecraft.dev/patterns/smart-agent-composer.md
- **Registry JSON:** https://statecraft.dev/r/smart-agent-composer.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/smart-agent-composer.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** motion, lucide-react

## What is Smart Agent Composer?

Smart Agent Composer is a free Statecraft pattern in Prompt & Input. Auto-growing prompt bar with @context file chips, attachment pills, and a Cmd+Enter submit that animates into a sent state.

## When to use it

Use Smart Agent Composer when an AI product needs a clearer prompt, model, command, or context control.

## How to install it with shadcn/CLI

Install Smart Agent Composer with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/smart-agent-composer.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/smart-agent-composer.md or call https://statecraft.dev/api/patterns/smart-agent-composer.

## States

- `idle`
- `running`
- `done`

## Props

- `state`: `"idle" | "running" | "done" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/smart-agent-composer`.
3. Pass `state` from your agent run (`idle` | `running` | `done`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUp, AtSign, Check, FileCode2, LoaderCircle, Paperclip, X } from "lucide-react";

type Phase = "idle" | "running" | "done";
type Chip = { label: string; kind: "context" | "attachment" };
type Sent = { text: string; count: number };

const FILES = ["checkout.ts", "cart.test.ts", "pricing.md"];
const ATTACHMENTS = ["trace.log", "receipt.png", "orders.csv"];
const PROMPT = "Totals drift by a cent. Find out why and add a test.";
const DEFAULT_CHIPS: Chip[] = [
  { label: "checkout.ts", kind: "context" },
  { label: "trace.log", kind: "attachment" },
];
const MENTION = /(^|\s)@([\w.-]*)$/;
const FOCUS =
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#FA243E]";

export default function SmartAgentComposer({
  state,
}: {
  state?: "idle" | "running" | "done" | "error";
}) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("idle");
  const [text, setText] = useState("");
  const [chips, setChips] = useState<Chip[]>([]);
  const [sent, setSent] = useState<Sent | null>(null);
  const [active, setActive] = useState(0);
  const [dismissed, setDismissed] = useState(false);
  const field = useRef<HTMLTextAreaElement>(null);
  const timers = useRef<number[]>([]);

  const spring = reduce
    ? { duration: 0 }
    : { type: "spring" as const, duration: 0.28, bounce: 0.12 };

  function clearTimers() {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  }
  function later(ms: number, fn: () => void) {
    timers.current.push(window.setTimeout(fn, ms));
  }

  function send(value: string, count: number, settle = true) {
    clearTimers();
    setSent({ text: value.trim(), count });
    setText("");
    setChips([]);
    setPhase("running");
    if (settle) later(1100, () => setPhase("done"));
  }

  useEffect(() => {
    clearTimers();
    setActive(0);
    setDismissed(false);
    setSent(null);
    setText("");
    setChips([]);
    setPhase("idle");

    if (state === "running" || state === "done") {
      setSent({ text: PROMPT, count: DEFAULT_CHIPS.length });
      setPhase(state);
    } else if (state) {
      setText(PROMPT);
      setChips(DEFAULT_CHIPS);
    } else {
      const lead = "Totals drift by a cent. Find out why";
      const mention = `${lead} @che`;
      let at = 400;
      for (let i = 1; i <= mention.length; i++) {
        at += i > lead.length + 1 ? 90 : 26;
        later(at, () => setText(mention.slice(0, i)));
      }
      later((at += 650), () => {
        setText(lead);
        setChips(DEFAULT_CHIPS.slice(0, 1));
      });
      for (let i = lead.length + 1; i <= PROMPT.length; i++) {
        later((at += 26), () => setText(PROMPT.slice(0, i)));
      }
      later((at += 250), () => setChips(DEFAULT_CHIPS));
      later((at += 900), () => send(PROMPT, DEFAULT_CHIPS.length));
    }
    return clearTimers;
  }, [state]);

  useLayoutEffect(() => {
    const el = field.current;
    if (!el) return;
    el.style.height = "0px";
    el.style.height = `${Math.min(Math.max(el.scrollHeight, 20), 60)}px`;
  }, [text]);

  const query = dismissed ? null : MENTION.exec(text);
  const matches = query
    ? FILES.filter(
        (file) =>
          file.includes((query[2] ?? "").toLowerCase()) &&
          !chips.some((chip) => chip.label === file),
      )
    : [];
  const menuOpen = matches.length > 0 && phase !== "running";
  const activeIndex = Math.min(active, Math.max(matches.length - 1, 0));
  const canSend = text.trim().length > 0 && phase !== "running";

  function pick(file: string) {
    clearTimers();
    setText((value) => value.replace(MENTION, "$1"));
    setChips((list) => [...list, { label: file, kind: "context" }]);
    setActive(0);
    field.current?.focus();
  }

  function attach() {
    clearTimers();
    const next = ATTACHMENTS.find((name) => !chips.some((chip) => chip.label === name));
    if (next) setChips((list) => [...list, { label: next, kind: "attachment" }]);
  }

  function mention() {
    clearTimers();
    setDismissed(false);
    setActive(0);
    setText((value) =>
      MENTION.test(value) ? value : `${value}${value && !/\s$/.test(value) ? " " : ""}@`,
    );
    field.current?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      if (canSend) send(text, chips.length);
      return;
    }
    if (!menuOpen) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActive((activeIndex + step + matches.length) % matches.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      const file = matches[activeIndex];
      if (file) pick(file);
    } else if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      setDismissed(true);
    }
  }

  return (
    <div className="relative mx-auto flex h-[440px] w-full max-w-none flex-col justify-end gap-2.5 text-left">
      <div className="flex min-h-0 flex-1 flex-col items-end justify-end overflow-hidden px-1" aria-live="polite">
        <AnimatePresence initial={false}>
          {sent && (
            <motion.div
              key={sent.text}
              initial={{ opacity: 0, y: 44, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={spring}
              className="flex max-w-[88%] origin-bottom-right flex-col items-end gap-1"
            >
              <p className="line-clamp-2 rounded-2xl rounded-br-md bg-zinc-900 px-3 py-2 text-[13px] leading-[18px] break-words text-zinc-50 dark:bg-zinc-100 dark:text-zinc-900">
                {sent.text}
              </p>
              <span className="flex h-4 items-center gap-1 text-[11px] text-zinc-500 dark:text-zinc-400">
                {phase === "running" ? (
                  "Sending"
                ) : (
                  <>
                    <Check className="size-3 text-emerald-500" strokeWidth={2.5} />
                    Sent
                    {sent.count > 0 && ` with ${sent.count} ${sent.count === 1 ? "file" : "files"}`}
                  </>
                )}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.ul
            role="listbox"
            aria-label="Add file as context"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={spring}
            className="absolute top-0 left-0 z-10 w-52 rounded-xl border border-zinc-200 bg-white p-1 shadow-lg shadow-zinc-900/8 dark:border-white/10 dark:bg-zinc-900 dark:shadow-black/40 [corner-shape:squircle]"
          >
            {matches.map((file, index) => (
              <li
                key={file}
                role="option"
                aria-selected={index === activeIndex}
                onPointerDown={(event) => event.preventDefault()}
                onPointerEnter={() => setActive(index)}
                onClick={() => pick(file)}
                className={`flex h-7 cursor-pointer items-center gap-2 rounded-lg px-2 text-xs ${
                  index === activeIndex
                    ? "bg-zinc-100 text-zinc-950 dark:bg-white/8 dark:text-zinc-50"
                    : "text-zinc-600 dark:text-zinc-400"
                }`}
              >
                <FileCode2 className="size-3.5 shrink-0" />
                {file}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>

      <div className="group flex min-h-0 flex-1 flex-col rounded-[18px] border border-zinc-200 bg-white p-4 shadow-sm shadow-zinc-900/4 focus-within:border-[#FA243E]/50 focus-within:shadow-[0_0_0_3px_rgba(250,36,62,0.08)] dark:border-white/[0.08] dark:bg-[#111113] dark:focus-within:border-rose-400/50">
        <div className="mb-2 flex h-6 gap-1.5 overflow-x-auto [scrollbar-width:none]">
          <AnimatePresence initial={false}>
            {chips.map((chip) => (
              <motion.span
                key={chip.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={spring}
                className={`flex h-6 shrink-0 items-center gap-1 rounded-lg pr-0.5 pl-1.5 text-[11px] font-medium ${
                  chip.kind === "context"
                    ? "bg-rose-50 text-rose-700 dark:bg-rose-500/12 dark:text-rose-300"
                    : "bg-zinc-100 text-zinc-700 dark:bg-white/8 dark:text-zinc-300"
                }`}
              >
                {chip.kind === "context" ? (
                  <AtSign className="size-3" />
                ) : (
                  <Paperclip className="size-3" />
                )}
                {chip.label}
                <button
                  type="button"
                  aria-label={`Remove ${chip.label}`}
                  onClick={() => {
                    clearTimers();
                    setChips((list) => list.filter((item) => item.label !== chip.label));
                  }}
                  className={`grid size-5 place-items-center rounded-md opacity-60 hover:opacity-100 ${FOCUS}`}
                >
                  <X className="size-3" />
                </button>
              </motion.span>
            ))}
          </AnimatePresence>
          {chips.length === 0 && (
            <span className="flex items-center px-1 text-[11px] text-zinc-500 dark:text-zinc-400">
              Type @ to add a file
            </span>
          )}
        </div>

        <textarea
          ref={field}
          rows={1}
          aria-label="Message the agent"
          value={text}
          placeholder={phase === "idle" ? "Ask the agent to do something" : "Add a follow-up"}
          onPointerDown={clearTimers}
          onChange={(event) => {
            clearTimers();
            setDismissed(false);
            setActive(0);
            setText(event.target.value);
          }}
          onKeyDown={onKeyDown}
          className="block min-h-[180px] w-full flex-1 resize-none bg-transparent px-1 text-[13px] leading-5 text-zinc-950 outline-none placeholder:text-zinc-500 dark:text-zinc-50 dark:placeholder:text-zinc-400"
        />

        <div className="mt-1.5 flex items-center gap-0.5">
          <button
            type="button"
            aria-label="Attach a file"
            onClick={attach}
            className={`grid size-7 place-items-center rounded-lg text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/8 dark:hover:text-zinc-100 ${FOCUS}`}
          >
            <Paperclip className="size-3.5" />
          </button>
          <button
            type="button"
            aria-label="Mention a file"
            onClick={mention}
            className={`grid size-7 place-items-center rounded-lg text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/8 dark:hover:text-zinc-100 ${FOCUS}`}
          >
            <AtSign className="size-3.5" />
          </button>
          <kbd className="mr-2 ml-auto font-mono text-[11px] text-zinc-500 dark:text-zinc-400">⌘↵</kbd>
          <button
            type="button"
            aria-label={phase === "running" ? "Sending" : "Send message"}
            disabled={!canSend}
            onClick={() => send(text, chips.length)}
            className={`grid size-7 place-items-center rounded-[10px] transition-[background-color,color,transform] active:scale-95 ${FOCUS} ${
              canSend
                ? "bg-[#FA243E] text-white shadow-sm shadow-rose-500/20 hover:-translate-y-px hover:bg-rose-700 hover:shadow-md hover:shadow-rose-500/25 motion-reduce:hover:translate-y-0"
                : phase === "done"
                  ? "bg-emerald-500/12 text-emerald-600 dark:text-emerald-400"
                  : "bg-zinc-100 text-zinc-500 dark:bg-white/8 dark:text-zinc-400"
            }`}
          >
            {phase === "running" ? (
              <LoaderCircle className="size-3.5 animate-spin motion-reduce:animate-none" />
            ) : phase === "done" && !canSend ? (
              <Check className="size-3.5" strokeWidth={2.5} />
            ) : (
              <ArrowUp className="size-4" strokeWidth={2.25} />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
```
