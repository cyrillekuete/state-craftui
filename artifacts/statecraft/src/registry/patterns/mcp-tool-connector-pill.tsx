"use client";

import { useEffect, useState } from "react";

type State = "idle" | "running" | "done" | "error";
type Tool = { id: string; name: string; on: boolean; auth?: boolean };

const INITIAL: Tool[] = [
  { id: "github", name: "GitHub", on: true },
  { id: "supabase", name: "Supabase", on: true },
  { id: "linear", name: "Linear", on: false },
  { id: "stripe", name: "Stripe", on: false, auth: true },
];

export default function McpToolConnectorPill({ state }: { state?: State }) {
  const [tools, setTools] = useState(INITIAL);
  const [connecting, setConnecting] = useState(state === "running");

  useEffect(() => {
    if (state === "error") {
      setTools(INITIAL.map((tool) => (tool.id === "stripe" ? { ...tool, on: false, auth: true } : tool)));
      setConnecting(false);
      return;
    }
    if (state === "done") {
      setTools(INITIAL.map((tool) => ({ ...tool, on: true, auth: false })));
      setConnecting(false);
      return;
    }
    if (state === "running") {
      setConnecting(true);
      setTools(INITIAL);
      const timer = window.setTimeout(() => setConnecting(false), 1400);
      return () => window.clearTimeout(timer);
    }
    setTools(INITIAL);
    setConnecting(false);
    return undefined;
  }, [state]);

  const connected = tools.filter((tool) => tool.on).length;

  return (
    <section className="w-full max-w-none rounded-2xl border border-zinc-200 bg-white p-3.5 text-left text-zinc-950 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-50 h-[440px] [corner-shape:squircle]" aria-label="MCP tool connectors">
      <header className="mb-3 flex items-center justify-between">
        <p className="text-[13px] font-semibold">MCP tools</p>
        <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
          {connecting ? "Connecting" : `${connected} live`}
        </span>
      </header>
      <ul className="space-y-1.5">
        {tools.map((tool) => (
          <li key={tool.id} className="flex h-10 items-center gap-2 rounded-xl border border-zinc-200 px-2.5 dark:border-white/[0.08]">
            <span className={`size-1.5 rounded-full ${tool.auth && !tool.on ? "bg-amber-500" : tool.on ? "bg-emerald-500" : "bg-zinc-300 dark:bg-zinc-600"}`} />
            <span className="flex-1 text-[13px]">{tool.name}</span>
            {tool.auth && !tool.on && <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-700 dark:bg-amber-500/12 dark:text-amber-300">Needs Auth</span>}
            <button
              type="button"
              role="switch"
              aria-checked={tool.on}
              aria-label={`${tool.on ? "Disconnect" : "Connect"} ${tool.name}`}
              onClick={() =>
                setTools((list) =>
                  list.map((item) =>
                    item.id === tool.id
                      ? item.auth && !item.on
                        ? { ...item, on: true, auth: false }
                        : { ...item, on: !item.on }
                      : item,
                  ),
                )
              }
              className={`relative h-5 w-9 rounded-full transition-colors outline-none focus-visible:outline-2 focus-visible:outline-[#FA243E] ${tool.on ? "bg-[#FA243E]" : "bg-zinc-200 dark:bg-white/15"} active:scale-[.98] motion-reduce:active:scale-100`}
            >
              <span className={`absolute top-0.5 size-4 rounded-full bg-white transition-transform ${tool.on ? "left-4" : "left-0.5"}`} />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
