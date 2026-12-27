// Source of truth for categories and patterns (also read by scripts/generate-registry.mjs).
export type PatternState = "idle" | "running" | "done" | "error";

export const categories = [
  {
    "slug": "prompt-input",
    "name": "Prompt & Input"
  },
  {
    "slug": "streaming-reasoning",
    "name": "Streaming & Reasoning"
  },
  {
    "slug": "tool-calls-citations",
    "name": "Tool Calls & Citations"
  },
  {
    "slug": "approvals-control",
    "name": "Approvals & Control"
  },
  {
    "slug": "multi-agent-artifacts",
    "name": "Multi-Agent & Artifacts"
  },
  {
    "slug": "voice-realtime",
    "name": "Voice & Realtime"
  }
] as const;

export type CategorySlug = (typeof categories)[number]["slug"];

export interface PatternMeta {
  slug: string;
  name: string;
  category: CategorySlug;
  states: PatternState[];
  description: string;
}

export const patterns: PatternMeta[] = [
  {
    "slug": "smart-agent-composer",
    "name": "Smart Agent Composer",
    "category": "prompt-input",
    "states": [
      "idle",
      "running",
      "done"
    ],
    "description": "Auto-growing prompt bar with @context file chips, attachment pills, and a Cmd+Enter submit that animates into a sent state."
  },
  {
    "slug": "model-reasoning-picker",
    "name": "Model & Reasoning Picker",
    "category": "prompt-input",
    "states": [
      "idle"
    ],
    "description": "Compact model dropdown with latency and cost badges and a Low / Med / High reasoning-effort toggle."
  },
  {
    "slug": "slash-command-menu",
    "name": "Slash Command & Skill Menu",
    "category": "prompt-input",
    "states": [
      "idle"
    ],
    "description": "Floating /command palette with arrow-key navigation and live filtering."
  },
  {
    "slug": "context-window-meter",
    "name": "Context Window Meter",
    "category": "prompt-input",
    "states": [
      "idle",
      "running",
      "done"
    ],
    "description": "Segmented token bar for system, files and messages with a percentage readout and an animated Compact button."
  },
  {
    "slug": "zero-shift-streaming-reply",
    "name": "Zero-Shift Streaming Reply",
    "category": "streaming-reasoning",
    "states": [
      "idle",
      "running",
      "done"
    ],
    "description": "Token-by-token markdown streaming at a stable height, with Copy and Regenerate actions on completion."
  },
  {
    "slug": "collapsible-thinking-trace",
    "name": "Collapsible Thinking Trace",
    "category": "streaming-reasoning",
    "states": [
      "idle",
      "running",
      "done"
    ],
    "description": "Pulsing Thinking pill with a live timer that unfolds into structured reasoning steps."
  },
  {
    "slug": "live-plan-checklist",
    "name": "Live Plan Checklist",
    "category": "streaming-reasoning",
    "states": [
      "idle",
      "running",
      "done",
      "error"
    ],
    "description": "Four-step plan moving through queued, running and done with per-step durations."
  },
  {
    "slug": "streaming-activity-bar",
    "name": "Streaming Activity Bar",
    "category": "streaming-reasoning",
    "states": [
      "idle",
      "running",
      "done"
    ],
    "description": "Single-line status strip with pulsing dot, live timer, rotating step label and a Stop button."
  },
  {
    "slug": "tool-call-accordion",
    "name": "Tool Call Accordion",
    "category": "tool-calls-citations",
    "states": [
      "idle",
      "running",
      "done",
      "error"
    ],
    "description": "One-line tool row that turns from spinner to check and expands to JSON arguments and output."
  },
  {
    "slug": "inline-citation-popover",
    "name": "Inline Citation Popover",
    "category": "tool-calls-citations",
    "states": [
      "idle",
      "running",
      "done"
    ],
    "description": "Streamed paragraph with numbered citation pills that reveal source cards on hover or focus."
  },
  {
    "slug": "source-shelf",
    "name": "Source Shelf",
    "category": "tool-calls-citations",
    "states": [
      "idle",
      "running",
      "done"
    ],
    "description": "Horizontal rail of fetched web and doc cards sliding in as the agent reads them, with a count badge."
  },
  {
    "slug": "tool-error-retry-card",
    "name": "Tool Error & Retry Card",
    "category": "tool-calls-citations",
    "states": [
      "running",
      "error",
      "done"
    ],
    "description": "Failure state showing a 429 rate limit with a Retry button that transitions to success."
  },
  {
    "slug": "action-approval-card",
    "name": "Action Approval Card",
    "category": "approvals-control",
    "states": [
      "idle",
      "running",
      "done"
    ],
    "description": "Human-in-the-loop gate showing exact tool parameters with Approve, Edit and Deny."
  },
  {
    "slug": "batch-permission-queue",
    "name": "Batch Permission Queue",
    "category": "approvals-control",
    "states": [
      "idle",
      "done"
    ],
    "description": "Stacked deck of three pending agent actions to approve or reject one by one, or all at once."
  },
  {
    "slug": "autonomy-level-switcher",
    "name": "Autonomy Level Switcher",
    "category": "approvals-control",
    "states": [
      "idle"
    ],
    "description": "Segmented control for Ask every time, Safe auto and Full auto with risk-level helper text."
  },
  {
    "slug": "diff-rollback-card",
    "name": "Diff & Rollback Card",
    "category": "approvals-control",
    "states": [
      "idle",
      "done"
    ],
    "description": "Compact before-and-after diff with Accept and Undo."
  },
  {
    "slug": "subagent-run-tree",
    "name": "Subagent Run Tree",
    "category": "multi-agent-artifacts",
    "states": [
      "idle",
      "running",
      "done",
      "error"
    ],
    "description": "Orchestrator spawning Researcher, Coder and Reviewer subagents with live status, duration and rolled-up spend."
  },
  {
    "slug": "trace-waterfall-mini",
    "name": "Trace Waterfall Mini-View",
    "category": "multi-agent-artifacts",
    "states": [
      "idle",
      "running",
      "done"
    ],
    "description": "Timeline bars showing latency and cost per LLM or tool call, highlighting the slowest step."
  },
  {
    "slug": "split-artifact-drawer",
    "name": "Split Artifact Drawer",
    "category": "multi-agent-artifacts",
    "states": [
      "idle",
      "running",
      "done"
    ],
    "description": "Side-by-side chat and artifact preview or code panel with a v1 / v2 switcher."
  },
  {
    "slug": "agent-spend-health-pill",
    "name": "Agent Spend & Health Pill",
    "category": "multi-agent-artifacts",
    "states": [
      "idle",
      "running"
    ],
    "description": "Header telemetry pill with run cost, success rate and active runs that expands into a breakdown."
  },
  {
    "slug": "voice-waveform-orb",
    "name": "Voice Waveform & Turn-State Orb",
    "category": "voice-realtime",
    "states": ["idle", "running", "done"],
    "description": "Tactile voice orb and bar visualizer that morph between Listening, Thinking and Speaking, with state switching and replay."
  },
  {
    "slug": "live-transcript-interruption",
    "name": "Live Transcript & Interruption Stream",
    "category": "voice-realtime",
    "states": ["idle", "running", "done"],
    "description": "Streaming conversation captions with mono timestamps and an animated user barge-in that interrupts the AI sentence."
  },
  {
    "slug": "voice-mode-switcher",
    "name": "Voice Mode Switcher Bar",
    "category": "voice-realtime",
    "states": ["idle", "running", "done"],
    "description": "Compact Text, Voice Memo and Live Call selector with a simulated recording timer, waveform, mute and end controls."
  },
  {
    "slug": "call-summary-action-card",
    "name": "Call Summary & Action-Item Card",
    "category": "voice-realtime",
    "states": ["idle", "running", "done"],
    "description": "Post-call summary with a simulated audio scrubber, three key decisions and one-click task and recap actions."
  }
];

export const SITE_URL = (import.meta.env?.VITE_SITE_URL ?? "https://statecraft.dev").replace(/\/$/, "");
export const installCommand = (slug: string) => `npx shadcn@latest add ${SITE_URL}/r/${slug}.json`;
