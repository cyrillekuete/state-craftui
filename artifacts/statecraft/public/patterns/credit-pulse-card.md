# Credit Pulse Card

> Interactive AI credit dashboard with period tabs, category filters, a daily usage scrubber, top ups, and a light or dark theme.

- **Slug:** `credit-pulse-card`
- **Category:** Usage & Billing (`usage-billing`)
- **Docs:** https://statecraft.dev/patterns/credit-pulse-card
- **Markdown:** https://statecraft.dev/patterns/credit-pulse-card.md
- **Registry JSON:** https://statecraft.dev/r/credit-pulse-card.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/credit-pulse-card.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** lucide-react

## What is Credit Pulse Card?

Credit Pulse Card is a free Statecraft pattern in Usage & Billing. Interactive AI credit dashboard with period tabs, category filters, a daily usage scrubber, top ups, and a light or dark theme.

## When to use it

Use Credit Pulse Card when a workflow, canvas, eval, or generative UI needs a compact interactive control.

## How to install it with shadcn/CLI

Install Credit Pulse Card with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/credit-pulse-card.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/credit-pulse-card.md or call https://statecraft.dev/api/patterns/credit-pulse-card.

## States

- `idle`
- `done`

## Props

- `none`: `—` (optional) — This pattern owns its own interactive state. No props are required.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/credit-pulse-card`.
3. Render the component and lift any selection it owns into your app state.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useState } from "react";
import { Moon, Sun } from "lucide-react";

type Period = "This month" | "Last month" | "7 days";
const categories = ["Chat", "Search", "Image", "API"];
const colors = ["bg-blue-600", "bg-blue-400", "bg-blue-300", "bg-zinc-400"];
const periods: Record<Period, { values: number[]; days: number }> = {
  "This month": { values: [3980, 1640, 1120, 680], days: 22 },
  "Last month": { values: [5210, 2140, 1690, 960], days: 30 },
  "7 days": { values: [1260, 540, 0, 340], days: 7 },
};
const fmt = (n: number) => Math.round(n).toLocaleString("en-US");

function makeSeries(days: number, total: number) {
  const raw = Array.from({ length: days }, (_, i) => 0.45 + 0.3 * Math.abs(Math.sin(i * 1.7)) + (i % 7 > 4 ? -0.16 : 0.18) + i / days * 0.12);
  const scale = total / raw.reduce((sum, value) => sum + value, 0);
  return raw.map((value) => value * scale);
}

export default function CreditPulseCard() {
  const [period, setPeriod] = useState<Period>("This month");
  const [focus, setFocus] = useState<number | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const [day, setDay] = useState<number | null>(null);
  const [added, setAdded] = useState(0);
  const [dark, setDark] = useState(false);
  const data = periods[period];
  const used = data.values.reduce((sum, value) => sum + value, 0);
  const cap = 10000 + (period === "This month" ? added : 0);
  const remaining = cap - used;
  const avg = used / data.days;
  const activeFocus = focus ?? hover;
  const share = activeFocus === null ? 1 : data.values[activeFocus] / used;
  const series = makeSeries(data.days, used);
  const max = Math.max(...series) * 1.08;
  const limitReached = used >= cap;
  const chartLength = period === "7 days" ? 7 : 30;

  function changePeriod(next: Period) {
    setPeriod(next);
    setFocus(null);
    setHover(null);
    setDay(null);
  }

  function scrub(next: number) {
    setDay(Math.max(0, Math.min(data.days - 1, next)));
  }

  return (
    <section className={`mx-auto w-full max-w-[420px] rounded-[22px] p-1 text-[13px] tabular-nums transition-colors duration-300 [corner-shape:squircle] ${dark ? "bg-[#101012] text-zinc-100" : "bg-[#ededed] text-zinc-900"}`}>
      <div className={`relative rounded-[18px] border p-[14px] transition-colors duration-300 [corner-shape:squircle] ${dark ? "border-white/[0.06] bg-[#171719]" : "border-zinc-100 bg-white"}`}>
        <header className="flex items-center justify-between gap-2">
          <div className="shrink-0"><h3 className="font-semibold leading-4">Acme AI</h3><p className="mt-0.5 text-xs text-zinc-500">Pro plan · Resets in 9 days</p></div>
          <div role="group" aria-label="Usage period" className={`flex shrink-0 rounded-[11px] border p-[2px] transition-colors ${dark ? "border-white/[0.06] bg-[#111113]" : "border-zinc-200/70 bg-[#f1f1f1]"}`}>
            {(Object.keys(periods) as Period[]).map((item) => <button key={item} type="button" aria-pressed={period === item} onClick={() => changePeriod(item)} className={`relative rounded-[9px] px-[9px] py-[5px] text-[11px] whitespace-nowrap transition-all duration-200 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-blue-500 ${period === item ? (dark ? "bg-zinc-700 text-white shadow-sm" : "bg-white text-zinc-900 shadow-sm") : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"}`}>{item}</button>)}
          </div>
        </header>

        <div className="mt-[17px] flex items-baseline justify-between gap-2">
          <p className="whitespace-nowrap"><strong className="text-[28px] font-semibold leading-none tracking-tight">{fmt(used)}</strong><span className="ml-[5px] text-xs text-zinc-500">of {fmt(cap)} credits</span></p>
          <strong className={`flex items-center gap-1 whitespace-nowrap text-xs ${limitReached ? "text-zinc-900 dark:text-zinc-100" : ""}`}>{limitReached && <i className="size-2 rounded-full bg-amber-500" />}{Math.round(used / cap * 100)}%</strong>
        </div>

        <div className={`mt-[13px] flex h-[10px] gap-[2px] overflow-hidden rounded-full ${dark ? "bg-zinc-800" : "bg-[#ededed]"}`} role="group" aria-label="Credit usage by category">
          {data.values.map((value, i) => <button key={categories[i]} type="button" aria-label={`Highlight ${categories[i]}, ${fmt(value)} credits`} aria-pressed={focus === i} onPointerEnter={() => setHover(i)} onPointerLeave={() => setHover(null)} onFocus={() => setHover(i)} onBlur={() => setHover(null)} onClick={() => setFocus(focus === i ? null : i)} className={`${colors[i]} h-full min-w-0 transition-[width,opacity,filter] duration-300 ${activeFocus !== null && activeFocus !== i ? "opacity-30" : ""}`} style={{ width: `${value / cap * 100}%` }} />)}
        </div>

        <div className="relative mt-[9px] space-y-0.5" onPointerLeave={() => setHover(null)}>
          {hover !== null && <div role="status" className={`pointer-events-none absolute left-[68px] top-[-55px] z-10 rounded-[11px] border px-2.5 py-2 text-[11px] shadow-lg shadow-black/10 transition-all duration-150 ${dark ? "border-white/10 bg-[#222225] text-zinc-100" : "border-zinc-200/80 bg-white text-zinc-700"}`}><span className={`mr-1.5 inline-block size-1.5 rounded-full align-middle ${colors[hover]}`} />{categories[hover]}<span className="ml-1.5 text-zinc-500">{fmt(data.values[hover])} credits · {Math.round(data.values[hover] / used * 100)}%</span></div>}
          {data.values.map((value, i) => value > 0 && <button key={categories[i]} type="button" aria-pressed={focus === i} onPointerEnter={() => setHover(i)} onPointerLeave={() => setHover(null)} onFocus={() => setHover(i)} onBlur={() => setHover(null)} onClick={() => setFocus(focus === i ? null : i)} className={`flex h-[26px] w-full items-center gap-2 rounded-[7px] px-0 text-left transition-[background,opacity,transform] duration-200 hover:px-2 active:scale-[0.995] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-500 ${activeFocus === i ? (dark ? "bg-white/[0.07] px-2" : "bg-[#f1f1f1] px-2") : ""} ${activeFocus !== null && activeFocus !== i ? "opacity-35" : ""}`}>
            <span className={`size-[7px] shrink-0 rounded-[2px] ${colors[i]}`} /><span className="flex-1">{categories[i]}</span><span className="w-[54px] text-right">{fmt(value)}</span><span className="w-[38px] text-right text-xs text-zinc-500">{Math.round(value / used * 100)}%</span>
          </button>)}
        </div>

        <div className="mt-[11px] flex items-center justify-between text-xs text-zinc-500"><span>{day === null ? (activeFocus === null ? "Per day" : `${categories[activeFocus]} per day`) : `Oct ${((day + 4) % 30) + 1} · ${fmt(series[day] * share)} credits`}</span><span>Avg <strong className="font-medium text-zinc-700 dark:text-zinc-300">{fmt(avg * share)}</strong> / day</span></div>
        <div role="group" aria-label="Daily credit usage. Use left and right arrow keys to inspect days." tabIndex={0} onPointerLeave={() => setDay(null)} onKeyDown={(event) => { if (event.key === "ArrowRight" || event.key === "ArrowLeft") { event.preventDefault(); scrub((day ?? 0) + (event.key === "ArrowRight" ? 1 : -1)); } else if (event.key === "Escape") setDay(null); }} className={`mt-[8px] flex h-[43px] items-end gap-[2px] border-b pb-0 outline-none focus-visible:border-blue-500 ${dark ? "border-white/[0.07]" : "border-zinc-100"}`}>
          {Array.from({ length: chartLength }, (_, i) => {
            const future = period === "This month" && i >= data.days;
            const value = future ? avg : series[i % data.days];
            return <button key={i} type="button" tabIndex={-1} aria-label={future ? `Projected day ${i + 1}` : `Day ${i + 1}: ${fmt(value)} credits`} onPointerMove={() => !future && setDay(i)} onFocus={() => !future && setDay(i)} onClick={() => !future && scrub(i)} className={`relative min-w-0 flex-1 overflow-hidden rounded-t-[2px] transition-[height,background,filter,transform] duration-200 ${future ? (dark ? "bg-zinc-800/70" : "bg-[repeating-linear-gradient(135deg,#ededed_0_3px,transparent_3px_6px)]") : day === i ? "bg-blue-600" : dark ? "bg-zinc-700 hover:bg-blue-500" : "bg-[#d9d9dd] hover:bg-blue-300"}`} style={{ height: future ? "12%" : `${Math.max(value / max * 100, 9)}%` }} />;
          })}
        </div>

        <div className="mt-[13px] grid grid-cols-3 gap-4">
          {[{ label: "Seats", value: period === "Last month" ? "10" : "8", limit: "of 10", pct: period === "Last month" ? 100 : 80, warn: true }, { label: "Storage", value: period === "Last month" ? "2.9" : "3.2", limit: "of 5 GB", pct: period === "Last month" ? 58 : 64 }, { label: "Projects", value: period === "Last month" ? "11" : "12", limit: "of ∞", pct: 100, striped: true }].map((item) => <div key={item.label} className="min-w-0"><p className="flex items-center gap-1 text-xs text-zinc-500">{item.label}{item.warn && <i className="size-[6px] rounded-full bg-amber-500" />}</p><p className="mt-0.5 whitespace-nowrap text-xs"><strong className="font-medium">{item.value}</strong> <span className="text-zinc-500">{item.limit}</span></p><div className={`mt-[7px] h-[4px] overflow-hidden rounded-full ${dark ? "bg-zinc-800" : "bg-[#e8e8eb]"}`}><div className={`h-full rounded-full ${item.striped ? "bg-[repeating-linear-gradient(135deg,#a1a1aa_0_2px,transparent_2px_5px)]" : dark ? "bg-zinc-300" : "bg-zinc-700"}`} style={{ width: `${item.pct}%` }} /></div></div>)}
        </div>
      </div>

      <footer className="flex h-[38px] items-center justify-between gap-2 px-2"><span className="flex items-center gap-1.5 text-xs text-zinc-500">{limitReached ? <><i className="size-[7px] rounded-full bg-amber-500" /><strong className="font-medium text-zinc-800 dark:text-zinc-200">Limit reached</strong></> : `${fmt(remaining)} credits left`}</span><div className="flex items-center gap-2"><button type="button" onClick={() => setDark((value) => !value)} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} className={`grid size-7 place-items-center rounded-full transition-all duration-300 active:scale-90 ${dark ? "text-zinc-400 hover:bg-white/10" : "text-zinc-500 hover:bg-black/5"}`}>{dark ? <Sun size={14} /> : <Moon size={14} />}</button><button type="button" onClick={() => setAdded((value) => value >= 10000 ? 0 : value + 5000)} className={`rounded-full px-[14px] py-[7px] text-xs font-medium transition-all duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-blue-500 ${limitReached ? (dark ? "bg-zinc-100 text-zinc-900" : "bg-zinc-900 text-white") : (dark ? "border border-white/10 bg-[#1b1b1e] text-zinc-300" : "border border-zinc-100 bg-white text-zinc-800")}`}>{limitReached ? "Add credits" : "Upgrade"}</button></div></footer>
    </section>
  );
}
```
