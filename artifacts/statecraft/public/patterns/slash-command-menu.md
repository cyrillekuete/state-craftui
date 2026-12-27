# Slash Command & Skill Menu

> Floating /command palette with arrow-key navigation and live filtering.

- **Slug:** `slash-command-menu`
- **Category:** Prompt & Input (`prompt-input`)
- **Docs:** https://statecraft.dev/patterns/slash-command-menu
- **Markdown:** https://statecraft.dev/patterns/slash-command-menu.md
- **Registry JSON:** https://statecraft.dev/r/slash-command-menu.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/slash-command-menu.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** motion, lucide-react

## What is Slash Command & Skill Menu?

Slash Command & Skill Menu is a free Statecraft pattern in Prompt & Input. Floating /command palette with arrow-key navigation and live filtering.

## When to use it

Use Slash Command & Skill Menu when an AI product needs a clearer prompt, model, command, or context control.

## How to install it with shadcn/CLI

Install Slash Command & Skill Menu with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/slash-command-menu.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/slash-command-menu.md or call https://statecraft.dev/api/patterns/slash-command-menu.

## States

- `idle`

## Props

- `state`: `"idle" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/slash-command-menu`.
3. Pass `state` from your agent run (`idle`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Check,
  CornerDownLeft,
  Database,
  FlaskConical,
  GitPullRequest,
  ListChecks,
  Minimize2,
  Newspaper,
  Shapes,
} from "lucide-react";

const COMMANDS = [
  { name: "review", note: "Review the current diff", group: "Commands", Icon: GitPullRequest },
  { name: "plan", note: "Outline before editing", group: "Commands", Icon: ListChecks },
  { name: "test", note: "Run affected tests", group: "Commands", Icon: FlaskConical },
  { name: "compact", note: "Summarize this thread", group: "Commands", Icon: Minimize2 },
  { name: "refactor", note: "Reshape, keep behavior", group: "Skills", Icon: Shapes },
  { name: "release-notes", note: "Draft from commits", group: "Skills", Icon: Newspaper },
  { name: "sql-audit", note: "Find slow queries", group: "Skills", Icon: Database },
];
type Command = (typeof COMMANDS)[number];

export default function SlashCommandMenu({
  state,
}: {
  state?: "idle" | "running" | "done" | "error";
}) {
  const reduce = useReducedMotion();
  const id = useId();
  const [value, setValue] = useState("");
  const [active, setActive] = useState(0);
  const [dismissed, setDismissed] = useState(false);
  const [command, setCommand] = useState<Command | null>(null);
  const [ran, setRan] = useState<string | null>(null);
  const list = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const timers = useRef<number[]>([]);

  const spring = reduce
    ? { duration: 0 }
    : { type: "spring" as const, duration: 0.26, bounce: 0.1 };

  function clearTimers() {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
  }

  useEffect(() => {
    clearTimers();
    setValue(state ? "/" : "");
    setActive(0);
    setDismissed(false);
    setCommand(null);
    setRan(null);
    if (!state) {
      const steps: [number, () => void][] = [
        [500, () => setValue("/")],
        [1000, () => setActive(1)],
        [1250, () => setActive(2)],
        [
          1900,
          () => {
            setValue("/r");
            setActive(0);
          },
        ],
        [2050, () => setValue("/re")],
        [2700, () => setActive(1)],
        [
          3400,
          () => {
            setCommand(COMMANDS.find((item) => item.name === "refactor") ?? null);
            setValue("");
          },
        ],
      ];
      timers.current = steps.map(([ms, run]) => window.setTimeout(run, ms));
    }
    return clearTimers;
  }, [state]);

  const open = !command && !dismissed && value.startsWith("/");
  const search = value.slice(1).trim().toLowerCase();
  const matches = open ? COMMANDS.filter((item) => item.name.includes(search)) : [];

  // Keep the active row visible by scrolling the list only, never the page.
  useEffect(() => {
    const box = list.current;
    const row = box?.querySelector<HTMLElement>("[aria-selected=true]");
    if (!box || !row) return;
    if (active === 0) box.scrollTop = 0;
    else if (row.offsetTop < box.scrollTop) box.scrollTop = row.offsetTop - 4;
    else if (row.offsetTop + row.offsetHeight > box.scrollTop + box.clientHeight)
      box.scrollTop = row.offsetTop + row.offsetHeight - box.clientHeight + 4;
  }, [active, value]);

  function choose(item: Command) {
    clearTimers();
    setCommand(item);
    setValue("");
    setActive(0);
    setRan(null);
    input.current?.focus();
  }

  function run() {
    clearTimers();
    if (!command && !value.trim()) return;
    setRan(`${command ? `/${command.name} ` : ""}${value.trim()}`.trim());
    setCommand(null);
    setValue("");
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    clearTimers();
    if (open && matches.length && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActive((index) => (index + step + matches.length) % matches.length);
    } else if (event.key === "Enter" || (event.key === "Tab" && open && matches.length)) {
      event.preventDefault();
      const item = matches[active];
      if (item) choose(item);
      else if (!open) run();
    } else if (open && event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      setDismissed(true);
    } else if (event.key === "Backspace" && command && !value) {
      event.preventDefault();
      setCommand(null);
      setValue("/");
    }
  }

  return (
    <div className="mx-auto flex h-[440px] w-full max-w-none flex-col gap-2 text-left text-zinc-950 dark:text-zinc-50">
      <div className="relative min-h-0 flex-1">
        <AnimatePresence initial={false}>
          {open ? (
            <motion.div
              key="menu"
              initial={{ opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.98 }}
              transition={spring}
              className="absolute inset-x-0 bottom-0 flex max-h-full origin-bottom flex-col overflow-hidden rounded-[18px] border border-zinc-200 bg-white shadow-lg shadow-zinc-900/6 dark:border-white/[0.08] dark:bg-[#111113] dark:shadow-black/30 [corner-shape:squircle]"
            >
              <div
                ref={list}
                id={`${id}-list`}
                role="listbox"
                aria-label="Commands and skills"
                className="relative min-h-0 overflow-y-auto p-1.5 [scrollbar-width:none]"
              >
                {matches.map((item, index) => (
                  <div key={item.name} role="presentation">
                    {matches[index - 1]?.group !== item.group && (
                      <div role="presentation" className="px-2 pt-1 pb-1 text-[11px] text-zinc-500 dark:text-zinc-400">
                        {item.group}
                      </div>
                    )}
                    <div
                      id={`${id}-${item.name}`}
                      role="option"
                      aria-selected={index === active}
                      onPointerDown={(event) => event.preventDefault()}
                      onPointerMove={() => {
                        if (index !== active) setActive(index);
                      }}
                      onClick={() => choose(item)}
                      className={`flex h-8 cursor-pointer items-center gap-2 rounded-[10px] px-2 text-xs ${
                        index === active ? "bg-zinc-100 dark:bg-white/8" : "hover:bg-zinc-50 dark:hover:bg-white/5"
                      }`}
                    >
                      <item.Icon className="size-3.5 shrink-0 text-zinc-500 dark:text-zinc-400" />
                      <span className="shrink-0 font-medium">/{item.name}</span>
                      <span className="truncate text-zinc-500 dark:text-zinc-400">{item.note}</span>
                      {index === active && (
                        <CornerDownLeft className="ml-auto size-3 shrink-0 text-zinc-500 dark:text-zinc-400" />
                      )}
                    </div>
                  </div>
                ))}
                {matches.length === 0 && (
                  <div className="px-2 py-5 text-center text-xs text-zinc-500 dark:text-zinc-400">
                    No command matches “{value}”
                  </div>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.15 }}
              aria-live="polite"
              className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-6 text-center text-xs text-zinc-500 dark:text-zinc-400"
            >
              {command ? (
                <>
                  <span className="grid size-9 place-items-center rounded-xl border border-zinc-200 bg-white dark:border-white/10 dark:bg-white/5">
                    <command.Icon className="size-4 text-zinc-800 dark:text-zinc-100" />
                  </span>
                  <span>{command.note}. Press Enter to run.</span>
                </>
              ) : ran ? (
                <span className="flex max-w-full items-center gap-1.5">
                  <Check className="size-3.5 shrink-0 text-emerald-500" strokeWidth={2.5} />
                  <span className="truncate">Started {ran}</span>
                </span>
              ) : (
                <span>Type / to see commands and skills</span>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex h-11 shrink-0 items-center gap-2 rounded-[14px] border border-zinc-200 bg-white px-3 shadow-sm shadow-zinc-900/4 transition-colors focus-within:border-[#FA243E] dark:border-white/[0.08] dark:bg-[#111113] dark:focus-within:border-rose-500">
        <AnimatePresence initial={false}>
          {command && (
            <motion.span
              key={command.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={spring}
              className="shrink-0 rounded-lg bg-rose-50 px-2 py-1 text-xs font-medium text-rose-700 dark:bg-rose-500/12 dark:text-rose-300"
            >
              /{command.name}
            </motion.span>
          )}
        </AnimatePresence>
        <input
          ref={input}
          role="combobox"
          aria-label="Message or command"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-autocomplete="list"
          aria-activedescendant={matches[active] ? `${id}-${matches[active].name}` : undefined}
          autoComplete="off"
          spellCheck={false}
          value={value}
          placeholder={command ? "Add details" : "Message or /command"}
          onChange={(event) => {
            clearTimers();
            setDismissed(false);
            setActive(0);
            setRan(null);
            setValue(event.target.value);
          }}
          onKeyDown={onKeyDown}
          className="h-full min-w-0 flex-1 bg-transparent text-[13px] outline-none placeholder:text-zinc-500 dark:placeholder:text-zinc-400"
        />
        <button
          type="button"
          aria-label="Run"
          disabled={open || (!command && !value.trim())}
          onClick={run}
          className="grid size-7 shrink-0 place-items-center rounded-[10px] bg-[#FA243E] text-white shadow-sm shadow-rose-500/20 transition-[opacity,background-color,transform,box-shadow] outline-none hover:-translate-y-px hover:bg-rose-700 hover:shadow-md hover:shadow-rose-500/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA243E] active:scale-95 motion-reduce:transition-none motion-reduce:hover:translate-y-0 disabled:bg-zinc-100 disabled:text-zinc-500 disabled:shadow-none dark:disabled:bg-white/8 dark:disabled:text-zinc-400"
        >
          <CornerDownLeft className="size-3.5" />
        </button>
      </div>
    </div>
  );
}
```
