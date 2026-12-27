# Autonomy Level Switcher

> Segmented control for Ask every time, Safe auto and Full auto with risk-level helper text.

- **Slug:** `autonomy-level-switcher`
- **Category:** Approvals & Control (`approvals-control`)
- **Docs:** https://statecraft.dev/patterns/autonomy-level-switcher
- **Markdown:** https://statecraft.dev/patterns/autonomy-level-switcher.md
- **Registry JSON:** https://statecraft.dev/r/autonomy-level-switcher.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/autonomy-level-switcher.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** motion, lucide-react

## What is Autonomy Level Switcher?

Autonomy Level Switcher is a free Statecraft pattern in Approvals & Control. Segmented control for Ask every time, Safe auto and Full auto with risk-level helper text.

## When to use it

Use Autonomy Level Switcher when a person must approve, reject, or roll back an agent action.

## How to install it with shadcn/CLI

Install Autonomy Level Switcher with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/autonomy-level-switcher.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/autonomy-level-switcher.md or call https://statecraft.dev/api/patterns/autonomy-level-switcher.

## States

- `idle`

## Props

- `state`: `"idle" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/autonomy-level-switcher`.
3. Pass `state` from your agent run (`idle`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Check, Hand } from "lucide-react";

type State = "idle" | "running" | "done" | "error";

const LEVELS = [
  {
    label: "Ask every time",
    risk: "Low risk",
    help: "The agent stops before every tool call and waits for your answer.",
    bar: "bg-emerald-500",
    auto: [false, false, false],
  },
  {
    label: "Safe auto",
    risk: "Medium risk",
    help: "Reversible work runs by itself. Anything that leaves the workspace asks.",
    bar: "bg-amber-500",
    auto: [true, true, false],
  },
  {
    label: "Full auto",
    risk: "High risk",
    help: "Everything runs without asking, including commands you can't undo.",
    bar: "bg-rose-500",
    auto: [true, true, true],
  },
];
const ABILITIES = ["Read files", "Edit files", "Run commands"];

/** This control has a single resting state, so `state` is accepted for API parity only. */
export default function AutonomyLevelSwitcher(_props: { state?: State }) {
  const reduce = useReducedMotion();
  const id = useId();
  const [value, setValue] = useState(1);
  const options = useRef<(HTMLButtonElement | null)[]>([]);
  const level = LEVELS[value];
  const spring = reduce ? { duration: 0 } : { type: "spring" as const, duration: 0.26, bounce: 0.14 };

  function onKeyDown(event: KeyboardEvent) {
    const last = LEVELS.length - 1;
    let next: number;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = value === last ? 0 : value + 1;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = value === 0 ? last : value - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    else return;
    event.preventDefault();
    setValue(next);
    options.current[next]?.focus({ preventScroll: true });
  }

  return (
    <section className="w-full max-w-none rounded-2xl border border-zinc-200 bg-white p-3.5 text-zinc-950 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50 [corner-shape:squircle] h-[440px]">
      <h3 id={`${id}-label`} className="text-[13px] font-medium">
        Agent autonomy
      </h3>

      <div
        role="radiogroup"
        aria-labelledby={`${id}-label`}
        aria-describedby={`${id}-help`}
        onKeyDown={onKeyDown}
        className="mt-2.5 grid grid-cols-[1.25fr_1fr_1fr] rounded-xl bg-zinc-100 p-1 dark:bg-white/[0.06]"
      >
        {LEVELS.map((item, i) => (
          <button
            key={item.label}
            ref={(el) => {
              options.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={value === i}
            tabIndex={value === i ? 0 : -1}
            onClick={() => setValue(i)}
            className={`relative h-8 whitespace-nowrap rounded-[9px] px-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-rose-600 ${
              value === i
                ? "text-zinc-950 dark:text-zinc-50"
                : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50"
            }`}
          >
            {value === i && (
              <motion.span
                layoutId={`${id}-thumb`}
                transition={spring}
                className="absolute inset-0 rounded-[9px] border border-zinc-200 bg-white shadow-sm dark:border-white/[0.1] dark:bg-zinc-700"
              />
            )}
            <span className="relative">{item.label}</span>
          </button>
        ))}
      </div>

      <div className="mt-3 flex items-center gap-2 px-0.5">
        <span aria-hidden className="flex gap-0.5">
          {LEVELS.map((item, i) => (
            <span
              key={item.label}
              className={`h-1.5 w-4 rounded-full transition-colors ${
                i <= value ? level.bar : "bg-zinc-200 dark:bg-white/[0.12]"
              }`}
            />
          ))}
        </span>
        <span className="text-xs font-medium">{level.risk}</span>
      </div>
      <motion.p
        key={value}
        id={`${id}-help`}
        aria-live="polite"
        initial={reduce ? false : { opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={spring}
        className="mt-1.5 h-9 px-0.5 text-xs leading-[18px] text-zinc-600 dark:text-zinc-400"
      >
        {level.help}
      </motion.p>

      <ul className="mt-2.5 grid grid-cols-3 border-t border-zinc-200 pt-2.5 dark:border-white/[0.08]">
        {ABILITIES.map((ability, i) => (
          <li key={ability} className="px-0.5">
            <span className="block whitespace-nowrap text-[11px] text-zinc-500 dark:text-zinc-400">{ability}</span>
            <span className="mt-1 flex items-center gap-1 text-xs font-medium">
              {level.auto[i] ? (
                <Check aria-hidden className="size-3 text-zinc-500 dark:text-zinc-400" strokeWidth={2.5} />
              ) : (
                <Hand aria-hidden className="size-3 text-amber-600 dark:text-amber-400" />
              )}
              {level.auto[i] ? "Runs" : "Asks"}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
```
