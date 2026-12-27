# Zero-Shift Streaming Reply

> Token-by-token markdown streaming at a stable height, with Copy and Regenerate actions on completion.

- **Slug:** `zero-shift-streaming-reply`
- **Category:** Streaming & Reasoning (`streaming-reasoning`)
- **Docs:** https://statecraft.dev/patterns/zero-shift-streaming-reply
- **Markdown:** https://statecraft.dev/patterns/zero-shift-streaming-reply.md
- **Registry JSON:** https://statecraft.dev/r/zero-shift-streaming-reply.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/zero-shift-streaming-reply.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** motion, lucide-react

## What is Zero-Shift Streaming Reply?

Zero-Shift Streaming Reply is a free Statecraft pattern in Streaming & Reasoning. Token-by-token markdown streaming at a stable height, with Copy and Regenerate actions on completion.

## When to use it

Use Zero-Shift Streaming Reply when an agent streams tokens, reasoning, or a live plan and the UI must stay stable.

## How to install it with shadcn/CLI

Install Zero-Shift Streaming Reply with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/zero-shift-streaming-reply.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/zero-shift-streaming-reply.md or call https://statecraft.dev/api/patterns/zero-shift-streaming-reply.

## States

- `idle`
- `running`
- `done`

## Props

- `state`: `"idle" | "running" | "done" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/zero-shift-streaming-reply`.
3. Pass `state` from your agent run (`idle` | `running` | `done`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUp, Check, Copy, RefreshCw, Sparkles, Square } from "lucide-react";

type Phase = "idle" | "running" | "done";

const QUESTION = "Why do retried payments charge twice?";
const REPLY = [
  "Retries fail because the **idempotency key** is rebuilt on each attempt. Two changes fix it:",
  "- Create the key **once**, before the loop",
  "- Pass it to every `charge()` call",
  "```ts",
  "const key = crypto.randomUUID();",
  "```",
].join("\n");
const TOKENS = REPLY.match(/\S+\s*/g) ?? [];
const TOKEN_MS = 75;

const BUTTON =
  "flex h-7 items-center gap-1.5 rounded-lg px-2 text-xs font-medium text-zinc-600 transition-colors outline-none hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-[#FA243E] dark:text-zinc-300 dark:hover:bg-white/8 dark:hover:text-zinc-50";

function Words({ text }: { text: string }) {
  return text
    .split(/(?<=\s)(?=\S)/)
    .map((word, index) => (
      <span
        key={index}
        className="opacity-100 transition-opacity duration-200 motion-reduce:transition-none starting:opacity-0"
      >
        {word}
      </span>
    ));
}

/** Inline markdown that tolerates markers which have not been closed yet. */
function inline(source: string): ReactNode[] {
  let text = source;
  if ((text.match(/\*\*/g) ?? []).length % 2) text += "**";
  if ((text.match(/`/g) ?? []).length % 2) text += "`";
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`)/).map((part, index) => {
    if (part.startsWith("**"))
      return (
        <strong key={index} className="font-semibold text-zinc-950 dark:text-zinc-50">
          <Words text={part.slice(2, -2)} />
        </strong>
      );
    if (part.startsWith("`"))
      return (
        <code key={index} className="rounded-[5px] bg-zinc-100 px-1 py-px font-mono text-xs dark:bg-white/8">
          {part.slice(1, -1)}
        </code>
      );
    return <Words key={index} text={part} />;
  });
}

function Markdown({ text }: { text: string }) {
  const blocks: ReactNode[] = [];
  let code: string[] | null = null;
  text.split("\n").forEach((line, index) => {
    if (line.startsWith("```")) {
      if (code) code = null;
      else {
        const lines: string[] = [];
        code = lines;
        blocks.push(
          <pre
            key={index}
            className="mt-2 min-h-[34px] overflow-x-auto rounded-[10px] bg-zinc-100 px-2.5 py-2 font-mono text-[11.5px] leading-[18px] [scrollbar-width:none] dark:bg-white/6"
          >
            <code>{lines}</code>
          </pre>,
        );
      }
    } else if (code) {
      code.push(`${code.length ? "\n" : ""}${line}`);
    } else if (line.startsWith("- ")) {
      blocks.push(
        <div key={index} className="relative mt-1 pl-4">
          <span className="absolute top-[8px] left-1 size-1 rounded-full bg-zinc-400 dark:bg-zinc-500" />
          {inline(line.slice(2))}
        </div>,
      );
    } else if (line) {
      blocks.push(
        <p key={index} className="mb-1.5">
          {inline(line)}
        </p>,
      );
    }
  });
  return <>{blocks}</>;
}

export default function ZeroShiftStreamingReply({
  state,
}: {
  state?: "idle" | "running" | "done" | "error";
}) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("idle");
  const [count, setCount] = useState(0);
  const [copied, setCopied] = useState(false);
  const body = useRef<HTMLDivElement>(null);
  const following = useRef(true);
  const interval = useRef(0);
  const copyTimer = useRef(0);

  function stream(loop = false) {
    window.clearInterval(interval.current);
    let next = 0;
    following.current = true;
    setCount(0);
    setCopied(false);
    setPhase("running");
    interval.current = window.setInterval(() => {
      next += 1;
      if (next <= TOKENS.length) setCount(next);
      else if (!loop) {
        window.clearInterval(interval.current);
        setPhase("done");
      } else if (next > TOKENS.length + 16) {
        next = 0;
        setCount(0);
      }
    }, TOKEN_MS);
  }

  useEffect(() => {
    if (state === "idle") {
      setCount(0);
      setPhase("idle");
    } else if (state === "done") {
      setCount(TOKENS.length);
      setPhase("done");
    } else {
      stream(state === "running");
    }
    return () => {
      window.clearInterval(interval.current);
      window.clearTimeout(copyTimer.current);
    };
  }, [state]);

  // Follow the newest token unless the reader has scrolled up.
  useEffect(() => {
    if (body.current && following.current) body.current.scrollTop = body.current.scrollHeight;
  }, [count]);

  const text = TOKENS.slice(0, count).join("").trimEnd();

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return;
    }
    setCopied(true);
    window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="mx-auto flex h-[440px] w-full max-w-none flex-col overflow-hidden rounded-[18px] border border-zinc-200 bg-white text-left shadow-sm shadow-zinc-900/4 dark:border-white/[0.08] dark:bg-[#111113] [corner-shape:squircle]">
      <div
        ref={body}
        aria-busy={phase === "running"}
        onScroll={(event) => {
          const el = event.currentTarget;
          following.current = el.scrollHeight - el.scrollTop - el.clientHeight < 12;
        }}
        className="min-h-0 flex-1 overflow-y-auto px-4 pt-3.5 pb-2 text-[13px] leading-5 text-zinc-700 [scrollbar-width:thin] dark:text-zinc-300"
      >
        <div className="mb-2.5 flex h-5 items-center gap-1.5 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
          <span className="grid size-5 place-items-center rounded-md bg-rose-50 text-[#FA243E] dark:bg-rose-500/10 dark:text-rose-300">
            <Sparkles className="size-3" />
          </span>
          Assistant
          {phase === "running" && (
            <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-medium text-rose-700 dark:bg-rose-500/10 dark:text-rose-300">
              <span className="size-1.5 animate-pulse rounded-full bg-[#FA243E] motion-reduce:animate-none" />
              Streaming
            </span>
          )}
        </div>
        {phase === "idle" ? (
          <div className="flex h-full flex-col justify-end">
            <p className="text-lg leading-6 font-medium tracking-tight text-balance text-zinc-950 dark:text-zinc-50">
              {QUESTION}
            </p>
          </div>
        ) : (
          <>
            <Markdown text={text} />
            {phase === "running" && count === 0 && (
              <span className="mt-1 block size-2 animate-pulse rounded-full bg-rose-500 motion-reduce:animate-none" />
            )}
          </>
        )}
      </div>

      <div className="flex h-11 shrink-0 items-center px-2.5">
        {phase === "idle" && (
          <button
            type="button"
            onClick={() => stream()}
            className="ml-1.5 flex h-7 items-center gap-1.5 rounded-lg bg-[#FA243E] px-2.5 text-xs font-medium text-white transition-colors outline-none hover:bg-rose-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA243E]"
          >
            <ArrowUp className="size-3.5" />
            Ask
          </button>
        )}
        {phase === "running" && (
          <button
            type="button"
            onClick={() => {
              window.clearInterval(interval.current);
              setPhase("done");
            }}
            className={BUTTON}
          >
            <Square className="size-2.5 fill-current" />
            Stop
          </button>
        )}
        {phase === "done" && (
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.22 }}
            className="flex"
          >
            <button type="button" onClick={copy} className={BUTTON}>
              {copied ? (
                <Check className="size-3.5 text-emerald-500" strokeWidth={2.5} />
              ) : (
                <Copy className="size-3.5" />
              )}
              {copied ? "Copied" : "Copy"}
            </button>
            <button type="button" onClick={() => stream()} className={BUTTON}>
              <RefreshCw className="size-3.5" />
              Regenerate
            </button>
          </motion.div>
        )}
        {phase !== "idle" && (
          <span className="mr-1.5 ml-auto font-mono text-[11px] text-zinc-500 tabular-nums dark:text-zinc-400">
            {count} tok
          </span>
        )}
      </div>
    </div>
  );
}
```
