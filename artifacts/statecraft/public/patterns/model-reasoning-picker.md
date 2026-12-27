# Model & Reasoning Picker

> Compact model dropdown with latency and cost badges and a Low / Med / High reasoning-effort toggle.

- **Slug:** `model-reasoning-picker`
- **Category:** Prompt & Input (`prompt-input`)
- **Docs:** https://statecraft.dev/patterns/model-reasoning-picker
- **Markdown:** https://statecraft.dev/patterns/model-reasoning-picker.md
- **Registry JSON:** https://statecraft.dev/r/model-reasoning-picker.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/model-reasoning-picker.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** motion, lucide-react

## What is Model & Reasoning Picker?

Model & Reasoning Picker is a free Statecraft pattern in Prompt & Input. Compact model dropdown with latency and cost badges and a Low / Med / High reasoning-effort toggle.

## When to use it

Use Model & Reasoning Picker when an AI product needs a clearer prompt, model, command, or context control.

## How to install it with shadcn/CLI

Install Model & Reasoning Picker with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/model-reasoning-picker.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/model-reasoning-picker.md or call https://statecraft.dev/api/patterns/model-reasoning-picker.

## States

- `idle`

## Props

- `state`: `"idle" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/model-reasoning-picker`.
3. Pass `state` from your agent run (`idle`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, ChevronDown } from "lucide-react";

// Sample models. Swap in your own names, latencies and prices.
const MODELS = [
  { name: "Atlas Large", note: "Hard, multi-step work", latency: 1.8, cost: 0.084 },
  { name: "Atlas", note: "Everyday coding", latency: 0.9, cost: 0.026 },
  { name: "Atlas Mini", note: "Quick edits", latency: 0.4, cost: 0.006 },
  { name: "Fern Local", note: "Runs on this machine", latency: 0.7, cost: 0 },
];
const EFFORTS = [
  { label: "Low", factor: 1, note: "Answers right away" },
  { label: "Med", factor: 2.2, note: "Checks its work once" },
  { label: "High", factor: 4.6, note: "Explores before answering" },
];

const seconds = (value: number) => `${value.toFixed(1)}s`;
const dollars = (value: number) => (value === 0 ? "Free" : `$${value.toFixed(3)}`);

export default function ModelReasoningPicker({
  state,
}: {
  state?: "idle" | "running" | "done" | "error";
}) {
  const reduce = useReducedMotion();
  const id = useId();
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(1);
  const [active, setActive] = useState(1);
  const [effort, setEffort] = useState(1);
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
    setOpen(false);
    setSelected(1);
    setActive(1);
    setEffort(1);
    if (!state) {
      const steps: [number, () => void][] = [
        [700, () => setOpen(true)],
        [1500, () => setActive(0)],
        [
          2100,
          () => {
            setSelected(0);
            setOpen(false);
          },
        ],
        [2900, () => setEffort(2)],
      ];
      timers.current = steps.map(([ms, run]) => window.setTimeout(run, ms));
    }
    return clearTimers;
  }, [state]);

  function choose(index: number) {
    clearTimers();
    setSelected(index);
    setActive(index);
    setOpen(false);
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    clearTimers();
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) {
        setActive(selected);
        setOpen(true);
        return;
      }
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActive((value) => (value + step + MODELS.length) % MODELS.length);
    } else if (open && (event.key === "Home" || event.key === "End")) {
      event.preventDefault();
      setActive(event.key === "Home" ? 0 : MODELS.length - 1);
    } else if (open && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      choose(active);
    } else if (open && event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
    }
  }

  const model = MODELS[selected] ?? MODELS[0]!;
  const level = EFFORTS[effort] ?? EFFORTS[0]!;

  return (
    <div className="relative mx-auto h-[440px] w-full max-w-none rounded-[18px] border border-zinc-200 bg-white p-3 text-left text-zinc-950 shadow-sm shadow-zinc-900/4 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50 [corner-shape:squircle]">
      <button
        type="button"
        role="combobox"
        aria-label={`Model: ${model.name}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        onClick={() => {
          clearTimers();
          setActive(selected);
          setOpen((value) => !value);
        }}
        onKeyDown={onKeyDown}
        onBlur={() => setOpen(false)}
        className="flex h-10 w-full items-center gap-2 rounded-xl border border-zinc-200 pr-2.5 pl-3 text-[13px] font-medium transition-[background-color,border-color,transform] duration-200 outline-none hover:-translate-y-px hover:border-zinc-300 hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#FA243E] motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-white/10 dark:hover:border-white/20 dark:hover:bg-white/5"
      >
        <span className="truncate">{model.name}</span>
        <span className="ml-auto flex shrink-0 gap-1 font-mono text-[11px] font-normal text-zinc-600 tabular-nums dark:text-zinc-300">
          <span className="rounded-md bg-zinc-100 px-1.5 py-0.5 dark:bg-white/8">{seconds(model.latency)}</span>
          <span className="rounded-md bg-zinc-100 px-1.5 py-0.5 dark:bg-white/8">{dollars(model.cost)}</span>
        </span>
        <ChevronDown
          className={`size-3.5 shrink-0 text-zinc-500 transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
        />
      </button>

      <fieldset className="mt-3.5">
        <legend className="mb-2 flex w-full items-baseline justify-between text-xs">
          <span className="font-medium">Reasoning effort</span>
        </legend>
        <div className="relative grid h-9 grid-cols-3 rounded-xl bg-zinc-100 p-0.5 dark:bg-white/6">
          <motion.span
            aria-hidden
            initial={false}
            animate={{ x: `${effort * 100}%` }}
            transition={spring}
            className="absolute inset-y-0.5 left-0.5 w-[calc((100%-4px)/3)] rounded-[10px] bg-white shadow-sm shadow-zinc-900/10 dark:bg-zinc-700"
          />
          {EFFORTS.map((item, index) => (
            <label
              key={item.label}
              className={`relative flex cursor-pointer items-center justify-center gap-2 rounded-[10px] text-xs font-medium transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[#FA243E] ${
                index === effort
                  ? "text-zinc-950 dark:text-zinc-50"
                  : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
              }`}
            >
              <input
                type="radio"
                name={`${id}-effort`}
                checked={index === effort}
                onChange={() => {
                  clearTimers();
                  setEffort(index);
                }}
                className="sr-only"
              />
              <span aria-hidden className="flex items-end gap-px">
                {[5, 8, 11].map((height, bar) => (
                  <span
                    key={height}
                    style={{ height }}
                    className={`w-[3px] rounded-[1px] ${
                      bar > index
                        ? "bg-zinc-300 dark:bg-zinc-600"
                        : index === effort
                          ? "bg-[#FA243E] dark:bg-rose-400"
                          : "bg-zinc-500 dark:bg-zinc-400"
                    }`}
                  />
                ))}
              </span>
              {item.label}
            </label>
          ))}
        </div>
        <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400" aria-live="polite">
          {level.note}
        </p>
      </fieldset>

      <dl className="absolute inset-x-3 bottom-3 grid grid-cols-2 border-t border-zinc-200 pt-2 dark:border-white/[0.08]">
        <div>
          <dt className="text-[11px] text-zinc-500 dark:text-zinc-400">First token</dt>
          <dd className="font-mono text-[13px] tabular-nums">{seconds(model.latency * level.factor)}</dd>
        </div>
        <div>
          <dt className="text-[11px] text-zinc-500 dark:text-zinc-400">Cost per run</dt>
          <dd className="font-mono text-[13px] tabular-nums">{dollars(model.cost * level.factor)}</dd>
        </div>
      </dl>

      <AnimatePresence>
        {open && (
          <motion.ul
            id={`${id}-list`}
            role="listbox"
            aria-label="Models"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={spring}
            className="absolute inset-x-3 top-[56px] z-10 origin-top rounded-xl border border-zinc-200 bg-white p-1 shadow-lg shadow-zinc-900/10 dark:border-white/10 dark:bg-zinc-900 dark:shadow-black/50"
          >
            {MODELS.map((item, index) => (
              <li
                key={item.name}
                id={`${id}-${index}`}
                role="option"
                aria-selected={index === selected}
                onPointerDown={(event) => event.preventDefault()}
                onPointerEnter={() => setActive(index)}
                onClick={() => choose(index)}
                className={`flex h-[38px] cursor-pointer items-center gap-2 rounded-lg px-2 ${
                  index === active ? "bg-zinc-100 dark:bg-white/8" : "hover:bg-zinc-50 dark:hover:bg-white/5"
                }`}
              >
                <Check
                  className={`size-3.5 shrink-0 text-[#FA243E] dark:text-rose-400 ${index === selected ? "" : "opacity-0"}`}
                  strokeWidth={2.5}
                />
                <span className="min-w-0">
                  <span className="block truncate text-xs leading-4 font-medium">{item.name}</span>
                  <span className="block truncate text-[11px] leading-3.5 text-zinc-500 dark:text-zinc-400">
                    {item.note}
                  </span>
                </span>
                <span className="ml-auto shrink-0 text-right font-mono text-[11px] leading-3.5 text-zinc-500 tabular-nums dark:text-zinc-400">
                  <span className="block">{seconds(item.latency)}</span>
                  <span className="block">{dollars(item.cost)}</span>
                </span>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
```
