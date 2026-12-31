# Stay Filter

> Tabbed stay search filter with editable price bounds, an interactive distribution slider, reset, and live result count.

- **Slug:** `stay-filter`
- **Category:** Workflows & Canvas (`workflows-canvas`)
- **Docs:** https://statecraft.dev/patterns/stay-filter
- **Markdown:** https://statecraft.dev/patterns/stay-filter.md
- **Registry JSON:** https://statecraft.dev/r/stay-filter.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/stay-filter.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** lucide-react

## What is Stay Filter?

Stay Filter is a free Statecraft pattern in Workflows & Canvas. Tabbed stay search filter with editable price bounds, an interactive distribution slider, reset, and live result count.

## When to use it

Use Stay Filter when a workflow, canvas, eval, or generative UI needs a compact interactive control.

## How to install it with shadcn/CLI

Install Stay Filter with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/stay-filter.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/stay-filter.md or call https://statecraft.dev/api/patterns/stay-filter.

## States

- `idle`
- `done`

## Props

- `none`: `—` (optional) — This pattern owns its own interactive state. No props are required.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/stay-filter`.
3. Render the component and lift any selection it owns into your app state.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  BedDouble,
  Check,
  ChevronLeft,
  ChevronRight,
  FileText,
  House,
  Search,
  SlidersHorizontal,
  Sofa,
  X,
} from "lucide-react";

const tabs = [
  { label: "Price", icon: "price" },
  { label: "Rooms and beds", icon: "beds" },
  { label: "Type", icon: "type" },
  { label: "Amenities", icon: "amenities" },
  { label: "Book options", icon: "book" },
] as const;

type FilterTab = (typeof tabs)[number]["label"];

const bars = [21, 42, 83, 21, 94, 52, 0, 63, 73, 21, 38, 83, 21, 94, 52, 0, 21, 42, 63, 73, 21, 42, 31];
const filterOptions: Record<Exclude<FilterTab, "Price">, string[]> = {
  "Rooms and beds": ["Bedrooms", "Beds", "Bathrooms"],
  Type: ["House", "Apartment", "Guesthouse", "Hotel"],
  Amenities: ["Wifi", "Kitchen", "Pool", "Air conditioning", "Washer", "Parking"],
  "Book options": ["Instant Book", "Self check-in", "Free cancellation"],
};

// Spring used by every moving part
const SPRING = "linear(0,.19,.55,.87,1.05,1.09,1.06,1.02,.99,.99,1)";
const spring = { transitionTimingFunction: SPRING };

/** One indicator that glides to whichever sibling has data-on="true". */
function Glide({ className }: { className: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const el = ref.current!;
    const parent = el.parentElement!;
    const move = () => {
      const on = parent.querySelector<HTMLElement>('[data-on="true"]');
      el.style.opacity = on ? "1" : "0";
      if (!on) return;
      el.style.width = `${on.offsetWidth}px`;
      el.style.transform = `translateX(${on.offsetLeft}px)`;
    };
    move();
    const observer = new ResizeObserver(move);
    observer.observe(parent);
    return () => observer.disconnect();
  });
  return <span ref={ref} aria-hidden="true" style={spring} className={`pointer-events-none absolute left-0 transition-[transform,width,opacity] duration-500 motion-reduce:transition-none ${className}`} />;
}

/** Digits that roll into place, aligned from the right. */
function Roll({ value }: { value: number }) {
  const digits = String(value).split("");
  return <span className="inline-flex h-[1.25em] align-top leading-[1.25em] tabular-nums">
    <span className="sr-only">{value}</span>
    <span aria-hidden="true" className="inline-flex h-[1.25em] overflow-hidden leading-[1.25em]">
      {digits.map((digit, index) => <span key={digits.length - index} style={{ ...spring, transform: `translateY(${-Number(digit) * 1.25}em)` }} className="flex h-max w-[1ch] flex-col items-center transition-transform duration-700 motion-reduce:transition-none">
        {Array.from({ length: 10 }, (_, n) => <span key={n} className="h-[1.25em]">{n}</span>)}
      </span>)}
    </span>
  </span>;
}

/** Panel whose height springs to fit its content. */
function SpringHeight({ children }: { children: ReactNode }) {
  const inner = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number>();
  useEffect(() => {
    const el = inner.current!;
    const observer = new ResizeObserver(() => setHeight(el.offsetHeight));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return <div style={{ ...spring, height }} className="overflow-hidden transition-[height] duration-500 motion-reduce:transition-none"><div ref={inner}>{children}</div></div>;
}

function CurrencyMark() {
  return <span aria-hidden="true" className="grid size-[17px] shrink-0 place-items-center rounded-full border-[1.5px] border-current text-[11px] font-semibold leading-none">$</span>;
}

function TabIcon({ icon }: { icon: (typeof tabs)[number]["icon"] }) {
  if (icon === "price") return <CurrencyMark />;
  if (icon === "beds") return <BedDouble aria-hidden="true" className="size-[17px] stroke-[1.5]" />;
  if (icon === "type") return <House aria-hidden="true" className="size-[17px] stroke-[1.5]" />;
  if (icon === "amenities") return <Sofa aria-hidden="true" className="size-[17px] stroke-[1.5]" />;
  return <FileText aria-hidden="true" className="size-[17px] stroke-[1.5]" />;
}

export default function StayFilter() {
  const [activeTab, setActiveTab] = useState<FilterTab>("Rooms and beds");
  const [min, setMin] = useState(400);
  const [max, setMax] = useState(800);
  const [selected, setSelected] = useState<Record<string, string[]>>({
    Bedrooms: ["Any"],
    Beds: ["5+"],
    "Bed count": ["6"],
    Bathrooms: ["3"],
  });
  const [submitted, setSubmitted] = useState(false);
  const [open, setOpen] = useState(true);
  const high = 1200;
  const submit = useRef<HTMLButtonElement>(null);
  const [drag, setDrag] = useState<"min" | "max" | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const count = useMemo(() => {
    const priceCount = Math.max(8, Math.round(126 - min / 10 - (high - max) / 18));
    const optionCount = Object.values(selected).reduce((total, values) => total + values.filter(value => value !== "Any").length, 0);
    return Math.max(4, priceCount - optionCount * 3);
  }, [high, max, min, selected]);

  // Shake the button when the filters narrow things down to the minimum
  const previous = useRef(count);
  useEffect(() => {
    if (count === 4 && previous.current !== 4 && !still()) {
      submit.current?.animate({ translate: ["0", "-6px", "5px", "-2px", "0"] }, 450);
      navigator.vibrate?.([30, 40, 30]);
    }
    previous.current = count;
  }, [count]);

  // A newly chosen filter sends a few dots into the results button
  const fly = (from: HTMLElement) => {
    navigator.vibrate?.(8);
    if (still() || !submit.current) return;
    const a = from.getBoundingClientRect();
    const b = submit.current.getBoundingClientRect();
    const x = a.x + a.width / 2, y = a.y + a.height / 2, tx = b.x + 28, ty = b.y + b.height / 2;
    for (let i = 0; i < 7; i++) {
      const dot = document.body.appendChild(document.createElement("i"));
      dot.style.cssText = "position:fixed;z-index:50;width:6px;height:6px;border-radius:3px;background:#FA243E;pointer-events:none";
      dot.animate(
        [{ left: `${x}px`, top: `${y}px` }, { left: `${(x + tx) / 2 + ((i % 3) - 1) * 36}px`, top: `${(y + ty) / 2 - 36}px` }, { left: `${tx}px`, top: `${ty}px`, scale: 0.4 }],
        { duration: 520, delay: i * 30, easing: "ease-in-out", fill: "both" },
      ).onfinish = () => dot.remove();
    }
  };

  const setBound = (which: "min" | "max", value: number) => {
    const next = Math.min(high, Math.max(0, value || 0));
    if (which === "min") setMin(Math.min(next, max - 50));
    else setMax(Math.max(next, min + 50));
    setSubmitted(false);
  };

  const toggleOption = (group: string, option: string) => {
    setSelected(current => {
      const values = current[group] ?? [];
      const next = group === "Bedrooms" || group === "Beds" || group === "Bathrooms"
        ? values.includes(option) ? [] : [option]
        : values.includes(option) ? values.filter(value => value !== option) : [...values, option];
      return { ...current, [group]: next };
    });
    setSubmitted(false);
  };

  const reset = () => {
    setMin(400);
    setMax(800);
    setSelected({});
    setActiveTab("Price");
    setSubmitted(false);
  };

  if (!open) return <div className="flex w-full justify-center"><button onClick={() => setOpen(true)} className="rounded-[16px] border border-border bg-card px-5 py-3 text-sm font-medium shadow-sm transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary [corner-shape:squircle]">Open filters</button></div>;

  return <section aria-label="Stay filters" className="mx-auto w-full max-w-[706px] overflow-hidden rounded-[18px] border border-border bg-card text-card-foreground shadow-[0_2px_5px_rgba(0,0,0,.08)] [corner-shape:squircle]">
    <header className="flex h-[58px] items-center justify-between border-b border-border px-6">
      <h2 className="flex items-center gap-2 text-[15px] font-medium"><SlidersHorizontal aria-hidden="true" className="size-[17px] stroke-[1.6]" />Filter</h2>
      <button onClick={() => setOpen(false)} aria-label="Close filters" className="grid size-9 place-items-center rounded-[12px] text-muted-foreground transition hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary [corner-shape:squircle]"><X aria-hidden="true" className="size-[17px]" /></button>
    </header>

    <nav aria-label="Filter categories" role="tablist" className="relative flex h-[52px] items-stretch justify-between gap-1 overflow-x-auto border-b border-border px-5">
      {tabs.map(({ label, icon }, index) => <button key={label} type="button" role="tab" data-on={activeTab === label} tabIndex={activeTab === label ? 0 : -1} id={`stay-tab-${icon}`} aria-controls="stay-filter-panel" aria-selected={activeTab === label} onKeyDown={event => {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          const nextIndex = (index + (event.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length;
          setActiveTab(tabs[nextIndex].label);
          document.getElementById(`stay-tab-${tabs[nextIndex].icon}`)?.focus();
        }
      }} onClick={() => setActiveTab(label)} className={`relative flex shrink-0 items-center gap-2 rounded-t-[12px] px-2 text-[13px] transition-colors hover:bg-muted/60 focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary [corner-shape:squircle] active:scale-95 ${activeTab === label ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}>
        <TabIcon icon={icon} />{label}
      </button>)}
      <Glide className="bottom-0 h-[2px] rounded-t-full bg-primary" />
    </nav>

    <div id="stay-filter-panel" role="tabpanel" aria-labelledby={`stay-tab-${tabs.find(tab => tab.label === activeTab)?.icon}`}><SpringHeight><div className="px-6 pb-5 pt-5">
      <h3 className="mb-2.5 text-[17px] font-medium">{activeTab === "Price" ? "Price range" : activeTab}</h3>
      {activeTab === "Price" ? <>
        <div className="flex h-[54px] items-center rounded-full bg-muted p-1">
          <label className="flex h-full min-w-0 flex-1 items-center gap-2.5 rounded-full border border-border bg-card px-4 shadow-[0_1px_2px_rgba(0,0,0,.05)] [corner-shape:squircle]">
            <CurrencyMark /><span className="shrink-0 text-[14px]">Min:</span>
            <input aria-label="Minimum price" type="number" min={0} max={max - 50} value={min} onChange={event => setBound("min", Number(event.target.value))} className="w-full min-w-0 bg-transparent text-[14px] font-semibold tabular-nums outline-none" />
          </label>
          <span aria-hidden="true" className="z-10 -mx-px h-px w-10 shrink-0 bg-border" />
          <label className="flex h-full min-w-0 flex-1 items-center gap-2.5 rounded-full border border-border bg-card px-4 shadow-[0_1px_2px_rgba(0,0,0,.05)] [corner-shape:squircle]">
            <CurrencyMark /><span className="shrink-0 text-[14px]">Max:</span>
            <input aria-label="Maximum price" type="number" min={min + 50} max={high} value={max} onChange={event => setBound("max", Number(event.target.value))} className="w-full min-w-0 bg-transparent text-[14px] font-semibold tabular-nums outline-none" />
          </label>
        </div>

        <div onPointerLeave={() => setHover(null)} className="relative mt-6 h-[142px] px-0.5" aria-label={`Price distribution, selected from $${min} to $${max}`}>
          <div className="absolute inset-x-0 bottom-[25px] flex h-[102px] items-end justify-between gap-[5px]" aria-hidden="true">
            {bars.map((height, index) => {
              const price = (index / (bars.length - 1)) * high;
              const inRange = price >= min && price <= max;
              return <div key={index} onPointerEnter={() => setHover(index)} className={`stay-bar min-w-[5px] flex-1 origin-bottom rounded-t-[2px] transition-[background-color,scale] duration-300 motion-reduce:transition-none ${inRange ? "bg-primary" : "bg-muted-foreground/15"}`} style={{ ...spring, height: `${height}%`, scale: hover === index ? "1 1.12" : "1 1", animationDelay: `${index * 18}ms`, transitionDelay: `${index * 8}ms` }} />;
            })}
          </div>
          <span aria-hidden="true" style={{ ...spring, left: `${((hover ?? 0) / (bars.length - 1)) * 86 + 7}%` }} className={`pointer-events-none absolute -top-4 z-30 -translate-x-1/2 whitespace-nowrap rounded-[10px] bg-foreground px-2.5 py-1 text-[12px] font-medium tabular-nums text-background transition-[left,opacity,scale] duration-300 [corner-shape:squircle] motion-reduce:transition-none ${hover === null ? "scale-90 opacity-0" : "opacity-100"}`}>Around ${Math.round(((hover ?? 0) / (bars.length - 1)) * high)}</span>
          <span aria-hidden="true" className="pointer-events-none absolute bottom-[25px] h-px bg-primary" style={{ left: `${(min / high) * 100}%`, right: `${100 - (max / high) * 100}%` }} />
          <span aria-hidden="true" className="pointer-events-none absolute bottom-[25px] z-[1] h-[117px] w-px -translate-x-1/2 bg-primary/35" style={{ left: `${(min / high) * 100}%` }} />
          <span aria-hidden="true" className="pointer-events-none absolute bottom-[25px] z-[1] h-[117px] w-px -translate-x-1/2 bg-primary/35" style={{ left: `${(max / high) * 100}%` }} />
          <div className="absolute inset-x-0 bottom-[8px] flex justify-between" aria-hidden="true">
            {Array.from({ length: 81 }, (_, index) => <i key={index} className={`block w-px bg-muted-foreground/45 ${index % 10 === 0 ? "h-[9px]" : "h-[5px]"}`} />)}
          </div>
          <input aria-label="Minimum price slider" type="range" min={0} max={high - 50} step={10} value={min} onPointerDown={() => setDrag("min")} onPointerUp={() => setDrag(null)} onPointerCancel={() => setDrag(null)} onChange={event => setBound("min", Number(event.target.value))} className="stay-range stay-range-min absolute inset-x-0 bottom-[2px] z-20 h-[28px] w-full appearance-none bg-transparent" />
          <input aria-label="Maximum price slider" type="range" min={50} max={high} step={10} value={max} onPointerDown={() => setDrag("max")} onPointerUp={() => setDrag(null)} onPointerCancel={() => setDrag(null)} onChange={event => setBound("max", Number(event.target.value))} className="stay-range stay-range-max absolute inset-x-0 bottom-[2px] z-20 h-[28px] w-full appearance-none bg-transparent" />
          <span aria-hidden="true" className="pointer-events-none absolute bottom-[3px] z-10 grid size-[38px] -translate-x-1/2 place-items-center rounded-full border border-primary bg-card shadow-sm transition-[left,scale] duration-300 [corner-shape:squircle] motion-reduce:transition-none" style={{ ...spring, left: `${(min / high) * 100}%`, scale: drag === "min" ? "1.15" : "1" }}><span className="flex items-center"><ChevronLeft className="-mr-1 size-3.5 stroke-[2.5]" /><ChevronRight className="-ml-1 size-3.5 stroke-[2.5]" /></span></span>
          <span aria-hidden="true" className="pointer-events-none absolute bottom-[3px] z-10 grid size-[38px] -translate-x-1/2 place-items-center rounded-full border border-primary bg-card shadow-sm transition-[left,scale] duration-300 [corner-shape:squircle] motion-reduce:transition-none" style={{ ...spring, left: `${(max / high) * 100}%`, scale: drag === "max" ? "1.15" : "1" }}><span className="flex items-center"><ChevronLeft className="-mr-1 size-3.5 stroke-[2.5]" /><ChevronRight className="-ml-1 size-3.5 stroke-[2.5]" /></span></span>
        </div>
      </> : <div className="min-h-[188px] py-2">
        {activeTab === "Rooms and beds" ? <div>
          {filterOptions[activeTab].map(group => {
            const options = ["Any", "1", "2", "3", "4", "5", "5+"];
            const selectedOptions = selected[group] ?? [];
            return <div key={group} className="border-b border-border/70 py-4 last:border-0">
              <span className="mb-2.5 block text-[14px] font-medium">{group}</span>
              <div role="group" aria-label={group} className="relative inline-flex max-w-full items-center overflow-x-auto rounded-full bg-muted p-0.5">
                <Glide className="bottom-0.5 top-0.5 rounded-full border border-border bg-card shadow-[0_1px_2px_rgba(0,0,0,.08)]" />
                {options.map(option => {
                  const active = selectedOptions.includes(option);
                  return <button key={option} type="button" data-on={active} aria-pressed={active} onClick={event => { if (!active) fly(event.currentTarget); toggleOption(group, option); }} className={`relative z-[1] h-10 min-w-11 shrink-0 rounded-full px-3 text-[13px] transition focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary [corner-shape:squircle] active:scale-90 ${active ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}>{option}</button>;
                })}
                {group === "Beds" && <>
                  <span aria-hidden="true" className="mx-1 h-5 w-px shrink-0 bg-border" />
                  <button type="button" aria-label="6 beds" aria-pressed={(selected["Bed count"] ?? []).includes("6")} onClick={event => { if (!(selected["Bed count"] ?? []).includes("6")) fly(event.currentTarget); toggleOption("Bed count", "6"); }} className={`mr-0.5 flex h-10 shrink-0 items-center gap-1.5 rounded-full px-3 text-[13px] transition focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary [corner-shape:squircle] ${(selected["Bed count"] ?? []).includes("6") ? "border border-border bg-card text-foreground shadow-[0_1px_2px_rgba(0,0,0,.08)]" : "text-muted-foreground hover:bg-card/60 hover:text-foreground"}`}><BedDouble aria-hidden="true" className="size-4" />6</button>
                </>}
              </div>
            </div>;
          })}
        </div> : <div role="group" aria-label={activeTab} className="flex flex-wrap content-start gap-2 pt-1">
          {filterOptions[activeTab].map(option => {
            const active = (selected[activeTab] ?? []).includes(option);
            return <button key={option} type="button" aria-pressed={active} onClick={event => { if (!active) fly(event.currentTarget); toggleOption(activeTab, option); }} className={`flex items-center rounded-[14px] border px-4 py-2.5 text-[13px] transition hover:-translate-y-px hover:border-foreground/40 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary [corner-shape:squircle] ${active ? "border-primary bg-primary/5 text-primary" : "border-border"}`}><span aria-hidden="true" style={spring} className={`inline-flex overflow-hidden transition-[width,margin,opacity] duration-500 motion-reduce:transition-none ${active ? "mr-1.5 w-3.5 opacity-100" : "w-0 opacity-0"}`}><Check className="size-3.5 shrink-0" /></span>{option}</button>;
          })}
        </div>}
      </div>}
    </div></SpringHeight></div>

    <footer className="flex min-h-[87px] items-center justify-between gap-3 border-t border-border px-6 py-4">
      <button type="button" onClick={reset} className="rounded-[18px] border border-border bg-card px-5 py-3 text-[14px] font-medium shadow-[0_1px_2px_rgba(0,0,0,.08)] transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary [corner-shape:squircle]">Reset</button>
      <button ref={submit} type="button" onClick={() => { setSubmitted(true); navigator.vibrate?.(15); }} className="flex items-center gap-2 rounded-[18px] bg-foreground px-5 py-3 text-[14px] font-medium text-background shadow-sm transition hover:opacity-90 active:scale-[.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary motion-reduce:transition-none [corner-shape:squircle]">{submitted ? <Check aria-hidden="true" className="size-[17px]" /> : <Search aria-hidden="true" className="size-[17px]" />}<span className="leading-[1.25em]">{submitted ? "Showing " : "Find "}<Roll value={count} />{submitted ? " stays" : " results"}</span></button>
    </footer>

    <style>{`@keyframes stay-grow { from { transform: scaleY(0); } } .stay-bar { animation: stay-grow .7s ${SPRING} both; } @media (prefers-reduced-motion: reduce) { .stay-bar { animation: none; } } .stay-range { pointer-events: none; } .stay-range::-webkit-slider-thumb { pointer-events: auto; -webkit-appearance: none; width: 38px; height: 38px; border-radius: 50%; background: transparent; cursor: ew-resize; } .stay-range::-moz-range-thumb { pointer-events: auto; width: 38px; height: 38px; border: 0; border-radius: 50%; background: transparent; cursor: ew-resize; } .stay-range-min { z-index: 21; } .stay-range-max { z-index: 22; }`}</style>
  </section>;
}
```
