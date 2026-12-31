# Ask AI Answer Follow-Up

> An autoplaying answer that streams into a growing card, with citations, selection-to-reply context, follow-up suggestions, and a draggable Speed toggle.

- **Slug:** `ask-ai-answer-followup`
- **Category:** Prompt & Input (`prompt-input`)
- **Docs:** https://statecraft.dev/patterns/ask-ai-answer-followup
- **Markdown:** https://statecraft.dev/patterns/ask-ai-answer-followup.md
- **Registry JSON:** https://statecraft.dev/r/ask-ai-answer-followup.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/ask-ai-answer-followup.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** motion, lucide-react

## What is Ask AI Answer Follow-Up?

Ask AI Answer Follow-Up is a free Statecraft pattern in Prompt & Input. An autoplaying answer that streams into a growing card, with citations, selection-to-reply context, follow-up suggestions, and a draggable Speed toggle.

## When to use it

Use Ask AI Answer Follow-Up when an AI product needs a clearer prompt, model, command, or context control.

## How to install it with shadcn/CLI

Install Ask AI Answer Follow-Up with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/ask-ai-answer-followup.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/ask-ai-answer-followup.md or call https://statecraft.dev/api/patterns/ask-ai-answer-followup.

## States

- `idle`
- `running`
- `done`

## Props

- `state`: `"idle" | "running" | "done" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/ask-ai-answer-followup`.
3. Pass `state` from your agent run (`idle` | `running` | `done`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BookOpen,
  Check,
  ChevronDown,
  Clock3,
  FileText,
  Gauge,
  Link2,
  LoaderCircle,
  MoreHorizontal,
  Paperclip,
  Quote,
  Search,
  Sparkles,
  SquarePen,
  X,
  Zap,
} from "lucide-react";

const FOLLOW_UPS = [
  "What are the essential components included in most design systems?",
  "How do you ensure consistency in components across different platforms?",
  "What criteria are used to decide whether a new component should be added to a design system?",
  "How do you handle version control and updates for components in a design system?",
];

const ANSWER_PAGES = [
  {
    lead: "A design system brings together shared tokens, patterns, and guidance. ",
    quote: "It gives teams a common language",
    tail: " to build accessible, consistent product experiences.",
    citations: [
      {
        title: "Design system foundations",
        domain: "Design practice",
        excerpt:
          "A shared foundation of tokens, components, and principles helps teams make consistent product decisions.",
      },
      {
        title: "Accessible component guidelines",
        domain: "Product handbook",
        excerpt:
          "Document component behavior and accessibility requirements alongside implementation guidance.",
      },
    ],
  },
  {
    lead: "Design systems are essential frameworks ",
    quote: "design systems consist of reusable components",
    tail: " and clear standards for how to use them, ensuring a consistent user experience across a team.",
    citations: [
      {
        title: "Design systems overview",
        domain: "Design practice",
        excerpt:
          "Design systems standardize the process of creating digital products with reusable patterns and shared guidance.",
      },
      {
        title: "Component contribution guide",
        domain: "Product handbook",
        excerpt:
          "Clear ownership, review criteria, and versioning keep a component library coherent as it grows.",
      },
    ],
  },
];

const SOURCES = [
  "Design system overview",
  "Component contribution guide",
  "Accessibility checklist",
];
const INITIAL_QUESTION = "What are design systems?";

const FOCUS =
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA243E]";

type AnswerPage = (typeof ANSWER_PAGES)[number];
type Menu = "more" | "tools" | "sources" | "history" | null;
type Flow = "draft" | "sending" | "answering" | "ready";
type SpeedDrag = {
  pointerId: number;
  startX: number;
  startPosition: number;
  max: number;
  moved: boolean;
};
type ReplySelection = { text: string; top: number; left: number };

export default function AskAiAnswerFollowup({
  state,
}: {
  state?: "idle" | "running" | "done" | "error";
}) {
  const reduceMotion = useReducedMotion();
  const spring = reduceMotion
    ? { duration: 0 }
    : { type: "spring" as const, duration: 0.28, bounce: 0.12 };
  const sourceDetailsId = useId();
  const keyboardHintId = useId();
  const cardRef = useRef<HTMLElement>(null);
  const answerTextRef = useRef<HTMLDivElement>(null);
  const composerRef = useRef<HTMLTextAreaElement>(null);
  const speedToggleRef = useRef<HTMLButtonElement>(null);
  const speedDrag = useRef<SpeedDrag | null>(null);
  const ignoreSpeedClick = useRef(false);
  const autoTimers = useRef<number[]>([]);
  const autoRun = useRef(false);
  const autoCancelled = useRef(false);
  const previousState = useRef(state);
  const enteringAutoplay =
    previousState.current !== state && state === undefined;
  if (previousState.current !== state) {
    previousState.current = state;
    autoCancelled.current = false;
  }
  const [saved, setSaved] = useState(state === "done");
  const [flow, setFlow] = useState<Flow>(
    state === "done" ? "ready" : state === "running" ? "answering" : "draft",
  );
  const [hasAnswer, setHasAnswer] = useState(
    state === "done" || state === "running",
  );
  const [showFollowUps, setShowFollowUps] = useState(state === "done");
  const [answerProgress, setAnswerProgress] = useState(
    state === "done" ? 4 : state === "running" ? 1 : 0,
  );
  const [replySelection, setReplySelection] = useState<ReplySelection | null>(
    null,
  );
  const [selected, setSelected] = useState(1);
  const [prompt, setPrompt] = useState(
    state === "done" || state === "running" ? "/suggest" : INITIAL_QUESTION,
  );
  const [context, setContext] = useState(false);
  const [contextText, setContextText] = useState(ANSWER_PAGES[1].quote);
  const [attachment, setAttachment] = useState(false);
  const [speed, setSpeed] = useState(true);
  const [speedDragPosition, setSpeedDragPosition] = useState<number | null>(
    null,
  );
  const [autoSend, setAutoSend] = useState(false);
  const [answerIndex, setAnswerIndex] = useState(2);
  const [question, setQuestion] = useState(INITIAL_QUESTION);
  const [customAnswers, setCustomAnswers] = useState<AnswerPage[] | null>(null);
  const [history, setHistory] = useState([INITIAL_QUESTION]);
  const [activeMenu, setActiveMenu] = useState<Menu>(null);
  const [selectedSource, setSelectedSource] = useState("");
  const [openCitation, setOpenCitation] = useState<number | null>(null);
  const [sent, setSent] = useState("");
  const answer =
    customAnswers?.[answerIndex - 1] ?? ANSWER_PAGES[answerIndex - 1]!;
  const citation = openCitation
    ? answer.citations[openCitation - 1]
    : undefined;

  function clearAutoTimers() {
    autoTimers.current.forEach((timer) => window.clearTimeout(timer));
    autoTimers.current = [];
  }

  function later(ms: number, callback: () => void) {
    autoTimers.current.push(window.setTimeout(callback, ms));
  }

  function stopAutoplay() {
    const pendingAutoplay =
      state === undefined && (flow !== "ready" || enteringAutoplay);
    if (!autoRun.current && !pendingAutoplay) return;
    autoCancelled.current = true;
    autoRun.current = false;
    clearAutoTimers();
    setAutoSend(false);
    setSent("");
    if (hasAnswer) {
      setFlow("ready");
      setAnswerProgress(4);
      setShowFollowUps(true);
      setContext(false);
      setPrompt((value) => value || "/suggest");
    } else {
      setFlow("draft");
      setPrompt((value) => value || INITIAL_QUESTION);
    }
  }

  function onSpeedPointerDown(event: ReactPointerEvent<HTMLButtonElement>) {
    if (!event.isPrimary) return;
    ignoreSpeedClick.current = false;
    const track = event.currentTarget.parentElement;
    if (!track) return;
    const trackStyle = window.getComputedStyle(track);
    const max = Math.max(
      0,
      track.clientWidth -
        parseFloat(trackStyle.paddingLeft) -
        parseFloat(trackStyle.paddingRight) -
        event.currentTarget.offsetWidth,
    );
    const startPosition = speed ? max : 0;
    speedDrag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startPosition,
      max,
      moved: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    setSpeedDragPosition(startPosition);
  }

  function onSpeedPointerMove(event: ReactPointerEvent<HTMLButtonElement>) {
    const drag = speedDrag.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const delta = event.clientX - drag.startX;
    drag.moved ||= Math.abs(delta) > 3;
    setSpeedDragPosition(
      Math.max(0, Math.min(drag.max, drag.startPosition + delta)),
    );
  }

  function onSpeedPointerUp(event: ReactPointerEvent<HTMLButtonElement>) {
    const drag = speedDrag.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const position = Math.max(
      0,
      Math.min(drag.max, drag.startPosition + event.clientX - drag.startX),
    );
    if (drag.moved) {
      ignoreSpeedClick.current = true;
      window.setTimeout(() => {
        ignoreSpeedClick.current = false;
      }, 0);
      setSpeed(position >= drag.max / 2);
    }
    speedDrag.current = null;
    setSpeedDragPosition(null);
  }

  function updateReplySelection() {
    const selection = window.getSelection();
    const text = selection?.toString().trim() ?? "";
    const range = selection?.rangeCount ? selection.getRangeAt(0) : null;
    const answerText = answerTextRef.current;
    const card = cardRef.current;
    if (
      !text ||
      !range ||
      !answerText?.contains(range.commonAncestorContainer) ||
      !card
    ) {
      setReplySelection(null);
      return;
    }

    const rangeRect = range.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    if (!rangeRect.width || !rangeRect.height) {
      setReplySelection(null);
      return;
    }
    const scaleX = cardRect.width / card.offsetWidth || 1;
    const scaleY = cardRect.height / card.offsetHeight || 1;
    setReplySelection({
      text,
      left: Math.max(
        42 / scaleX,
        Math.min(
          card.offsetWidth - 42 / scaleX,
          (rangeRect.left - cardRect.left + rangeRect.width / 2) / scaleX,
        ),
      ),
      top: Math.max(
        46 / scaleY,
        (rangeRect.top - cardRect.top) / scaleY - 38 / scaleY,
      ),
    });
  }

  useEffect(() => {
    document.addEventListener("selectionchange", updateReplySelection);
    window.addEventListener("scroll", updateReplySelection, true);
    return () => {
      document.removeEventListener("selectionchange", updateReplySelection);
      window.removeEventListener("scroll", updateReplySelection, true);
    };
  }, []);

  useEffect(() => {
    if (window.getSelection()?.toString()) updateReplySelection();
  }, [answerProgress]);

  function chooseFollowUp(index: number) {
    setSelected(index);
    setPrompt(FOLLOW_UPS[index] ?? "");
    setShowFollowUps(false);
    setActiveMenu(null);
    composerRef.current?.focus();
  }

  function onFollowUpKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      setShowFollowUps(false);
    } else if (
      !(event.target instanceof HTMLButtonElement) ||
      !event.target.hasAttribute("data-follow-up-item")
    ) {
      return;
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setSelected(
        (value) => (value + step + FOLLOW_UPS.length) % FOLLOW_UPS.length,
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      chooseFollowUp(selected);
    }
  }

  function submitPrompt(isAuto = false) {
    const value = prompt.trim();
    if (
      !value ||
      value === "/suggest" ||
      state === "running" ||
      flow === "sending" ||
      flow === "answering"
    ) {
      return;
    }
    if (!isAuto) {
      autoRun.current = false;
      clearAutoTimers();
    }
    const isFollowUp = hasAnswer;
    const topic = value.replace(/[?.!]+$/, "");
    const nextAnswers: AnswerPage[] | null = isFollowUp
      ? [
          {
            lead: "A useful starting point is to ",
            quote: "make the key decisions explicit",
            tail: ` for ${topic.toLowerCase()}. Shared guidance helps teams apply those decisions consistently.`,
            citations: ANSWER_PAGES[0].citations,
          },
          {
            lead: "For this follow-up, focus on ",
            quote: "shared tokens, accessible components, and clear ownership",
            tail: ". Document the guidance and review changes across the team so the system stays consistent.",
            citations: ANSWER_PAGES[1].citations,
          },
        ]
      : null;
    setQuestion(value);
    setCustomAnswers(nextAnswers);
    setAnswerIndex(isFollowUp ? 1 : 2);
    setHistory((items) =>
      [value, ...items.filter((item) => item !== value)].slice(0, 5),
    );
    setHasAnswer(false);
    setAnswerProgress(0);
    setFlow("sending");
    setAutoSend(true);
    setPrompt("");
    setShowFollowUps(false);
    setContext(false);
    setReplySelection(null);
    setOpenCitation(null);
    setActiveMenu(null);
    setSent("");
    later(reduceMotion ? 0 : 260, () => {
      setAutoSend(false);
      setHasAnswer(true);
      setFlow("answering");
      setSent("Writing answer…");
      setAnswerProgress(1);
      const chunkDelay = reduceMotion ? 180 : 420;
      const revealChunk = (progress: number) => {
        later(chunkDelay, () => {
          const nextProgress = progress + 1;
          setAnswerProgress(nextProgress);
          if (nextProgress < 4) {
            revealChunk(nextProgress);
            return;
          }
          setFlow("ready");
          setShowFollowUps(true);
          setContext(false);
          setPrompt("/suggest");
          setSent(isFollowUp ? "Follow-up answered" : "");
          autoRun.current = false;
          clearAutoTimers();
        });
      };
      revealChunk(1);
    });
  }

  useEffect(() => {
    clearAutoTimers();
    setSaved(state === "done");
    setFlow(
      state === "done" ? "ready" : state === "running" ? "answering" : "draft",
    );
    setHasAnswer(state === "done" || state === "running");
    setShowFollowUps(state === "done");
    setAnswerProgress(state === "done" ? 4 : state === "running" ? 1 : 0);
    setReplySelection(null);
    setQuestion(INITIAL_QUESTION);
    setCustomAnswers(null);
    setAnswerIndex(2);
    setPrompt(
      state === "done" || state === "running" ? "/suggest" : INITIAL_QUESTION,
    );
    setContext(false);
    setContextText(ANSWER_PAGES[1].quote);
    setSpeed(true);
    setAttachment(false);
    setSent(state === "running" ? "Writing answer…" : "");
    setOpenCitation(null);
    setActiveMenu(null);
    setSelectedSource("");
    autoRun.current = state === undefined && !autoCancelled.current;
    if (autoRun.current) {
      later(1100, () => submitPrompt(true));
    }
    return () => {
      clearAutoTimers();
      autoRun.current = false;
    };
  }, [state]);

  function copyText(value: string, success: string, failure: string) {
    if (!navigator.clipboard) {
      setSent(failure);
      setActiveMenu(null);
      return;
    }
    void navigator.clipboard
      .writeText(value)
      .then(() => setSent(success))
      .catch(() => setSent(failure));
    setActiveMenu(null);
  }

  function applyPromptTool(value: string) {
    setPrompt(value);
    setActiveMenu(null);
    setShowFollowUps(false);
    composerRef.current?.focus();
  }

  return (
    <section
      ref={cardRef}
      aria-label="Ask AI answer and follow-up"
      onPointerDownCapture={stopAutoplay}
      onKeyDownCapture={stopAutoplay}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setActiveMenu(null);
          setOpenCitation(null);
        }
      }}
      className="relative mx-auto w-full max-w-[724px] overflow-visible rounded-[19px] border border-zinc-200/90 bg-white text-zinc-900 shadow-[0_20px_55px_rgba(24,24,27,0.12)] dark:border-white/[0.08] dark:bg-[#28282a] dark:text-zinc-100 dark:shadow-[0_20px_55px_rgba(0,0,0,0.34)] [corner-shape:squircle]"
    >
      <header className="flex h-10 items-center justify-between border-b border-zinc-100 px-3.5 dark:border-white/[0.07]">
        <div className="flex items-center gap-2">
          <Sparkles className="size-4 text-[#FA243E]" strokeWidth={1.7} />
          <span className="text-[12px] font-semibold tracking-[-0.01em]">
            Ask AI
          </span>
          <span className="rounded-md bg-zinc-100 px-1.5 py-0.5 text-[10px] text-zinc-500 dark:bg-white/[0.07] dark:text-zinc-400">
            Q&amp;A Beta
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-pressed={saved}
            disabled={!hasAnswer}
            onClick={() => setSaved((value) => !value)}
            className={`flex h-7 items-center gap-1 rounded-lg px-2 text-[12px] transition-colors hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-40 dark:hover:bg-rose-500/10 ${FOCUS} ${
              saved
                ? "text-emerald-600 dark:text-emerald-400"
                : "text-[#FA243E]"
            }`}
          >
            <Check className="size-3.5" strokeWidth={2} />
            {saved ? "Saved" : "Save"}
          </button>
          <button
            type="button"
            aria-label="Copy answer link"
            disabled={!hasAnswer}
            onClick={() =>
              copyText(
                window.location.href,
                "Answer link copied",
                "Could not copy answer link",
              )
            }
            className={`grid size-7 place-items-center rounded-lg text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 disabled:cursor-not-allowed disabled:opacity-40 dark:text-zinc-400 dark:hover:bg-white/[0.08] dark:hover:text-zinc-100 ${FOCUS}`}
          >
            <Link2 className="size-3.5" />
          </button>
          <div className="relative">
            <button
              type="button"
              aria-label="More answer options"
              aria-expanded={activeMenu === "more"}
              disabled={!hasAnswer}
              onClick={() =>
                setActiveMenu((value) => (value === "more" ? null : "more"))
              }
              className={`grid size-7 place-items-center rounded-lg text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 disabled:cursor-not-allowed disabled:opacity-40 dark:text-zinc-400 dark:hover:bg-white/[0.08] dark:hover:text-zinc-100 ${FOCUS}`}
            >
              <MoreHorizontal className="size-4" />
            </button>
            <AnimatePresence>
              {activeMenu === "more" && (
                <motion.div
                  role="menu"
                  aria-label="Answer actions"
                  initial={
                    reduceMotion ? false : { opacity: 0, y: -4, scale: 0.98 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -3 }}
                  transition={spring}
                  className="absolute top-8 right-0 z-40 w-44 rounded-xl border border-zinc-200 bg-white p-1 shadow-lg dark:border-white/10 dark:bg-zinc-900"
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() =>
                      copyText(
                        `${answer.lead}${answer.quote}${answer.tail}`,
                        "Answer copied",
                        "Could not copy answer",
                      )
                    }
                    className={`flex h-8 w-full items-center gap-2 rounded-lg px-2 text-left text-xs hover:bg-zinc-100 dark:hover:bg-white/[0.08] ${FOCUS}`}
                  >
                    <FileText className="size-3.5" /> Copy answer
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setSaved((value) => !value);
                      setActiveMenu(null);
                    }}
                    className={`flex h-8 w-full items-center gap-2 rounded-lg px-2 text-left text-xs hover:bg-zinc-100 dark:hover:bg-white/[0.08] ${FOCUS}`}
                  >
                    <Check className="size-3.5" />{" "}
                    {saved ? "Remove saved answer" : "Save answer"}
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setShowFollowUps(false);
                      setActiveMenu(null);
                    }}
                    className={`flex h-8 w-full items-center gap-2 rounded-lg px-2 text-left text-xs hover:bg-zinc-100 dark:hover:bg-white/[0.08] ${FOCUS}`}
                  >
                    <X className="size-3.5" /> Hide suggestions
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {replySelection && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={spring}
            style={{ left: replySelection.left, top: replySelection.top }}
            className="absolute z-50"
          >
            <div className="-translate-x-1/2">
              <button
                type="button"
                aria-label={`Reply with selected text: ${replySelection.text}`}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => {
                  setContextText(replySelection.text);
                  setContext(true);
                  setReplySelection(null);
                  window.getSelection()?.removeAllRanges();
                  composerRef.current?.focus();
                }}
                className={`flex h-7 items-center gap-1 rounded-full bg-zinc-100 px-2.5 text-[11px] font-semibold text-zinc-800 shadow-md transition-[transform,background-color] hover:bg-zinc-200 active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100 dark:bg-zinc-600 dark:text-zinc-50 dark:hover:bg-zinc-500 ${FOCUS}`}
              >
                <Quote className="size-3 fill-current" />
                Reply
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative flex flex-col gap-3 p-4 sm:p-[18px]">
        {hasAnswer && (
          <>
            <p className="text-center text-[11px] text-zinc-500 dark:text-zinc-400">
              Today 4:08 PM
            </p>
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={spring}
              className="ml-auto w-fit max-w-[85%] rounded-full bg-zinc-100 px-3.5 py-2 text-[12px] leading-4 text-zinc-800 dark:bg-white/[0.09] dark:text-zinc-100"
            >
              {question}
            </motion.div>
            <div className="flex items-center gap-1 text-[10px] text-zinc-500 dark:text-zinc-400">
              <button
                type="button"
                aria-label="Previous answer"
                onClick={() => {
                  setOpenCitation(null);
                  setAnswerIndex((value) => Math.max(1, value - 1));
                }}
                disabled={answerIndex === 1}
                className={`grid size-4 place-items-center rounded hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40 dark:hover:bg-white/10 ${FOCUS}`}
              >
                <ArrowLeft className="size-2.5" />
              </button>
              <span className="tabular-nums">{answerIndex} / 2</span>
              <button
                type="button"
                aria-label="Next answer"
                onClick={() => {
                  setOpenCitation(null);
                  setAnswerIndex((value) => Math.min(2, value + 1));
                }}
                disabled={answerIndex === 2}
                className={`grid size-4 place-items-center rounded hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40 dark:hover:bg-white/10 ${FOCUS}`}
              >
                <ArrowRight className="size-2.5" />
              </button>
            </div>
            <div
              ref={answerTextRef}
              className="relative w-full max-w-[558px] rounded-[16px] border border-zinc-200/80 bg-white/95 px-3 py-2 text-[12px] leading-[20px] text-zinc-700 shadow-[0_2px_8px_rgba(24,24,27,0.04)] dark:border-white/[0.08] dark:bg-[#303033] dark:text-zinc-200 [corner-shape:squircle]"
            >
              <motion.p
                key={`${answerIndex}-${question}`}
                initial={reduceMotion ? false : { opacity: 0, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                transition={spring}
                tabIndex={0}
                aria-live="polite"
                onMouseUp={updateReplySelection}
                onKeyUp={updateReplySelection}
              >
                {answerProgress >= 1 && answer.lead}
                {answerProgress >= 2 && (
                  <>
                    {" "}
                    <button
                      type="button"
                      aria-label="Citation 1"
                      aria-expanded={openCitation === 1}
                      aria-describedby={
                        openCitation === 1 ? sourceDetailsId : undefined
                      }
                      onClick={() =>
                        setOpenCitation((value) => (value === 1 ? null : 1))
                      }
                      className={`inline-grid size-4 place-items-center rounded-full bg-[#FA243E] text-[10px] font-semibold leading-none text-white align-[1px] transition-transform active:scale-90 motion-reduce:transition-none ${FOCUS}`}
                    >
                      1
                    </button>{" "}
                    {answer.quote === ANSWER_PAGES[1].quote
                      ? "that streamline and standardize the process of creating digital products. At their core, "
                      : ""}
                  </>
                )}
                {answerProgress >= 3 && (
                  <button
                    type="button"
                    aria-label={`Select quote: ${answer.quote}`}
                    aria-pressed={context && contextText === answer.quote}
                    onClick={() => {
                      setContextText(answer.quote);
                      setContext(true);
                    }}
                    className={`rounded-sm text-[#d81936] underline decoration-[#FA243E]/30 underline-offset-2 hover:decoration-[#FA243E] dark:text-rose-300 ${FOCUS}`}
                  >
                    {answer.quote}
                  </button>
                )}
                {answerProgress >= 4 && (
                  <>
                    {" "}
                    {answer.tail}{" "}
                    <button
                      type="button"
                      aria-label="Citation 2"
                      aria-expanded={openCitation === 2}
                      aria-describedby={
                        openCitation === 2 ? sourceDetailsId : undefined
                      }
                      onClick={() =>
                        setOpenCitation((value) => (value === 2 ? null : 2))
                      }
                      className={`inline-grid size-4 place-items-center rounded-full bg-zinc-100 text-[10px] text-zinc-600 transition-transform active:scale-90 motion-reduce:transition-none dark:bg-white/10 dark:text-zinc-300 ${FOCUS}`}
                    >
                      2
                    </button>
                  </>
                )}
              </motion.p>
              <AnimatePresence>
                {citation && openCitation && (
                  <motion.div
                    id={sourceDetailsId}
                    role="dialog"
                    aria-label={`Citation ${openCitation}: ${citation.title}`}
                    initial={
                      reduceMotion ? false : { opacity: 0, y: 4, scale: 0.98 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 3 }}
                    transition={spring}
                    className="absolute top-full left-3 z-30 mt-2 w-[min(250px,calc(100%-24px))] rounded-xl border border-zinc-200 bg-white p-3 shadow-lg dark:border-white/10 dark:bg-zinc-900"
                  >
                    <div className="flex items-start gap-2">
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium">{citation.title}</p>
                        <p className="mt-0.5 text-[10px] text-zinc-500 dark:text-zinc-400">
                          {citation.domain}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label="Close citation"
                        onClick={() => setOpenCitation(null)}
                        className={`grid size-5 place-items-center rounded hover:bg-zinc-100 dark:hover:bg-white/10 ${FOCUS}`}
                      >
                        <X className="size-3" />
                      </button>
                    </div>
                    <p className="mt-2 text-[11px] leading-4 text-zinc-600 dark:text-zinc-300">
                      {citation.excerpt}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </>
        )}

        <AnimatePresence>
          {activeMenu === "tools" && (
            <motion.div
              role="menu"
              aria-label="Prompt tools"
              initial={reduceMotion ? false : { opacity: 0, y: 4, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 3 }}
              transition={spring}
              className="absolute bottom-[55px] left-[75px] z-40 w-48 rounded-xl border border-zinc-200 bg-white p-1 shadow-lg dark:border-white/10 dark:bg-zinc-900"
            >
              {[
                ["Make clearer", "Explain this answer in simpler language."],
                ["Summarize", "Summarize this answer in one sentence."],
                ["Add an example", "Give me a practical example."],
              ].map(([label, value]) => (
                <button
                  key={label}
                  type="button"
                  role="menuitem"
                  onClick={() => applyPromptTool(value)}
                  className={`flex h-8 w-full items-center rounded-lg px-2 text-left text-xs hover:bg-zinc-100 dark:hover:bg-white/[0.08] ${FOCUS}`}
                >
                  {label}
                </button>
              ))}
            </motion.div>
          )}
          {activeMenu === "sources" && (
            <motion.div
              role="menu"
              aria-label="Available sources"
              initial={reduceMotion ? false : { opacity: 0, y: 4, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 3 }}
              transition={spring}
              className="absolute bottom-[55px] left-[128px] z-40 w-52 rounded-xl border border-zinc-200 bg-white p-1 shadow-lg dark:border-white/10 dark:bg-zinc-900"
            >
              {SOURCES.map((source) => (
                <button
                  key={source}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setSelectedSource(source);
                    setContext(true);
                    setActiveMenu(null);
                  }}
                  className={`flex h-8 w-full items-center justify-between gap-2 rounded-lg px-2 text-left text-xs hover:bg-zinc-100 dark:hover:bg-white/[0.08] ${FOCUS}`}
                >
                  <span className="truncate">{source}</span>
                  {selectedSource === source && (
                    <Check className="size-3.5 shrink-0 text-[#FA243E]" />
                  )}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence initial={false}>
          {hasAnswer && showFollowUps && (
            <motion.div
              role="dialog"
              aria-label="Suggested follow-up questions"
              aria-describedby={keyboardHintId}
              initial={reduceMotion ? false : { opacity: 0, y: 7, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 5, scale: 0.99 }
              }
              transition={spring}
              onKeyDown={onFollowUpKeyDown}
              className="relative z-10 flex w-full flex-col overflow-hidden rounded-[16px] border border-zinc-200/90 bg-white shadow-[0_12px_30px_rgba(24,24,27,0.13)] dark:border-white/[0.08] dark:bg-black dark:shadow-[0_12px_30px_rgba(0,0,0,0.35)] [corner-shape:squircle]"
            >
              <div
                id={keyboardHintId}
                className="flex h-9 shrink-0 items-center gap-1 px-2.5 text-[10px] text-zinc-500 dark:text-zinc-400"
              >
                <kbd className="rounded bg-zinc-100 px-1 py-0.5 text-[9px] text-zinc-600 dark:bg-white/10 dark:text-zinc-300">
                  ▲
                </kbd>
                <kbd className="rounded bg-zinc-100 px-1 py-0.5 text-[9px] text-zinc-600 dark:bg-white/10 dark:text-zinc-300">
                  ▼
                </kbd>
                <span className="ml-1">to navigate</span>
                <kbd className="ml-3 rounded bg-zinc-100 px-1 py-0.5 text-[9px] text-zinc-600 dark:bg-white/10 dark:text-zinc-300">
                  ↵
                </kbd>
                <span className="ml-1">to select</span>
                <kbd className="ml-auto rounded bg-zinc-100 px-1 py-0.5 text-[9px] text-zinc-600 dark:bg-white/10 dark:text-zinc-300">
                  esc
                </kbd>
                <span className="ml-1">to close</span>
              </div>

              <div className="flex-1 px-2.5 pb-1">
                {FOLLOW_UPS.map((question, index) => (
                  <motion.button
                    key={question}
                    type="button"
                    data-follow-up-item
                    aria-pressed={selected === index}
                    whileTap={reduceMotion ? undefined : { scale: 0.992 }}
                    onMouseEnter={() => setSelected(index)}
                    onClick={() => chooseFollowUp(index)}
                    className={`flex h-[29px] w-full items-center gap-2 rounded-full px-1.5 text-left text-[11px] transition-colors duration-150 motion-reduce:transition-none sm:text-[12px] ${FOCUS} ${
                      selected === index
                        ? "bg-zinc-100 text-zinc-950 dark:bg-white/[0.1] dark:text-white"
                        : "text-zinc-800 hover:bg-zinc-50 dark:text-zinc-200 dark:hover:bg-white/[0.05]"
                    }`}
                  >
                    <ArrowRight className="size-3 shrink-0" />
                    <span className="truncate">{question}</span>
                  </motion.button>
                ))}
              </div>

              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  submitPrompt();
                }}
                className="flex h-[43px] shrink-0 items-center gap-2 border-t border-zinc-100 px-3 dark:border-white/[0.08]"
              >
                <input
                  aria-label="Ask a question about this answer"
                  placeholder="Ask a question about this answer"
                  value={prompt === "/suggest" ? "" : prompt}
                  onChange={(event) => setPrompt(event.target.value)}
                  className="min-w-0 flex-1 bg-transparent text-[12px] outline-none placeholder:text-zinc-400 dark:placeholder:text-zinc-500"
                />
                <button
                  type="button"
                  aria-label="Question history"
                  aria-expanded={activeMenu === "history"}
                  onClick={() =>
                    setActiveMenu((value) =>
                      value === "history" ? null : "history",
                    )
                  }
                  className={`grid size-7 place-items-center rounded-full text-zinc-500 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-white/10 ${FOCUS}`}
                >
                  <Clock3 className="size-3.5" />
                </button>
                <button
                  type="submit"
                  aria-label="Ask follow-up"
                  disabled={
                    !prompt.trim() ||
                    prompt === "/suggest" ||
                    state === "running" ||
                    flow === "sending" ||
                    flow === "answering"
                  }
                  className={`grid size-7 place-items-center rounded-full border border-zinc-200 transition-[transform,background-color] active:scale-90 motion-reduce:transition-none motion-reduce:active:scale-100 dark:border-white/10 ${FOCUS} ${
                    prompt.trim() && prompt !== "/suggest"
                      ? "bg-[#FA243E] text-white"
                      : "text-zinc-500 dark:text-zinc-400"
                  }`}
                >
                  <ArrowUp className="size-3.5" />
                </button>
              </form>
              <AnimatePresence>
                {activeMenu === "history" && (
                  <motion.div
                    role="menu"
                    aria-label="Recent questions"
                    initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 3 }}
                    transition={spring}
                    className="absolute right-3 bottom-[46px] z-30 w-[min(320px,calc(100%-24px))] rounded-xl border border-zinc-200 bg-white p-1 shadow-lg dark:border-white/10 dark:bg-zinc-900"
                  >
                    {history.map((item) => (
                      <button
                        key={item}
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setPrompt(item);
                          setActiveMenu(null);
                          setShowFollowUps(false);
                          composerRef.current?.focus();
                        }}
                        className={`block h-8 w-full truncate rounded-lg px-2 text-left text-xs hover:bg-zinc-100 dark:hover:bg-white/[0.08] ${FOCUS}`}
                      >
                        {item}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="relative z-20 min-h-[108px] w-full overflow-hidden rounded-[15px] border border-zinc-200 bg-white dark:border-white/[0.1] dark:bg-[#28282a] [corner-shape:squircle]">
          <AnimatePresence initial={false}>
            {(context || attachment || selectedSource) && (
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 25 }}
                exit={
                  reduceMotion
                    ? { opacity: 0, height: 0 }
                    : { opacity: 0, height: 0 }
                }
                transition={spring}
                className="flex items-center gap-2 overflow-hidden border-b border-rose-100 bg-rose-50 px-3 text-[11px] text-[#c41d38] dark:border-rose-300/10 dark:bg-rose-400/[0.09] dark:text-rose-300"
              >
                {context && (
                  <>
                    <Quote className="size-3 shrink-0 fill-current" />
                    <span className="min-w-0 flex-1 truncate">
                      {contextText}
                    </span>
                    <button
                      type="button"
                      aria-label="Remove selected text"
                      onClick={() => setContext(false)}
                      className={`grid size-5 shrink-0 place-items-center rounded hover:bg-rose-100 dark:hover:bg-white/10 ${FOCUS}`}
                    >
                      <X className="size-3" />
                    </button>
                  </>
                )}
                {selectedSource && (
                  <span
                    className={`flex min-w-0 items-center gap-1.5 ${context ? "" : "flex-1"}`}
                  >
                    <BookOpen className="size-3 shrink-0" />
                    <span className="max-w-28 truncate">{selectedSource}</span>
                    <button
                      type="button"
                      aria-label={`Remove ${selectedSource} source`}
                      onClick={() => setSelectedSource("")}
                      className={`grid size-5 shrink-0 place-items-center rounded hover:bg-rose-100 dark:hover:bg-white/10 ${FOCUS}`}
                    >
                      <X className="size-3" />
                    </button>
                  </span>
                )}
                {attachment && (
                  <span
                    className={`flex min-w-0 items-center gap-1.5 ${context || selectedSource ? "" : "flex-1"}`}
                  >
                    <Paperclip className="size-3 shrink-0" />
                    <span className="max-w-28 truncate">design-notes.pdf</span>
                    <button
                      type="button"
                      aria-label="Remove design-notes.pdf"
                      onClick={() => setAttachment(false)}
                      className={`grid size-5 shrink-0 place-items-center rounded hover:bg-rose-100 dark:hover:bg-white/10 ${FOCUS}`}
                    >
                      <X className="size-3" />
                    </button>
                  </span>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <textarea
            ref={composerRef}
            aria-label={
              hasAnswer ? "Write a follow-up prompt" : "Ask AI a question"
            }
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
                event.preventDefault();
                submitPrompt();
              }
            }}
            className="block h-[43px] w-full resize-none bg-transparent px-3 py-2 text-[12px] leading-5 outline-none placeholder:text-zinc-400 dark:placeholder:text-zinc-500"
          />

          <div className="flex h-9 items-center gap-1 px-2.5">
            <span className="mr-1 text-[10px] font-medium text-zinc-500 dark:text-zinc-400">
              Speed
            </span>
            <div className="theme-glass-track">
              <button
                ref={speedToggleRef}
                type="button"
                role="switch"
                aria-label="Speed mode"
                aria-checked={speed}
                aria-valuetext={speed ? "Fast responses" : "Higher quality"}
                title={speed ? "Fast responses" : "Higher quality"}
                onPointerDown={onSpeedPointerDown}
                onPointerMove={onSpeedPointerMove}
                onPointerUp={onSpeedPointerUp}
                onPointerCancel={() => {
                  speedDrag.current = null;
                  setSpeedDragPosition(null);
                }}
                onClick={(event) => {
                  if (ignoreSpeedClick.current) {
                    ignoreSpeedClick.current = false;
                    event.preventDefault();
                    return;
                  }
                  setSpeed((value) => !value);
                }}
                style={{
                  transform:
                    speedDragPosition === null
                      ? undefined
                      : `translateX(${speedDragPosition}px)`,
                }}
                className={`theme-glass-thumb ${speed ? "is-dark" : ""} ${speedDragPosition !== null ? "is-dragging" : ""} ${FOCUS}`}
              >
                <Gauge
                  aria-hidden="true"
                  className="theme-icon theme-icon-sun"
                />
                <Zap
                  aria-hidden="true"
                  className="theme-icon theme-icon-moon"
                />
              </button>
            </div>
            <button
              type="button"
              aria-label="Prompt tools"
              aria-expanded={activeMenu === "tools"}
              onClick={() =>
                setActiveMenu((value) => (value === "tools" ? null : "tools"))
              }
              className={`ml-1 grid size-6 place-items-center rounded-md text-zinc-500 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-white/10 ${FOCUS}`}
            >
              <SquarePen className="size-3.5" />
            </button>
            <button
              type="button"
              aria-label={
                attachment
                  ? "Remove design notes attachment"
                  : "Attach design notes"
              }
              aria-pressed={attachment}
              onClick={() => setAttachment((value) => !value)}
              className={`grid size-6 place-items-center rounded-md transition-colors hover:bg-zinc-100 dark:hover:bg-white/10 ${attachment ? "text-[#FA243E]" : "text-zinc-500 dark:text-zinc-400"} ${FOCUS}`}
            >
              {attachment ? (
                <Check className="size-3.5" />
              ) : (
                <Paperclip className="size-3.5" />
              )}
            </button>
            <button
              type="button"
              aria-label="Search sources"
              aria-expanded={activeMenu === "sources"}
              onClick={() =>
                setActiveMenu((value) =>
                  value === "sources" ? null : "sources",
                )
              }
              className={`grid size-6 place-items-center rounded-md text-zinc-500 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-white/10 ${FOCUS}`}
            >
              <Search className="size-3.5" />
            </button>
            <button
              type="button"
              aria-label={
                showFollowUps
                  ? "Close suggested questions"
                  : "Show suggested questions"
              }
              onClick={() => setShowFollowUps((value) => !value)}
              className={`ml-auto grid size-7 place-items-center rounded-md text-zinc-500 transition-transform hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-white/10 ${showFollowUps ? "" : "rotate-180"} ${FOCUS}`}
            >
              <ChevronDown className="size-3.5" />
            </button>
            <span className="mx-1 h-5 w-px bg-zinc-200 dark:bg-white/10" />
            <motion.button
              type="button"
              aria-label={
                flow === "sending" || flow === "answering"
                  ? "Answering"
                  : "Send prompt"
              }
              onClick={() => submitPrompt()}
              disabled={
                !prompt.trim() ||
                prompt === "/suggest" ||
                state === "running" ||
                flow === "sending" ||
                flow === "answering"
              }
              animate={
                autoSend
                  ? { scale: [1, 0.88, 1], y: [0, 1, 0] }
                  : { scale: 1, y: 0 }
              }
              transition={reduceMotion ? { duration: 0 } : { duration: 0.26 }}
              whileTap={reduceMotion ? undefined : { scale: 0.9 }}
              className={`grid size-7 place-items-center rounded-full transition-[transform,background-color,color] active:scale-90 motion-reduce:transition-none motion-reduce:active:scale-100 ${FOCUS} ${
                prompt.trim() && prompt !== "/suggest"
                  ? "bg-[#FA243E] text-white"
                  : "bg-zinc-100 text-zinc-400 dark:bg-white/[0.08] dark:text-zinc-500"
              }`}
            >
              {flow === "sending" || flow === "answering" ? (
                <LoaderCircle
                  className="size-3.5 animate-spin motion-reduce:animate-none"
                  aria-hidden="true"
                />
              ) : (
                <ArrowUp className="size-3.5" />
              )}
            </motion.button>
          </div>
        </div>

        <AnimatePresence>
          {sent && (
            <motion.div
              role="status"
              initial={reduceMotion ? false : { opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={spring}
              className="relative z-30 ml-auto w-fit rounded-full bg-zinc-900 px-3 py-1.5 text-[11px] text-white shadow-lg dark:bg-zinc-100 dark:text-zinc-900"
            >
              {sent === "Writing answer…" && (
                <LoaderCircle
                  aria-hidden="true"
                  className="mr-1.5 inline size-3 animate-spin align-[-2px] motion-reduce:animate-none"
                />
              )}
              {sent}
              <button
                type="button"
                aria-label="Dismiss message"
                onClick={() => setSent("")}
                className="ml-2 inline-grid size-4 place-items-center rounded-full align-middle hover:bg-white/15 dark:hover:bg-black/10"
              >
                <X className="size-3" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
```
