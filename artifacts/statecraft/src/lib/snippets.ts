import type { PatternMeta } from "@/registry/meta";

const pascal = (slug: string) =>
  slug.split("-").map((part) => part[0].toUpperCase() + part.slice(1)).join("");

/** A generic AI SDK starting point: maps real run status onto the pattern's `state` prop. */
export function wireSnippet(pattern: PatternMeta): string {
  const name = pascal(pattern.slug);
  const has = (state: string) => (pattern.states as string[]).includes(state);
  const hasStates = pattern.states.length > 1;
  const element = hasStates ? `<${name} state={state} />` : `<${name} />`;
  const rest = has("idle") ? "idle" : "running";
  const importLine = `import ${name} from "@/components/${pattern.slug}";`;

  if (!hasStates) {
    return `"use client";

import { useChat } from "@ai-sdk/react";
${importLine}

export function LiveExample() {
  const { sendMessage } = useChat();

  // This pattern owns its selection. Lift that value into your own
  // state, then send it with each message so your route can read it.
  const send = (text: string, setting: string) =>
    sendMessage({ text }, { body: { setting } });

  return (
    <form action={(form) => send(String(form.get("prompt")), "your-value")}>
      ${element}
      <input name="prompt" />
    </form>
  );
}`;
  }

  if (pattern.category === "tool-calls-citations") {
    return `"use client";

import { useChat } from "@ai-sdk/react";
import { isToolUIPart } from "ai";
${importLine}

export function LiveExample() {
  const { messages } = useChat();
  const tool = messages.at(-1)?.parts.filter(isToolUIPart).at(-1);

  const state = !tool
    ? "${rest}"
    : tool.state === "output-available"
      ? "done"
      : ${has("error") ? `tool.state === "output-error"
        ? "error"
        : "running"` : `"running"`};

  // Swap the demo data in the pattern for tool.input and tool.output.
  return ${element};
}`;
  }

  if (pattern.category === "approvals-control") {
    return `"use client";

import { useChat } from "@ai-sdk/react";
import { isToolUIPart } from "ai";
${importLine}

// On the server: tool({ needsApproval: true, ... })
export function LiveExample() {
  const { messages, addToolApprovalResponse } = useChat();
  const tool = messages.at(-1)?.parts.filter(isToolUIPart).at(-1);
  const state = tool?.state === "output-available" ? "done" : "idle";

  // Call this from the pattern's approve and deny handlers.
  const respond = (approved: boolean) => {
    if (tool?.state !== "approval-requested") return;
    addToolApprovalResponse({ id: tool.approval.id, approved });
  };

  return ${element};
}`;
  }

  if (pattern.category === "multi-agent-artifacts") {
    return `"use client";

import { useState } from "react";
import { useChat } from "@ai-sdk/react";
${importLine}

type RunState = ${pattern.states.map((state) => `"${state}"`).join(" | ")};

export function LiveExample() {
  const [state, setState] = useState<RunState>("idle");

  // On the server: writer.write({ type: "data-run", data: { state } })
  useChat({
    onData: (part) => {
      if (part.type === "data-run") {
        setState((part.data as { state: RunState }).state);
      }
    },
  });

  return ${element};
}`;
  }

  return `"use client";

import { useChat } from "@ai-sdk/react";
${importLine}

export function LiveExample() {
  const { messages, status } = useChat();

  const state =
    status === "submitted" || status === "streaming"
      ? "running"
      : ${has("error") ? `status === "error"
        ? "error"
        : ` : ""}messages.length > 0
        ? "done"
        : "idle";

  // Swap the demo data in the pattern for messages.at(-1)?.parts.
  return ${element};
}`;
}
