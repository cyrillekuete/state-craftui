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
import { ArrowUp, ChartColumn, Code2, Eye, LoaderCircle, X } from "lucide-react";

type State = "idle" | "running" | "done" | "error";
type Version = 1 | 2;
type View = "preview" | "code";

const DATA = [
  { day: "M", value: 18 },
  { day: "T", value: 26 },
  { day: "W", value: 22 },
  { day: "T", value: 41 },
  { day: "F", value: 33 },
  { day: "S", value: 14 },
];
const PEAK = 3;

const CODE: Record<Version, string[]> = {
  1: ["export function Signups() {", "  return (", "    <Bars", "      data={week}", '      x="day"', "    />", "  )", "}"],
  2: ["export function Signups() {", "  const top = peak(week)", "  return (", "    <Bars", "      data={week}", "      highlight={top}", "    />", "  )", "}"],
};

// Script timeline in milliseconds.
const T = { v1: 600, v1Ready: 2300, ask: 3100, v2: 3700, v2Ready: 5500, loop: 6900 };

export default function SplitArtifactDrawer({ state }: { state?: State }) {
  return <Drawer key={state ?? "auto"} state={state} />;
}

function Drawer({ state }: { state?: State }) {
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<"idle" | "running" | "done">(
    state === "idle" ? "idle" : state === "done" ? "done" : "running",
  );
  const [clock, setClock] = useState(0);
  const [pickedVersion, setPickedVersion] = useState<Version | null>(null);
  const [pickedView, setPickedView] = useState<View | null>(null);
  const [closed, setClosed] = useState(false);
  const loop = state === "running";

  useEffect(() => {
    if (mode !== "running") return;
    const start = performance.now();
    const tick = setInterval(() => {
      const elapsed = performance.now() - start;
      setClock(loop ? elapsed % T.loop : elapsed);
    }, 80);
    const end = loop ? undefined : setTimeout(() => setMode("done"), T.v2Ready);
    return () => {
      clearInterval(tick);
      clearTimeout(end);
    };
  }, [mode, loop]);

  const now = mode === "done" ? T.loop : mode === "idle" ? -1 : clock;
  const latest: Version = now >= T.v2 ? 2 : 1;
  const version: Version = pickedVersion !== null && pickedVersion <= latest ? pickedVersion : latest;
  const ready = version === 1 ? now >= T.v1Ready : now >= T.v2Ready;
  const view: View = ready ? (pickedView ?? "preview") : "code";
  const written = version === 1 ? (now - T.v1) / (T.v1Ready - T.v1) : (now - T.v2) / (T.v2Ready - T.v2);
  const code = CODE[version].slice(0, Math.max(1, Math.ceil(Math.min(1, written) * CODE[version].length)));
  const open = now >= T.v1 && !closed;
  const spring = reduce ? { duration: 0 } : { type: "spring" as const, duration: 0.28, bounce: 0.08 };

  function show(v: Version) {
    setPickedVersion(v);
    setClosed(false);
  }

  const control =
    "grid h-6 min-w-6 place-items-center rounded-md px-1 text-[11px] transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 disabled:opacity-35";
  const on = "bg-zinc-200 text-zinc-950 dark:bg-white/[0.14] dark:text-zinc-50";
  const off = "text-zinc-500 enabled:hover:text-zinc-950 dark:text-zinc-400 dark:enabled:hover:text-zinc-50";

  return (
    <section
      aria-label="Chat with artifact"
      className="relative h-[224px] w-full max-w-md overflow-hidden rounded-2xl border border-zinc-200 bg-white text-zinc-950 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50"
    >
      <div className="flex h-full w-[42%] flex-col gap-2 overflow-y-auto p-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <Bubble>Chart signups for this week</Bubble>
        {mode === "idle" && (
          <button
            type="button"
            onClick={() => setMode("running")}
            className="flex h-8 items-center justify-center gap-1.5 self-end rounded-[10px] bg-blue-600 px-3 text-xs font-medium text-zinc-50 hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <ArrowUp aria-hidden className="size-3" />
            Send
          </button>
        )}
        {now >= T.v1 && (
          <ArtifactChip version={1} busy={now < T.v1Ready} active={open && version === 1} onClick={() => show(1)} />
        )}
        {now >= T.ask && <Bubble>Make the best day stand out</Bubble>}
        {now >= T.v2 && (
          <ArtifactChip version={2} busy={now < T.v2Ready} active={open && version === 2} onClick={() => show(2)} />
        )}
      </div>

      {mode === "idle" && (
        <div
          aria-hidden
          className="absolute inset-y-2.5 right-2.5 grid w-[53%] place-items-center rounded-xl border border-dashed border-zinc-200 dark:border-white/[0.1]"
        >
          <ChartColumn className="size-5 text-zinc-300 dark:text-zinc-600" />
        </div>
      )}

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ x: reduce ? 0 : "100%", opacity: reduce ? 0 : 1 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: reduce ? 0 : "100%", opacity: reduce ? 0 : 1 }}
            transition={spring}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                e.stopPropagation();
                setClosed(true);
              }
            }}
            className="absolute inset-y-0 right-0 flex w-[58%] flex-col border-l border-zinc-200 bg-zinc-50 dark:border-white/[0.08] dark:bg-[#18181B]"
          >
            <header className="flex h-9 shrink-0 items-center gap-0.5 border-b border-zinc-200 px-1.5 dark:border-white/[0.08]">
              {([1, 2] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  aria-label={`Version ${v}`}
                  aria-pressed={version === v}
                  disabled={v > latest}
                  onClick={() => setPickedVersion(v)}
                  className={`${control} font-mono ${version === v ? on : off}`}
                >
                  v{v}
                </button>
              ))}
              <span className="mx-auto" />
              <button
                type="button"
                aria-label="Preview"
                aria-pressed={view === "preview"}
                disabled={!ready}
                onClick={() => setPickedView("preview")}
                className={`${control} ${view === "preview" ? on : off}`}
              >
                <Eye aria-hidden className="size-3.5" />
              </button>
              <button
                type="button"
                aria-label="Code"
                aria-pressed={view === "code"}
                onClick={() => setPickedView("code")}
                className={`${control} ${view === "code" ? on : off}`}
              >
                <Code2 aria-hidden className="size-3.5" />
              </button>
              <button type="button" aria-label="Close artifact" onClick={() => setClosed(true)} className={`${control} ${off}`}>
                <X aria-hidden className="size-3.5" />
              </button>
            </header>

            <div className="relative min-h-0 flex-1">
              {view === "code" ? (
                <pre
                  tabIndex={0}
                  aria-label={`Version ${version} code`}
                  className="h-full overflow-auto p-2.5 font-mono text-[10.5px] leading-[17px] text-zinc-700 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-600 dark:text-zinc-300"
                >
                  {code.map((line, i) => (
                    <span key={i} className="block">
                      {line}
                      {!ready && i === code.length - 1 && (
                        <span className="ml-0.5 inline-block h-3 w-1.5 animate-pulse bg-blue-500 align-middle motion-reduce:animate-none" />
                      )}
                    </span>
                  ))}
                </pre>
              ) : (
                <Preview key={version} version={version} reduce={!!reduce} />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Bubble({ children }: { children: string }) {
  return (
    <p className="shrink-0 self-end rounded-xl rounded-br-[4px] bg-zinc-100 px-2.5 py-1.5 text-[11.5px] leading-4 dark:bg-white/[0.08]">
      {children}
    </p>
  );
}

function ArtifactChip({
  version,
  busy,
  active,
  onClick,
}: {
  version: Version;
  busy: boolean;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Open signups chart version ${version}`}
      className={`flex h-8 w-full shrink-0 items-center gap-1.5 rounded-[10px] border px-2 text-[11px] transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 ${
        active
          ? "border-zinc-400 dark:border-white/25"
          : "border-zinc-200 hover:border-zinc-300 dark:border-white/[0.08] dark:hover:border-white/[0.16]"
      }`}
    >
      {busy ? (
        <LoaderCircle aria-hidden className="size-3 shrink-0 animate-spin text-blue-500 motion-reduce:animate-none" />
      ) : (
        <ChartColumn aria-hidden className="size-3 shrink-0 text-emerald-500" />
      )}
      <span className="truncate font-medium">Signups</span>
      <span className="ml-auto font-mono text-zinc-500 dark:text-zinc-400">v{version}</span>
    </button>
  );
}

function Preview({ version, reduce }: { version: Version; reduce: boolean }) {
  return (
    <div className="flex h-full flex-col p-3">
      <p className="text-[11px] text-zinc-500 dark:text-zinc-400">{version === 2 ? "Best day, Thursday" : "Signups"}</p>
      <p className="font-mono text-lg font-medium leading-6 tabular-nums">{version === 2 ? "41" : "154"}</p>
      <div className="mt-2 flex min-h-0 flex-1 items-end gap-1.5" role="img" aria-label="Bar chart of signups by day, highest on Thursday">
        {DATA.map((d, i) => (
          <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
            <motion.div
              initial={reduce ? false : { scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ type: "spring", duration: 0.28, bounce: 0.1, delay: i * 0.025 }}
              style={{ height: `${(d.value / 41) * 80}%` }}
              className={`w-full origin-bottom rounded-[3px] ${
                version === 2
                  ? i === PEAK
                    ? "bg-blue-600"
                    : "bg-zinc-200 dark:bg-white/[0.14]"
                  : "bg-zinc-400 dark:bg-zinc-500"
              }`}
            />
            <span className="font-mono text-[10px] leading-3 text-zinc-500 dark:text-zinc-400">{d.day}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
```
