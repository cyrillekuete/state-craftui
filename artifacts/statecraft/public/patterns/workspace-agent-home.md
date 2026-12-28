# Workspace Agent Home

> Centered assistant welcome with a contextual composer, workspace/source/environment pickers, a source-connection prompt, and clickable starter questions.

- **Slug:** `workspace-agent-home`
- **Category:** Prompt & Input (`prompt-input`)
- **Docs:** https://statecraft.dev/patterns/workspace-agent-home
- **Markdown:** https://statecraft.dev/patterns/workspace-agent-home.md
- **Registry JSON:** https://statecraft.dev/r/workspace-agent-home.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/workspace-agent-home.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** motion, lucide-react

## What is Workspace Agent Home?

Workspace Agent Home is a free Statecraft pattern in Prompt & Input. Centered assistant welcome with a contextual composer, workspace/source/environment pickers, a source-connection prompt, and clickable starter questions.

## When to use it

Use Workspace Agent Home when an AI product needs a clearer prompt, model, command, or context control.

## How to install it with shadcn/CLI

Install Workspace Agent Home with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/workspace-agent-home.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/workspace-agent-home.md or call https://statecraft.dev/api/patterns/workspace-agent-home.

## States

- `idle`
- `running`
- `done`

## Props

- `state`: `"idle" | "running" | "done" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/workspace-agent-home`.
3. Pass `state` from your agent run (`idle` | `running` | `done`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUp,
  AudioLines,
  BarChart3,
  BookOpen,
  Check,
  ChevronDown,
  CircleHelp,
  Code2,
  Database,
  FileText,
  GitBranch,
  Link2,
  LoaderCircle,
  Mic,
  Plus,
  Search,
  Shield,
  X,
} from "lucide-react";

type Menu = "attach" | "workspace" | "source" | "environment" | null;
type State = "idle" | "running" | "done";

const WORKSPACES = ["Atlas workspace", "Mobile app", "Platform team"];
const SOURCES = [
  { label: "Release docs", count: "12,840" },
  { label: "Product handbook", count: "3,206" },
  { label: "Incident archive", count: "8,104" },
];
const ENVIRONMENTS = ["Staging", "Production", "Development"];
const SUGGESTIONS = [
  { icon: BarChart3, label: "Explain signup drop" },
  { icon: GitBranch, label: "Compare releases" },
  { icon: Shield, label: "Summarize incident" },
  { icon: Search, label: "Find API usage" },
];
const FOCUS =
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA243E]";

function NookMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 40"
      className="size-9 text-zinc-900 dark:text-zinc-100"
      fill="currentColor"
    >
      <path d="M17 3.8A16.3 16.3 0 0 0 3.8 17H13a4 4 0 0 0 4-4V3.8ZM23 3.8V13a4 4 0 0 0 4 4h9.2A16.3 16.3 0 0 0 23 3.8ZM3.8 23A16.3 16.3 0 0 0 17 36.2V27a4 4 0 0 0-4-4H3.8ZM27 23a4 4 0 0 0-4 4v9.2A16.3 16.3 0 0 0 36.2 23H27Z" />
    </svg>
  );
}

function RoundIcon({ children }: { children: React.ReactNode }) {
  return (
    <span className="grid size-7 shrink-0 place-items-center rounded-full border border-zinc-200 bg-white text-zinc-600 dark:border-white/10 dark:bg-[#18181B] dark:text-zinc-300">
      {children}
    </span>
  );
}

export default function WorkspaceAgentHome({ state }: { state?: State }) {
  const reduceMotion = useReducedMotion();
  const spring = reduceMotion
    ? { duration: 0 }
    : { type: "spring" as const, duration: 0.3, bounce: 0.12 };
  const [menu, setMenu] = useState<Menu>(null);
  const [workspace, setWorkspace] = useState(WORKSPACES[0]);
  const [source, setSource] = useState(SOURCES[0]);
  const [environment, setEnvironment] = useState(ENVIRONMENTS[0]);
  const [prompt, setPrompt] = useState("");
  const [attachment, setAttachment] = useState(false);
  const [connectVisible, setConnectVisible] = useState(true);
  const [listening, setListening] = useState(false);
  const [sent, setSent] = useState(false);
  const busy = state === "running";
  const completed = sent || state === "done";

  function submit() {
    if (!prompt.trim() || busy) return;
    setSent(true);
    setPrompt("");
  }

  function onPromptKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      submit();
    }
  }

  function selectPrompt(value: string) {
    setPrompt(value);
    setSent(false);
  }

  function menuButton(
    label: string,
    value: string,
    key: Exclude<Menu, null>,
    icon: React.ReactNode,
  ) {
    return (
      <div className="relative">
        <motion.button
          layout
          transition={spring}
          whileTap={reduceMotion ? undefined : { scale: 0.97 }}
          type="button"
          aria-expanded={menu === key}
          onClick={() => setMenu(menu === key ? null : key)}
          className={`flex h-8 max-w-full items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-2.5 text-[12px] text-zinc-800 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-white/10 dark:bg-[#18181B] dark:text-zinc-100 dark:hover:bg-white/[0.08] ${FOCUS}`}
        >
          {icon}
          <span className="max-w-[120px] truncate">{value}</span>
          {key === "source" && (
            <span className="text-zinc-500">{source.count}</span>
          )}
          <motion.span
            animate={{ rotate: menu === key ? 180 : 0 }}
            transition={spring}
            className="shrink-0"
          >
            <ChevronDown className="size-3.5 text-zinc-500" />
          </motion.span>
        </motion.button>
        <AnimatePresence initial={false}>
          {menu === key && (
            <motion.div
              key={`${key}-menu`}
              role="menu"
              aria-label={label}
              initial={reduceMotion ? false : { opacity: 0, y: 5, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 3, scale: 0.98 }
              }
              transition={spring}
              className="absolute bottom-10 left-0 z-20 min-w-44 rounded-xl border border-zinc-200 bg-white p-1 shadow-lg shadow-zinc-900/10 dark:border-white/10 dark:bg-[#18181B] dark:shadow-black/40"
            >
              {(key === "workspace"
                ? WORKSPACES
                : key === "source"
                  ? SOURCES.map((item) => item.label)
                  : ENVIRONMENTS
              ).map((item) => (
                <motion.button
                  type="button"
                  role="menuitem"
                  key={item}
                  whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                  onClick={() => {
                    if (key === "workspace") setWorkspace(item);
                    if (key === "source") {
                      const selected = SOURCES.find(
                        (entry) => entry.label === item,
                      );
                      if (selected) setSource(selected);
                    }
                    if (key === "environment") setEnvironment(item);
                    setMenu(null);
                  }}
                  className="flex h-8 w-full items-center justify-between gap-3 rounded-lg px-2 text-left text-xs text-zinc-700 hover:bg-zinc-100 focus-visible:bg-zinc-100 focus-visible:outline-none dark:text-zinc-200 dark:hover:bg-white/[0.08] dark:focus-visible:bg-white/[0.08]"
                >
                  {item}
                  <AnimatePresence initial={false}>
                    {((key === "workspace" && workspace === item) ||
                      (key === "source" && source.label === item) ||
                      (key === "environment" && environment === item)) && (
                      <motion.span
                        initial={reduceMotion ? false : { scale: 0.7 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0.7 }}
                        transition={spring}
                      >
                        <Check className="size-3.5 text-[#FA243E]" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <section
      aria-label="Nook workspace assistant"
      className="flex min-h-[440px] w-full max-w-none flex-col items-center justify-center px-3 py-5 text-zinc-950 dark:text-zinc-50 sm:px-6 [corner-shape:squircle]"
    >
      <header className="flex flex-col items-center text-center">
        <NookMark />
        <h2 className="mt-3 text-[24px] font-semibold tracking-[-0.045em] sm:text-[27px]">
          Ask your workspace, Maya.
        </h2>
        <p className="mt-1.5 text-[13px] leading-5 text-zinc-500 dark:text-zinc-400 sm:text-[14px]">
          Answers grounded in your team&apos;s knowledge. Your data stays yours.
        </p>
      </header>

      <div className="mt-6 w-full max-w-[900px]">
        <div className="rounded-[18px] border border-zinc-200 bg-white p-3.5 shadow-[0_2px_8px_rgba(24,24,27,0.06)] focus-within:border-[#FA243E]/35 focus-within:shadow-[0_0_0_3px_rgba(250,36,62,0.06)] dark:border-white/[0.09] dark:bg-[#111113] dark:shadow-black/20">
          <AnimatePresence initial={false}>
            {attachment && (
              <motion.div
                layout
                initial={
                  reduceMotion ? false : { opacity: 0, y: 4, scale: 0.97 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={
                  reduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: -3, scale: 0.97 }
                }
                transition={spring}
                className="mb-2 flex w-fit origin-left items-center gap-1.5 rounded-lg bg-zinc-100 px-2 py-1 text-[11px] text-zinc-700 dark:bg-white/[0.08] dark:text-zinc-300"
              >
                <FileText className="size-3" />
                release-notes.md
                <motion.button
                  type="button"
                  aria-label="Remove release-notes.md"
                  whileTap={reduceMotion ? undefined : { scale: 0.88 }}
                  onClick={() => setAttachment(false)}
                  className={`rounded p-0.5 hover:bg-zinc-200 dark:hover:bg-white/10 ${FOCUS}`}
                >
                  <X className="size-3" />
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
          <textarea
            aria-label="Ask Nook about your workspace"
            value={prompt}
            onChange={(event) => {
              setPrompt(event.target.value);
              setSent(false);
            }}
            onKeyDown={onPromptKeyDown}
            placeholder="Ask Nook about your projects, docs, or deployments..."
            rows={2}
            className="block h-[62px] w-full resize-none bg-transparent px-1 py-1 text-[13px] leading-5 text-zinc-900 outline-none placeholder:text-zinc-500 dark:text-zinc-100 dark:placeholder:text-zinc-400"
          />
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <div className="relative">
              <motion.button
                whileHover={reduceMotion ? undefined : { scale: 1.04 }}
                whileTap={reduceMotion ? undefined : { scale: 0.94 }}
                type="button"
                aria-label="Add context"
                aria-expanded={menu === "attach"}
                onClick={() => setMenu(menu === "attach" ? null : "attach")}
                className={`grid size-8 shrink-0 place-items-center rounded-full border border-zinc-200 text-zinc-600 transition-colors hover:bg-zinc-50 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/[0.08] ${FOCUS}`}
              >
                <Plus className="size-4" />
              </motion.button>
              <AnimatePresence initial={false}>
                {menu === "attach" && (
                  <motion.div
                    initial={
                      reduceMotion ? false : { opacity: 0, y: 5, scale: 0.98 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={
                      reduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 3, scale: 0.98 }
                    }
                    transition={spring}
                    className="absolute bottom-10 left-0 z-20 w-40 rounded-xl border border-zinc-200 bg-white p-1 shadow-lg shadow-zinc-900/10 dark:border-white/10 dark:bg-[#18181B]"
                  >
                    <motion.button
                      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setAttachment(true);
                        setMenu(null);
                      }}
                      className="flex h-8 w-full items-center gap-2 rounded-lg px-2 text-left text-xs text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-white/[0.08]"
                    >
                      <FileText className="size-3.5" />
                      Add a project file
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <span className="mx-0.5 h-5 w-px bg-zinc-200 dark:bg-white/10" />
            {menuButton(
              "Choose workspace",
              workspace,
              "workspace",
              <Code2 className="size-3.5 shrink-0" />,
            )}
            {menuButton(
              "Choose a source",
              source.label,
              "source",
              <Database className="size-3.5 shrink-0" />,
            )}
            {menuButton(
              "Choose environment",
              environment,
              "environment",
              <span className="size-2.5 shrink-0 rounded-full bg-sky-500" />,
            )}
            <div className="ml-auto flex items-center gap-1">
              <motion.button
                whileHover={reduceMotion ? undefined : { scale: 1.04 }}
                whileTap={reduceMotion ? undefined : { scale: 0.94 }}
                type="button"
                aria-label={
                  listening ? "Stop voice input" : "Start voice input"
                }
                aria-pressed={listening}
                onClick={() => setListening(!listening)}
                className={`grid size-8 place-items-center rounded-full transition-colors hover:bg-zinc-100 dark:hover:bg-white/[0.08] ${listening ? "bg-rose-50 text-[#FA243E] ring-2 ring-[#FA243E]/15 dark:bg-rose-500/10" : "text-zinc-500 dark:text-zinc-400"} ${FOCUS}`}
              >
                {listening ? (
                  <AudioLines className="size-4" />
                ) : (
                  <Mic className="size-4" />
                )}
              </motion.button>
              <motion.button
                whileHover={reduceMotion ? undefined : { y: -1 }}
                whileTap={reduceMotion ? undefined : { scale: 0.95 }}
                type="button"
                aria-label={busy ? "Nook is answering" : "Send message"}
                disabled={!prompt.trim() || busy}
                onClick={submit}
                className={`grid size-9 place-items-center rounded-full transition-[background-color,color,transform] active:scale-95 ${FOCUS} ${
                  prompt.trim() && !busy
                    ? "bg-[#FA243E] text-white hover:bg-rose-700"
                    : "bg-zinc-100 text-zinc-400 dark:bg-white/[0.08] dark:text-zinc-500"
                }`}
              >
                {busy ? (
                  <LoaderCircle className="size-4 animate-spin motion-reduce:animate-none" />
                ) : completed && !prompt.trim() ? (
                  <Check className="size-4" />
                ) : (
                  <ArrowUp className="size-4" />
                )}
              </motion.button>
            </div>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {connectVisible && (
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, height: 0, y: -3 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={
                reduceMotion
                  ? { opacity: 0, height: 0 }
                  : { opacity: 0, height: 0, y: -3 }
              }
              transition={spring}
              className="overflow-hidden"
            >
              <div className="flex min-h-11 items-center gap-2.5 rounded-b-[18px] bg-zinc-50 px-3.5 dark:bg-white/[0.035]">
                <Link2 className="size-3.5 shrink-0 text-zinc-500 dark:text-zinc-400" />
                <span className="min-w-0 flex-1 truncate text-[12px] text-zinc-600 dark:text-zinc-300">
                  Connect a source to Nook
                </span>
                <div
                  className="hidden items-center gap-1 sm:flex"
                  aria-label="Available integrations"
                >
                  <RoundIcon>
                    <Database className="size-3.5 text-sky-700 dark:text-sky-300" />
                  </RoundIcon>
                  <RoundIcon>
                    <BookOpen className="size-3.5 text-emerald-700 dark:text-emerald-300" />
                  </RoundIcon>
                  <RoundIcon>
                    <GitBranch className="size-3.5 text-violet-700 dark:text-violet-300" />
                  </RoundIcon>
                  <RoundIcon>
                    <FileText className="size-3.5 text-orange-700 dark:text-orange-300" />
                  </RoundIcon>
                  <RoundIcon>
                    <CircleHelp className="size-3.5 text-zinc-600 dark:text-zinc-300" />
                  </RoundIcon>
                </div>
                <motion.button
                  type="button"
                  aria-label="Dismiss source connection prompt"
                  whileTap={reduceMotion ? undefined : { scale: 0.88 }}
                  onClick={() => setConnectVisible(false)}
                  className={`grid size-7 shrink-0 place-items-center rounded-full text-zinc-500 transition-colors hover:bg-zinc-200/70 hover:text-zinc-900 dark:hover:bg-white/10 dark:hover:text-zinc-100 ${FOCUS}`}
                >
                  <X className="size-3.5" />
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence initial={false} mode="wait">
          {busy ? (
            <motion.p
              key="running"
              role="status"
              initial={reduceMotion ? false : { y: 4 }}
              animate={{ y: 0 }}
              exit={reduceMotion ? { y: 0 } : { y: -4 }}
              transition={spring}
              className="mt-3 flex items-center justify-center gap-1.5 text-center text-[12px] text-zinc-500 dark:text-zinc-400"
            >
              Nook is reviewing your workspace
            </motion.p>
          ) : completed ? (
            <motion.p
              key="sent"
              role="status"
              initial={reduceMotion ? false : { y: 4 }}
              animate={{ y: 0 }}
              exit={reduceMotion ? { y: 0 } : { y: -4 }}
              transition={spring}
              className="mt-3 flex items-center justify-center gap-1.5 text-center text-[12px] text-zinc-500 dark:text-zinc-400"
            >
              <motion.span
                initial={reduceMotion ? false : { scale: 0.75 }}
                animate={{ scale: 1 }}
                transition={spring}
                className="text-emerald-600 dark:text-emerald-400"
              >
                <Check className="size-3.5" />
              </motion.span>
              Message sent to Nook
            </motion.p>
          ) : (
            <motion.div
              key="suggestions"
              layout
              initial={reduceMotion ? false : { y: 4 }}
              animate={{ y: 0 }}
              exit={reduceMotion ? { y: 0 } : { y: -4 }}
              transition={spring}
              className="mt-3 flex flex-wrap justify-center gap-2"
            >
              {SUGGESTIONS.map(({ icon: Icon, label }) => (
                <motion.button
                  key={label}
                  type="button"
                  whileHover={reduceMotion ? undefined : { y: -1 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                  transition={spring}
                  onClick={() => selectPrompt(label)}
                  className={`flex h-8 items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 text-[11px] text-zinc-800 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-white/10 dark:bg-[#111113] dark:text-zinc-200 dark:hover:bg-white/[0.06] ${FOCUS}`}
                >
                  <Icon className="size-3.5 shrink-0 text-zinc-500 dark:text-zinc-400" />
                  {label}
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
```
