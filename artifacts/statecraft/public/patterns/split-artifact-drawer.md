# Split Artifact Drawer

> Side-by-side chat and artifact preview or code panel with a v1 / v2 switcher.

- **Slug:** `split-artifact-drawer`
- **Category:** Multi-Agent & Artifacts (`multi-agent-artifacts`)
- **Docs:** https://statecraft.dev/patterns/split-artifact-drawer
- **Markdown:** https://statecraft.dev/patterns/split-artifact-drawer.md
- **Registry JSON:** https://statecraft.dev/r/split-artifact-drawer.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/split-artifact-drawer.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** motion, lucide-react

## What is Split Artifact Drawer?

Split Artifact Drawer is a free Statecraft pattern in Multi-Agent & Artifacts. Side-by-side chat and artifact preview or code panel with a v1 / v2 switcher.

## When to use it

Use Split Artifact Drawer when several agents, traces, artifacts, or spend signals need a compact status view.

## How to install it with shadcn/CLI

Install Split Artifact Drawer with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/split-artifact-drawer.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/split-artifact-drawer.md or call https://statecraft.dev/api/patterns/split-artifact-drawer.

## States

- `idle`
- `running`
- `done`

## Props

- `state`: `"idle" | "running" | "done" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/split-artifact-drawer`.
3. Pass `state` from your agent run (`idle` | `running` | `done`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUp, Check, ChevronRight, Code2, Copy, Eye, FileChartColumnIncreasing, LoaderCircle, X } from "lucide-react";

type DemoState = "idle" | "running" | "done" | "error";
type Version = 1 | 2;
type Panel = "preview" | "code";

const SERIES = [
  { day: "M", value: 22 }, { day: "T", value: 35 }, { day: "W", value: 29 },
  { day: "T", value: 68 }, { day: "F", value: 47 }, { day: "S", value: 31 },
];
const FILES: Record<Version, string[]> = {
  1: ["export function WeeklySignups() {", "  return (", "    <BarChart", "      data={signups}", '      x="day"', "    />", "  )", "}"],
  2: ["export function WeeklySignups() {", "  const peak = findPeak(signups)", "  return (", "    <BarChart", "      data={signups}", "      highlight={peak.day}", "      label={peak.value}", "    />", "  )", "}"],
};
const PHASE = { v1: 650, ready1: 1800, prompt2: 2700, v2: 3200, ready2: 4700 };

export default function SplitArtifactDrawer({ state, size = "default" }: { state?: DemoState; size?: "default" | "large" }) {
  return <SplitDrawer key={state ?? "auto"} state={state} size={size} />;
}

function SplitDrawer({ state, size }: { state?: DemoState; size: "default" | "large" }) {
  const reduce = useReducedMotion();
  const [status, setStatus] = useState<"idle" | "running" | "done">(state === "idle" ? "idle" : state === "done" ? "done" : "running");
  const [elapsed, setElapsed] = useState(0);
  const [versionChoice, setVersionChoice] = useState<Version | null>(null);
  const [panelChoice, setPanelChoice] = useState<Panel | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(true);
  const [copied, setCopied] = useState(false);
  const loop = state === "running";
  const total = PHASE.ready2;

  useEffect(() => {
    if (status !== "running") return;
    const start = performance.now();
    const timer = window.setInterval(() => {
      const next = performance.now() - start;
      setElapsed(loop ? next % (total + 900) : Math.min(next, total));
    }, 60);
    const finish = loop ? undefined : window.setTimeout(() => setStatus("done"), total);
    return () => { window.clearInterval(timer); window.clearTimeout(finish); };
  }, [status, loop, total]);

  const now = status === "idle" ? -1 : status === "done" ? total + 500 : elapsed;
  const latest: Version = now >= PHASE.v2 ? 2 : 1;
  const version = versionChoice && versionChoice <= latest ? versionChoice : latest;
  const ready = version === 1 ? now >= PHASE.ready1 : now >= PHASE.ready2;
  const showArtifact = now >= PHASE.v1 && drawerOpen;
  const panel = panelChoice ?? (ready ? "preview" : "code");
  const progress = version === 1
    ? (now - PHASE.v1) / (PHASE.ready1 - PHASE.v1)
    : (now - PHASE.v2) / (PHASE.ready2 - PHASE.v2);
  const lines = FILES[version].slice(0, Math.max(1, Math.ceil(Math.min(1, progress) * FILES[version].length)));
  const spring = reduce ? { duration: 0 } : { type: "spring" as const, duration: 0.34, bounce: 0.08 };

  const restart = () => {
    setElapsed(0);
    setVersionChoice(null);
    setPanelChoice(null);
    setDrawerOpen(true);
    setStatus("running");
  };
  const copyCode = async () => {
    try { await navigator.clipboard.writeText(FILES[version].join("\n")); } catch { /* Preview still works when clipboard access is unavailable. */ }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  return (
    <section aria-label="Chat with artifact" className={`relative mx-auto flex w-full overflow-hidden rounded-[18px] border border-zinc-200 bg-white text-zinc-950 shadow-[0_12px_35px_-25px_rgba(0,0,0,.28)] dark:border-white/[0.1] dark:bg-[#111113] dark:text-zinc-50 ${size === "large" ? "h-[520px] max-w-none" : "h-[440px] max-w-none"} [corner-shape:squircle]`}>
      <div className={`flex min-w-0 flex-col transition-[width,opacity] duration-300 ${showArtifact ? "w-[43%]" : "w-full"}`}>
        <header className="flex h-9 shrink-0 items-center gap-2 border-b border-zinc-100 px-3 dark:border-white/[0.07]">
          <span className="grid size-5 place-items-center rounded-[7px] bg-zinc-100 dark:bg-white/[0.08]"><span className="size-1.5 rounded-full bg-zinc-900 dark:bg-zinc-100" /></span>
          <span className="text-[10px] font-medium tracking-[-0.01em]">Workspace</span>
          <span className="ml-auto flex items-center gap-1 text-[9px] text-zinc-400"><span className={`size-1 rounded-full ${status === "running" ? "animate-pulse bg-emerald-500 motion-reduce:animate-none" : "bg-zinc-300 dark:bg-zinc-600"}`} />{status === "running" ? "working" : status === "done" ? "ready" : "draft"}</span>
        </header>
        <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-hidden px-2.5 py-2.5">
          <Bubble>Chart signups for this week</Bubble>
          {status === "idle" ? <button type="button" onClick={() => setStatus("running")} className="group flex h-7 items-center gap-1.5 self-end rounded-[9px] bg-zinc-950 px-2.5 text-[10px] font-medium text-white transition-[transform,background-color] hover:-translate-y-px hover:bg-zinc-700 active:translate-y-0 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"><ArrowUp className="size-3 transition-transform group-hover:-translate-y-0.5" />Run</button> : null}
          {now >= PHASE.v1 && <ArtifactRow version={1} latest={latest} active={drawerOpen && version === 1} busy={now < PHASE.ready1} onClick={() => { setVersionChoice(1); setDrawerOpen(true); }} />}
          {now >= PHASE.prompt2 && <Bubble>Highlight the strongest day</Bubble>}
          {now >= PHASE.v2 && <ArtifactRow version={2} latest={latest} active={drawerOpen && version === 2} busy={now < PHASE.ready2} onClick={() => { setVersionChoice(2); setDrawerOpen(true); }} />}
          {status === "done" && <p className="mt-auto pl-1 text-[9px] text-zinc-400">Updated the chart and highlighted Thursday.</p>}
        </div>
        <div className="flex h-8 shrink-0 items-center gap-1.5 border-t border-zinc-100 px-2.5 dark:border-white/[0.07]">
          <span className="min-w-0 flex-1 truncate text-[9px] text-zinc-400">Ask for a change…</span>
          <button type="button" aria-label="Replay artifact conversation" onClick={restart} className="grid size-5 place-items-center rounded-md text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-white/10 dark:hover:text-white"><ArrowUp className="size-3" /></button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {showArtifact && <motion.aside key="artifact-drawer" initial={reduce ? { opacity: 0 } : { x: 26, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 18, opacity: 0 }} transition={spring} className="absolute inset-y-0 right-0 flex w-[57%] min-w-0 flex-col border-l border-zinc-200 bg-white dark:border-white/[0.1] dark:bg-[#151517]">
          <header className="flex h-9 shrink-0 items-center gap-1 border-b border-zinc-100 px-2 dark:border-white/[0.07]">
            <span className="mr-auto flex min-w-0 items-center gap-1.5 text-[9px] font-medium"><FileChartColumnIncreasing className="size-3 text-zinc-500" /> <span className="truncate">Weekly signups</span></span>
            {([1, 2] as const).map((item) => <button key={item} type="button" aria-label={`Version ${item}`} aria-pressed={version === item} disabled={item > latest} onClick={() => setVersionChoice(item)} className={`rounded-md px-1.5 py-1 font-mono text-[9px] transition-colors disabled:opacity-35 ${version === item ? "bg-zinc-100 text-zinc-950 dark:bg-white/[0.12] dark:text-white" : "text-zinc-400 hover:bg-zinc-100 hover:text-zinc-800 dark:hover:bg-white/[0.08] dark:hover:text-white"}`}>v{item}</button>)}
            <span className="mx-1 h-3 w-px bg-zinc-200 dark:bg-white/10" />
            <PanelButton label="Preview" pressed={panel === "preview"} disabled={!ready} onClick={() => setPanelChoice("preview")}><Eye className="size-3" /></PanelButton>
            <PanelButton label="Code" pressed={panel === "code"} onClick={() => setPanelChoice("code")}><Code2 className="size-3" /></PanelButton>
            <button type="button" aria-label="Close artifact" onClick={() => setDrawerOpen(false)} className="ml-0.5 grid size-5 place-items-center rounded-md text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-white/10 dark:hover:text-white"><X className="size-3" /></button>
          </header>
          <div className="relative min-h-0 flex-1 overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              {panel === "code" ? <motion.div key={`code-${version}`} initial={reduce ? false : { opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -3 }} transition={{ duration: reduce ? 0 : 0.16 }} className="h-full overflow-auto px-2.5 py-2 font-mono text-[8.5px] leading-[15px] text-zinc-600 dark:text-zinc-300">
                {lines.map((line, i) => <div key={i} className="flex gap-2"><span className="w-3 shrink-0 select-none text-right text-zinc-300 dark:text-zinc-600">{i + 1}</span><span>{line}{!ready && i === lines.length - 1 && <span className="ml-0.5 inline-block h-2.5 w-1 animate-pulse rounded-sm bg-[#FA243E] align-middle motion-reduce:animate-none" />}</span></div>)}
                <button type="button" onClick={copyCode} className="mt-2 inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-[8px] text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-white/10 dark:hover:text-white">{copied ? <Check className="size-2.5 text-emerald-500" /> : <Copy className="size-2.5" />}{copied ? "Copied" : "Copy code"}</button>
              </motion.div> : <motion.div key={`preview-${version}`} initial={reduce ? false : { opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.985 }} transition={{ duration: reduce ? 0 : 0.2 }} className="h-full">
                <ChartPreview version={version} reduce={!!reduce} />
              </motion.div>}
            </AnimatePresence>
            {!ready && <div className="absolute inset-0 grid place-items-center bg-white/55 backdrop-blur-[1px] dark:bg-[#151517]/55"><span className="flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white/90 px-2 py-1 text-[8px] text-zinc-500 shadow-sm dark:border-white/10 dark:bg-zinc-900/90 [corner-shape:squircle]"><LoaderCircle className="size-2.5 animate-spin motion-reduce:animate-none" /> Building preview</span></div>}
          </div>
          <footer className="flex h-7 shrink-0 items-center justify-between border-t border-zinc-100 px-2.5 text-[8px] text-zinc-400 dark:border-white/[0.07]"><span className="flex items-center gap-1"><span className="size-1 rounded-full bg-emerald-500" /> synced</span><button type="button" onClick={() => setDrawerOpen(false)} className="inline-flex items-center gap-0.5 transition-colors hover:text-zinc-900 dark:hover:text-white">Close <ChevronRight className="size-2.5" /></button></footer>
        </motion.aside>}
      </AnimatePresence>
    </section>
  );
}

function Bubble({ children }: { children: string }) {
  return <p className="max-w-[95%] self-end rounded-[10px] rounded-br-[3px] bg-zinc-100 px-2 py-1.5 text-[9px] leading-[13px] dark:bg-white/[0.08]">{children}</p>;
}

function ArtifactRow({ version, latest, active, busy, onClick }: { version: Version; latest: Version; active: boolean; busy: boolean; onClick: () => void }) {
  return <motion.button layout type="button" onClick={onClick} aria-label={`Open signups chart version ${version}`} className={`group flex h-7 w-full shrink-0 items-center gap-1.5 rounded-[9px] border px-2 text-left transition-[border-color,background-color,transform] duration-200 hover:-translate-y-px ${active ? "border-zinc-300 bg-white shadow-[0_2px_8px_-5px_rgba(0,0,0,.25)] dark:border-white/20 dark:bg-white/[0.04]" : "border-zinc-200 hover:border-zinc-300 dark:border-white/[0.08] dark:hover:border-white/20"}`}>
    {busy ? <LoaderCircle className="size-3 shrink-0 animate-spin text-zinc-400 motion-reduce:animate-none" /> : <FileChartColumnIncreasing className="size-3 shrink-0 text-zinc-500" />}
    <span className="truncate text-[9px] font-medium">Weekly signups</span><span className="ml-auto font-mono text-[8px] text-zinc-400">v{version}</span><ChevronRight className={`size-2.5 text-zinc-300 transition-transform group-hover:translate-x-0.5 ${active ? "translate-x-0.5" : ""}`} />
  </motion.button>;
}

function PanelButton({ label, pressed, disabled, onClick, children }: { label: string; pressed: boolean; disabled?: boolean; onClick: () => void; children: React.ReactNode }) {
  return <button type="button" aria-label={label} aria-pressed={pressed} disabled={disabled} onClick={onClick} className={`grid size-5 place-items-center rounded-md transition-[background-color,color,transform] hover:-translate-y-px disabled:opacity-35 ${pressed ? "bg-zinc-100 text-zinc-900 dark:bg-white/[0.12] dark:text-white" : "text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-white/10 dark:hover:text-white"}`}>{children}</button>;
}

function ChartPreview({ version, reduce }: { version: Version; reduce: boolean }) {
  return <div className="flex h-full flex-col px-2.5 pb-2 pt-2.5"><div className="flex items-start justify-between"><div><p className="text-[8px] text-zinc-400">Total this week</p><motion.p key={version} initial={reduce ? false : { opacity: 0, y: 3 }} animate={{ opacity: 1, y: 0 }} className="mt-0.5 font-mono text-[16px] font-medium leading-5 tabular-nums">154 <span className="text-[8px] font-sans font-normal text-emerald-600">+18%</span></motion.p></div><span className="rounded-md border border-zinc-200 px-1.5 py-1 text-[7px] text-zinc-500 dark:border-white/10 dark:text-zinc-400">Last 7 days</span></div>
    <div className="mt-auto flex min-h-0 flex-1 items-end gap-1.5 border-b border-zinc-100 pb-1 dark:border-white/[0.07]" role="img" aria-label="Signups by day, peaking Thursday">{SERIES.map((point, i) => { const peak = i === 3; const highlighted = version === 2 && peak; return <div key={`${point.day}-${i}`} className="flex h-full flex-1 flex-col items-center justify-end gap-1"><div className="relative flex h-[82%] w-full items-end"><motion.div initial={reduce ? false : { height: 0 }} animate={{ height: `${point.value / 68 * 100}%` }} transition={{ type: "spring", duration: 0.48, bounce: 0.08, delay: reduce ? 0 : i * 0.035 }} className={`w-full rounded-t-[4px] transition-colors duration-200 ${highlighted ? "bg-[#FA243E] shadow-[0_3px_8px_-4px_rgba(250,36,62,.7)]" : version === 1 && peak ? "bg-zinc-700 dark:bg-zinc-300" : "bg-zinc-200 dark:bg-white/[0.14]"}`} />{highlighted && <motion.span initial={reduce ? false : { opacity: 0, y: 3 }} animate={{ opacity: 1, y: 0 }} className="absolute -top-4 left-1/2 -translate-x-1/2 rounded bg-zinc-950 px-1 py-px font-mono text-[7px] text-white dark:bg-white dark:text-zinc-950">41</motion.span>}</div><span className={`font-mono text-[7px] ${highlighted ? "font-semibold text-zinc-900 dark:text-white" : "text-zinc-400"}`}>{point.day}</span></div>; })}</div>
    <div className="flex items-center justify-between pt-1.5 text-[7px] text-zinc-400"><span>Signups</span><span className="inline-flex items-center gap-1"><span className={`size-1 rounded-full ${version === 2 ? "bg-[#FA243E]" : "bg-zinc-700 dark:bg-zinc-300"}`} />{version === 2 ? "Peak highlighted" : "Daily total"}</span></div>
  </div>;
}
```
