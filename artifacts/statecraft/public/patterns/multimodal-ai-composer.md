# Multimodal AI Composer

> Interactive assistant composer with a searchable model selector, drag-and-drop file uploads, and a simulated voice recording control.

- **Slug:** `multimodal-ai-composer`
- **Category:** Prompt & Input (`prompt-input`)
- **Docs:** https://statecraft.dev/patterns/multimodal-ai-composer
- **Markdown:** https://statecraft.dev/patterns/multimodal-ai-composer.md
- **Registry JSON:** https://statecraft.dev/r/multimodal-ai-composer.json
- **Install:** `npx shadcn@latest add https://statecraft.dev/r/multimodal-ai-composer.json`
- **License:** MIT
- **Price:** Free
- **Dependencies:** motion, lucide-react

## What is Multimodal AI Composer?

Multimodal AI Composer is a free Statecraft pattern in Prompt & Input. Interactive assistant composer with a searchable model selector, drag-and-drop file uploads, and a simulated voice recording control.

## When to use it

Use Multimodal AI Composer when an AI product needs a clearer prompt, model, command, or context control.

## How to install it with shadcn/CLI

Install Multimodal AI Composer with the shadcn CLI: npx shadcn@latest add https://statecraft.dev/r/multimodal-ai-composer.json. The command adds one React and Tailwind file. Coding agents can also read https://statecraft.dev/patterns/multimodal-ai-composer.md or call https://statecraft.dev/api/patterns/multimodal-ai-composer.

## States

- `idle`
- `running`
- `done`
- `error`

## Props

- `state`: `"idle" | "running" | "done" | "error" | undefined` (optional) — Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from `@/components/statecraft/multimodal-ai-composer`.
3. Pass `state` from your agent run (`idle` | `running` | `done` | `error`), or omit it to autoplay the demo.
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

```tsx
"use client";

import { useEffect, useRef, useState, type ChangeEvent, type DragEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUp,
  Check,
  ChevronDown,
  FileAudio,
  FileImage,
  FileText,
  Mic,
  Paperclip,
  Pause,
  Search,
  Sparkles,
  Square,
  X,
} from "lucide-react";

type State = "idle" | "running" | "done" | "error";
type Model = { name: string; vendor: string; logo: keyof typeof MODEL_LOGOS };
type Attachment = { id: number; name: string; size: string; audio?: boolean; previewUrl?: string };
type Phase = "idle" | "running" | "done" | "error";

const MODEL_LOGOS = {
  gemini: `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M20.616 10.835a14.147 14.147 0 0 1-4.45-3.001 14.111 14.111 0 0 1-3.678-6.452.503.503 0 0 0-.975 0 14.134 14.134 0 0 1-3.679 6.452 14.155 14.155 0 0 1-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 0 0 0 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 0 1 4.45 3.001 14.112 14.112 0 0 1 3.679 6.453.502.502 0 0 0 .975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 0 1 3.001-4.45 14.113 14.113 0 0 1 6.453-3.678.503.503 0 0 0 0-.975 13.245 13.245 0 0 1-2.003-.678z" fill="#3186FF"/><path d="M20.616 10.835a14.147 14.147 0 0 1-4.45-3.001 14.111 14.111 0 0 1-3.678-6.452.503.503 0 0 0-.975 0 14.134 14.134 0 0 1-3.679 6.452 14.155 14.155 0 0 1-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 0 0 0 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 0 1 4.45 3.001 14.112 14.112 0 0 1 3.679 6.453.502.502 0 0 0 .975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 0 1 3.001-4.45 14.113 14.113 0 0 1 6.453-3.678.503.503 0 0 0 0-.975 13.245 13.245 0 0 1-2.003-.678z" fill="url(#g)"/><path d="M20.616 10.835a14.147 14.147 0 0 1-4.45-3.001 14.111 14.111 0 0 1-3.678-6.452.503.503 0 0 0-.975 0 14.134 14.134 0 0 1-3.679 6.452 14.155 14.155 0 0 1-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 0 0 0 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 0 1 4.45 3.001 14.112 14.112 0 0 1 3.679 6.453.502.502 0 0 0 .975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 0 1 3.001-4.45 14.113 14.113 0 0 1 6.453-3.678.503.503 0 0 0 0-.975 13.245 13.245 0 0 1-2.003-.678z" fill="url(#r)"/><path d="M20.616 10.835a14.147 14.147 0 0 1-4.45-3.001 14.111 14.111 0 0 1-3.678-6.452.503.503 0 0 0-.975 0 14.134 14.134 0 0 1-3.679 6.452 14.155 14.155 0 0 1-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 0 0 0 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 0 1 4.45 3.001 14.112 14.112 0 0 1 3.679 6.453.502.502 0 0 0 .975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 0 1 3.001-4.45 14.113 14.113 0 0 1 6.453-3.678.503.503 0 0 0 0-.975 13.245 13.245 0 0 1-2.003-.678z" fill="url(#y)"/><defs><linearGradient id="g" x1="7" x2="11" y1="15.5" y2="12" gradientUnits="userSpaceOnUse"><stop stop-color="#08B962"/><stop offset="1" stop-color="#08B962" stop-opacity="0"/></linearGradient><linearGradient id="r" x1="8" x2="11.5" y1="5.5" y2="11" gradientUnits="userSpaceOnUse"><stop stop-color="#F94543"/><stop offset="1" stop-color="#F94543" stop-opacity="0"/></linearGradient><linearGradient id="y" x1="3.5" x2="17.5" y1="13.5" y2="12" gradientUnits="userSpaceOnUse"><stop stop-color="#FABC12"/><stop offset=".46" stop-color="#FABC12" stop-opacity="0"/></linearGradient></defs></svg>`)}`,
  anthropic: `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 92.2 65"><path fill="#181818" d="M66.5 0H52.4l25.7 65h14.1L66.5 0zM25.7 0 0 65h14.4l5.3-13.6h26.9L51.8 65h14.4L40.5 0H25.7zm-1.4 39.3 8.8-22.8 8.8 22.8H24.3z"/></svg>`)}`,
  openai: `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="118.557 119.958 484.139 480.3"><path fill="#181818" d="M304.246 294.611v-45.583c0-3.839 1.441-6.719 4.798-8.636l91.648-52.78c12.475-7.197 27.35-10.554 42.702-10.554 57.577 0 94.046 44.624 94.046 92.124 0 3.358 0 7.197-.481 11.036l-95.005-55.66c-5.757-3.357-11.517-3.357-17.274 0l-120.434 70.053zm213.999 177.534V363.224c0-6.719-2.881-11.517-8.637-14.875l-120.434-70.053 39.345-22.553c3.358-1.917 6.238-1.917 9.596 0l91.647 52.78c26.392 15.356 44.143 47.982 44.143 79.648 0 36.465-21.59 70.054-55.66 83.97v.001zM275.937 376.182l-39.345-23.03c-3.357-1.917-4.798-4.798-4.798-8.637V238.956c0-51.339 39.345-90.207 92.606-90.207 20.155 0 38.864 6.72 54.702 18.714l-94.524 54.701c-5.756 3.357-8.636 8.155-8.636 14.875v139.143l-.005-.003zm84.689 48.94-56.38-31.667v-67.172l56.38-31.667 56.376 31.667v67.172l-56.376 31.667zm36.226 145.867c-20.154 0-38.863-6.719-54.701-18.713l94.523-54.702c5.757-3.357 8.637-8.155 8.637-14.875V343.552l39.827 23.03c3.357 1.917 4.798 4.797 4.798 8.637v105.559c0 51.339-39.827 90.207-93.084 90.207zm-113.718-106.999-91.648-52.779c-26.392-15.357-44.143-47.982-44.143-79.649 0-36.946 22.072-70.053 56.137-83.969v109.398c0 6.719 2.881 11.517 8.637 14.875l119.957 69.571-39.345 22.553c-3.357 1.917-6.238 1.917-9.595 0zm-5.275 78.69c-54.22 0-94.046-40.785-94.046-91.166 0-3.839.481-7.678.958-11.517l94.524 54.701c5.756 3.358 11.517 3.358 17.273 0l120.434-69.571v45.583c0 3.839-1.44 6.719-4.798 8.636l-91.647 52.78c-12.476 7.197-27.351 10.554-42.703 10.554zm118.993 57.096c58.059 0 106.518-41.263 117.558-95.964 53.739-13.916 88.286-64.297 88.286-115.636 0-33.589-14.393-66.214-40.304-89.726 2.399-10.077 3.839-20.154 3.839-30.226 0-68.613-55.66-119.957-119.957-119.957-12.952 0-25.428 1.917-37.904 6.238-21.595-21.113-51.344-34.547-83.97-34.547-58.058 0-106.517 41.262-117.557 95.963-53.739 13.916-88.286 64.297-88.286 115.636 0 33.589 14.393 66.214 40.304 89.726-2.399 10.077-3.839 20.154-3.839 30.073 0 68.613 55.66 119.957 119.956 119.957 12.953 0 25.429-1.917 37.905-6.238 21.59 21.113 51.339 34.548 83.965 34.548z"/></svg>`)}`,
} as const;

const MODELS: Model[] = [
  { name: "Gemini 3 Pro", vendor: "Google", logo: "gemini" },
  { name: "Claude Opus 4.1", vendor: "Anthropic", logo: "anthropic" },
  { name: "GPT-5.1", vendor: "OpenAI", logo: "openai" },
  { name: "GPT-5 Thinking", vendor: "OpenAI", logo: "openai" },
  { name: "Gemini 2.5 Flash", vendor: "Google", logo: "gemini" },
];

const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA243E]";
const PRESS =
  "transition-[background-color,color,transform,opacity] duration-150 active:scale-95 motion-reduce:transition-none motion-reduce:active:scale-100";

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatTime(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

function attachmentIcon(name: string, audio?: boolean) {
  if (audio) return FileAudio;
  const extension = name.split(".").pop()?.toLowerCase();
  if (["png", "jpg", "jpeg", "gif", "webp", "svg"].includes(extension ?? "")) return FileImage;
  if (["mp3", "wav", "m4a", "aac", "ogg"].includes(extension ?? "")) return FileAudio;
  return FileText;
}

export default function MultimodalAiComposer({ state }: { state?: State }) {
  const reduce = useReducedMotion();
  const [model, setModel] = useState(MODELS[0]);
  const [selectedModels, setSelectedModels] = useState<Model[]>([MODELS[0]]);
  const [modelMenuOpen, setModelMenuOpen] = useState(false);
  const [modelQuery, setModelQuery] = useState("");
  const [multipleModels, setMultipleModels] = useState(false);
  const [autoModel, setAutoModel] = useState(false);
  const [showContext, setShowContext] = useState(true);
  const [text, setText] = useState("");
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [dragging, setDragging] = useState(false);
  const [recording, setRecording] = useState(false);
  const [paused, setPaused] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const modelButtonRef = useRef<HTMLButtonElement>(null);
  const modelMenuRef = useRef<HTMLDivElement>(null);
  const previewUrls = useRef(new Set<string>());
  const nextId = useRef(0);
  const spring = reduce
    ? { duration: 0 }
    : { type: "spring" as const, duration: 0.28, bounce: 0.12 };
  const filteredModels = MODELS.filter((entry) =>
    `${entry.name} ${entry.vendor}`.toLowerCase().includes(modelQuery.toLowerCase()),
  );
  const canSend = text.trim().length > 0 || attachments.length > 0;

  useEffect(() => {
    if (state === undefined) return;
    setPhase(state);
    setErrorMessage(state === "error" ? "Couldn't send this message. Try again." : "");
  }, [state]);

  useEffect(() => {
    if (phase !== "running") return;
    const timer = window.setTimeout(() => setPhase("done"), 1100);
    return () => window.clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (!recording || paused) return;
    const timer = window.setInterval(() => setElapsed((value) => value + 1), 1000);
    return () => window.clearInterval(timer);
  }, [recording, paused]);

  useEffect(() => {
    if (!modelMenuOpen) return;
    const closeOnOutsideClick = (event: PointerEvent) => {
      const target = event.target as Node;
      if (
        !modelMenuRef.current?.contains(target) &&
        !modelButtonRef.current?.contains(target)
      ) {
        setModelMenuOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setModelMenuOpen(false);
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [modelMenuOpen]);

  useEffect(
    () => () => {
      previewUrls.current.forEach((url) => URL.revokeObjectURL(url));
      previewUrls.current.clear();
    },
    [],
  );

  function addFiles(fileList: FileList | null) {
    if (!fileList?.length) return;
    const added = Array.from(fileList).map((file) => {
      const previewUrl = file.type.startsWith("image/") ? URL.createObjectURL(file) : undefined;
      if (previewUrl) previewUrls.current.add(previewUrl);
      return {
        id: nextId.current++,
        name: file.name,
        size: formatBytes(file.size),
        previewUrl,
      };
    });
    setAttachments((items) => [...items, ...added]);
    setPhase("idle");
    setErrorMessage("");
  }

  function removeAttachment(id: number) {
    const removed = attachments.find((item) => item.id === id);
    if (removed?.previewUrl) {
      URL.revokeObjectURL(removed.previewUrl);
      previewUrls.current.delete(removed.previewUrl);
    }
    setAttachments((items) => {
      return items.filter((item) => item.id !== id);
    });
  }

  function onFileChange(event: ChangeEvent<HTMLInputElement>) {
    addFiles(event.target.files);
    event.target.value = "";
  }

  function onDrop(event: DragEvent<HTMLElement>) {
    event.preventDefault();
    setDragging(false);
    addFiles(event.dataTransfer.files);
  }

  function startRecording() {
    setElapsed(0);
    setPaused(false);
    setRecording(true);
    setPhase("idle");
  }

  function finishRecording() {
    setRecording(false);
    setPaused(false);
    if (elapsed > 0) {
      setAttachments((items) => [
        ...items,
        {
          id: nextId.current++,
          name: `Voice note · ${formatTime(elapsed)}`,
          size: "Audio",
          audio: true,
        },
      ]);
    }
  }

  function sendMessage() {
    if (!canSend || phase === "running") return;
    setErrorMessage("");
    setPhase("running");
  }

  function toggleMultipleModels() {
    if (multipleModels) {
      const primary = selectedModels[0] ?? model;
      setModel(primary);
      setSelectedModels([primary]);
      setMultipleModels(false);
    } else {
      setSelectedModels([model]);
      setMultipleModels(true);
    }
  }

  const statusText =
    phase === "running"
      ? "Sending message"
      : phase === "done"
        ? "Message sent"
        : phase === "error"
          ? errorMessage
          : recording
            ? paused
              ? `Recording paused · ${formatTime(elapsed)}`
              : `Recording · ${formatTime(elapsed)}`
            : "";

  return (
    <section
      aria-label="Multimodal AI composer"
      onDragEnter={(event) => {
        event.preventDefault();
        if (event.dataTransfer.types.includes("Files")) {
          setDragging(true);
          setModelMenuOpen(false);
        }
      }}
      onDragOver={(event) => event.preventDefault()}
      onDragLeave={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDragging(false);
      }}
      onDrop={onDrop}
      className="relative flex h-[440px] w-full max-w-none items-center justify-center rounded-[19px] border border-zinc-200 bg-zinc-50/70 p-4 text-zinc-950 [corner-shape:squircle] dark:border-white/[0.08] dark:bg-[#101012] dark:text-zinc-50 sm:p-6"
    >
      <div className="relative w-full max-w-[560px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-5 -inset-y-5 z-0 rounded-[34px] bg-[#FA243E]/[0.055] blur-2xl dark:bg-[#FA243E]/[0.08]"
        />
        <AnimatePresence>
          {modelMenuOpen && (
            <motion.div
              ref={modelMenuRef}
              initial={{ opacity: 0, y: 5, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.98 }}
              transition={spring}
              className="absolute bottom-[calc(100%+8px)] left-0 z-20 w-[min(100%,290px)] rounded-2xl border border-zinc-200 bg-white p-2 shadow-xl shadow-zinc-950/10 [corner-shape:squircle] dark:border-white/10 dark:bg-[#19191c] dark:shadow-black/40"
            >
              <label className="flex h-9 items-center gap-2 rounded-xl border border-zinc-200 px-2.5 text-zinc-500 dark:border-white/10 dark:text-zinc-400">
                <Search className="size-3.5 shrink-0" />
                <input
                  autoFocus
                  aria-label="Search models"
                  placeholder="Search models..."
                  value={modelQuery}
                  onChange={(event) => setModelQuery(event.target.value)}
                  className="min-w-0 flex-1 bg-transparent text-xs text-zinc-900 outline-none placeholder:text-zinc-400 dark:text-zinc-100"
                />
              </label>

              <div className="mt-2 border-b border-zinc-100 pb-2 dark:border-white/[0.06]">
                <p className="px-2 py-1 text-[10px] font-medium uppercase tracking-wide text-zinc-400">
                  Optional
                </p>
                {[
                  {
                    label: "Auto",
                    value: autoModel,
                    toggle: () => {
                      const next = !autoModel;
                      setAutoModel(next);
                      if (next) setMultipleModels(false);
                    },
                  },
                  { label: "Multiple Models", value: multipleModels, toggle: toggleMultipleModels },
                ].map((option) => (
                  <button
                    key={option.label}
                    type="button"
                    role="switch"
                    aria-checked={option.value}
                    onClick={option.toggle}
                    className={`flex h-8 w-full items-center justify-between rounded-lg px-2 text-xs hover:bg-zinc-50 dark:hover:bg-white/[0.05] ${FOCUS}`}
                  >
                    {option.label}
                    <span
                      className={`flex h-[18px] w-8 items-center rounded-full p-0.5 transition-colors ${
                        option.value ? "bg-[#FA243E]" : "bg-zinc-200 dark:bg-zinc-700"
                      }`}
                    >
                      <span
                        className={`size-3.5 rounded-full bg-white shadow-sm transition-transform ${
                          option.value ? "translate-x-3.5" : "translate-x-0"
                        }`}
                      />
                    </span>
                  </button>
                ))}
              </div>

              <p className="px-2 pt-2 pb-1 text-[10px] font-medium uppercase tracking-wide text-zinc-400">
                Models
              </p>
              <div role="listbox" aria-label="Models" className="max-h-40 overflow-y-auto">
                {filteredModels.length ? (
                  filteredModels.map((entry) => (
                    <button
                      key={entry.name}
                      type="button"
                      role="option"
                      aria-selected={
                        multipleModels
                          ? selectedModels.some((selected) => selected.name === entry.name)
                          : model.name === entry.name
                      }
                      onClick={() => {
                        setAutoModel(false);
                        if (multipleModels) {
                          const isSelected = selectedModels.some((selected) => selected.name === entry.name);
                          if (isSelected && selectedModels.length > 1) {
                            setSelectedModels((selected) =>
                              selected.filter((item) => item.name !== entry.name),
                            );
                          } else if (!isSelected) {
                            setSelectedModels((selected) => [...selected, entry]);
                          }
                        } else {
                          setModel(entry);
                          setSelectedModels([entry]);
                          setModelMenuOpen(false);
                          setModelQuery("");
                        }
                      }}
                      className={`flex h-9 w-full items-center gap-2 rounded-lg px-2 text-left text-xs transition-colors hover:bg-zinc-50 dark:hover:bg-white/[0.05] ${FOCUS} ${
                        (multipleModels
                          ? selectedModels.some((selected) => selected.name === entry.name)
                          : model.name === entry.name)
                          ? "bg-rose-50/80 text-zinc-950 dark:bg-rose-500/10 dark:text-zinc-50"
                          : "text-zinc-700 dark:text-zinc-300"
                      }`}
                    >
                      <img
                        src={MODEL_LOGOS[entry.logo]}
                        alt=""
                        aria-hidden="true"
                        className={`size-4 shrink-0 object-contain ${
                          entry.logo === "gemini" ? "" : "dark:invert"
                        }`}
                      />
                      <span className="flex-1">{entry.name}</span>
                      {(multipleModels
                        ? selectedModels.some((selected) => selected.name === entry.name)
                        : model.name === entry.name) && (
                        <Check className="size-3.5 text-[#FA243E]" strokeWidth={2.5} />
                      )}
                    </button>
                  ))
                ) : (
                  <p className="px-2 py-3 text-xs text-zinc-500">No matching models</p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div
          className={`relative z-10 flex min-h-[176px] flex-col rounded-[22px] [corner-shape:squircle] ${
            dragging
              ? "border border-transparent bg-transparent p-0 shadow-none"
              : "border border-[#FA243E]/15 bg-white p-3.5 shadow-[0_0_0_1px_rgba(250,36,62,0.06),0_8px_28px_-20px_rgba(24,24,27,0.28)] dark:border-[#FA243E]/20 dark:bg-[#171719]"
          }`}
        >
          {showContext && (
            <div className="flex min-h-7 items-center gap-2">
              <Sparkles className="size-3.5 text-zinc-400" />
              <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-[11px] font-medium text-zinc-700 dark:bg-white/[0.07] dark:text-zinc-300">
                Onboarding Meeting
              </span>
              <button
                type="button"
                aria-label="Remove meeting context"
                onClick={() => setShowContext(false)}
                className={`grid size-6 place-items-center rounded-full text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-white/10 dark:hover:text-zinc-100 ${PRESS} ${FOCUS}`}
              >
                <X className="size-3" />
              </button>
            </div>
          )}

          <textarea
            aria-label="Message"
            value={text}
            onChange={(event) => {
              setText(event.target.value);
              setPhase("idle");
              setErrorMessage("");
            }}
            placeholder="Ask anything about this meeting..."
            rows={2}
            className="mt-2.5 block min-h-[52px] w-full flex-1 resize-none bg-transparent px-1 text-[13px] leading-5 text-zinc-950 outline-none placeholder:text-zinc-400 dark:text-zinc-50 dark:placeholder:text-zinc-500"
          />

          <AnimatePresence initial={false}>
            {attachments.length > 0 && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={spring}
                className="overflow-hidden"
              >
                <div className="flex flex-wrap gap-1.5 border-t border-zinc-100 pt-2.5 dark:border-white/[0.06]">
                  {attachments.map((file) => {
                    const Icon = attachmentIcon(file.name, file.audio);
                    return (
                      <motion.span
                        key={file.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={spring}
                        className="inline-flex h-7 max-w-full items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2 text-[10px] text-zinc-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300"
                      >
                        {file.previewUrl ? (
                          <img
                            src={file.previewUrl}
                            alt=""
                            className="size-4 shrink-0 rounded object-cover"
                          />
                        ) : (
                          <Icon className="size-3 shrink-0 text-zinc-500" />
                        )}
                        <span className="max-w-36 truncate">{file.name}</span>
                        <span className="shrink-0 font-mono text-zinc-400">{file.size}</span>
                        <button
                          type="button"
                          aria-label={`Remove ${file.name}`}
                          onClick={() => removeAttachment(file.id)}
                          className={`grid size-4 shrink-0 place-items-center rounded text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-100 ${FOCUS}`}
                        >
                          <X className="size-3" />
                        </button>
                      </motion.span>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence initial={false}>
            {recording && (
              <motion.div
                initial={{ height: 0, opacity: 0, y: 3 }}
                animate={{ height: "auto", opacity: 1, y: 0 }}
                exit={{ height: 0, opacity: 0, y: 3 }}
                transition={spring}
                className="overflow-hidden"
              >
                <div className="flex h-9 items-center gap-2 border-t border-zinc-100 pt-2 dark:border-white/[0.06]">
                  <span className={`size-1.5 rounded-full ${paused ? "bg-zinc-400" : "bg-[#FA243E]"}`} />
                  <span className="min-w-[34px] font-mono text-[11px] tabular-nums text-zinc-600 dark:text-zinc-300">
                    {formatTime(elapsed)}
                  </span>
                  <div className="flex h-5 flex-1 items-center justify-center gap-[3px]" aria-hidden="true">
                    {Array.from({ length: 28 }, (_, index) => (
                      <span
                        key={index}
                        className={`w-[2px] rounded-full bg-[#FA243E]/75 ${
                          paused ? "h-1" : "h-2 animate-pulse motion-reduce:animate-none"
                        }`}
                        style={{
                          height: paused ? 4 : undefined,
                          animationDelay: `${(index % 7) * 90}ms`,
                          animationDuration: "650ms",
                        }}
                      />
                    ))}
                  </div>
                  <span className="text-[10px] text-zinc-500">{paused ? "Paused" : "Recording"}</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-auto flex items-center gap-1 border-t border-zinc-100 pt-2 dark:border-white/[0.06]">
            <input
              ref={inputRef}
              type="file"
              multiple
              aria-label="Choose files to attach"
              onChange={onFileChange}
              className="sr-only"
            />
            <button
              type="button"
              aria-label="Attach files"
              onClick={() => inputRef.current?.click()}
              className={`grid size-8 place-items-center rounded-lg text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.07] dark:hover:text-zinc-100 ${PRESS} ${FOCUS}`}
            >
              <Paperclip className="size-4" />
            </button>

            <button
              ref={modelButtonRef}
              type="button"
              aria-haspopup="listbox"
              aria-expanded={modelMenuOpen}
              onClick={() => setModelMenuOpen((open) => !open)}
              className={`flex h-8 max-w-[190px] items-center gap-1.5 rounded-full bg-emerald-50/80 px-2.5 text-[11px] font-medium text-emerald-900 transition-[background-color,transform] hover:bg-emerald-100 active:scale-[.98] dark:bg-emerald-400/10 dark:text-emerald-200 dark:hover:bg-emerald-400/15 ${FOCUS}`}
            >
              <img
                src={MODEL_LOGOS[model.logo]}
                alt=""
                aria-hidden="true"
                className={`size-4 shrink-0 object-contain ${
                  model.logo === "gemini" ? "" : "dark:invert"
                }`}
              />
              <span className="truncate">
                {autoModel
                  ? "Auto"
                  : multipleModels
                    ? `${selectedModels.length} ${selectedModels.length === 1 ? "model" : "models"}`
                    : model.name}
              </span>
              <ChevronDown className="size-3 shrink-0 opacity-60" />
            </button>

            <button
              type="button"
              aria-label={recording ? (paused ? "Resume recording" : "Pause recording") : "Start voice recording"}
              onClick={() => {
                if (!recording) startRecording();
                else setPaused((value) => !value);
              }}
              className={`ml-auto grid size-8 place-items-center rounded-full text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.07] dark:hover:text-zinc-100 ${PRESS} ${FOCUS}`}
            >
              {recording ? paused ? <Mic className="size-4" /> : <Pause className="size-4" /> : <Mic className="size-4" />}
            </button>
            {recording && (
              <button
                type="button"
                aria-label="Finish voice recording"
                onClick={finishRecording}
                className={`grid size-8 place-items-center rounded-full bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-white/[0.08] dark:text-zinc-200 dark:hover:bg-white/[0.13] ${PRESS} ${FOCUS}`}
              >
                <Square className="size-3 fill-current" />
              </button>
            )}
            <button
              type="button"
              aria-label={phase === "running" ? "Sending message" : "Send message"}
              disabled={!canSend || phase === "running" || recording}
              onClick={sendMessage}
              className={`grid size-8 place-items-center rounded-full text-white shadow-sm shadow-rose-500/20 transition-[background-color,transform,opacity] enabled:bg-[#FA243E] enabled:hover:-translate-y-px enabled:hover:bg-rose-700 enabled:active:scale-90 disabled:cursor-not-allowed disabled:bg-zinc-300 disabled:text-white/90 disabled:shadow-none dark:disabled:bg-zinc-700 motion-reduce:enabled:hover:translate-y-0 motion-reduce:transition-none ${FOCUS}`}
            >
              {phase === "running" ? (
                <span className="size-3 animate-spin rounded-full border-2 border-white/40 border-t-white motion-reduce:animate-none" />
              ) : (
                <ArrowUp className="size-4" strokeWidth={2.2} />
              )}
            </button>
          </div>

          <AnimatePresence>
            {dragging && (
              <motion.div
                key="drop-target"
                role="region"
                aria-label="Drop files to attach"
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.985 }}
                transition={spring}
                className="absolute inset-0 z-10 flex min-h-[176px] flex-col items-center justify-center gap-2 rounded-[20px] border border-dotted border-indigo-300/80 bg-indigo-50 px-4 py-5 text-center dark:border-indigo-300/20 dark:bg-[#171624]"
              >
                <FileImage className="size-5 text-indigo-600 dark:text-indigo-300" />
                <p className="text-[13px] font-medium text-indigo-950 dark:text-indigo-100">
                  Drop anything here or{" "}
                  <button
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    className={`underline decoration-indigo-500/40 underline-offset-2 hover:decoration-indigo-700 dark:decoration-indigo-300/50 dark:hover:decoration-indigo-200 ${FOCUS}`}
                  >
                    browse
                  </button>
                </p>
                <span className="text-[11px] text-indigo-800/70 dark:text-indigo-200/60">
                  Docs, images, videos, audio files, links &amp; more
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {statusText && !dragging && (
            <motion.p
              key={statusText}
              role="status"
              initial={{ opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -2 }}
              transition={spring}
              className={`mt-2 flex items-center justify-center gap-1.5 text-[10px] ${
                phase === "error"
                  ? "text-red-600 dark:text-red-400"
                  : phase === "done"
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-zinc-500 dark:text-zinc-400"
              }`}
            >
              {phase === "done" && <Check className="size-3" strokeWidth={2.5} />}
              {statusText}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
```
