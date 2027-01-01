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
  },
  {
    "slug": "memory-context",
    "name": "Memory & Context"
  },
  {
    "slug": "workflows-canvas",
    "name": "Workflows & Canvas"
  },
  {
    "slug": "usage-billing",
    "name": "Usage & Billing"
  },
  {
    "slug": "monitoring-dashboards",
    "name": "Monitoring & Dashboards"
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
    "slug": "age-group-card",
    "name": "Age Group Card",
    "category": "monitoring-dashboards",
    "states": [
      "idle"
    ],
    "description": "3D bar chart of users by age band with birth years, rolling percentages and a year comparison."
  },
  {
    "slug": "campaign-opens-card",
    "name": "Campaign Opens Card",
    "category": "monitoring-dashboards",
    "states": [
      "idle"
    ],
    "description": "Email open rate over the first hours against your usual send, with a scrubbable tooltip, range tabs and series toggles."
  },
  {
    "slug": "value-locked-card",
    "name": "Value Locked Card",
    "category": "monitoring-dashboards",
    "states": [
      "idle"
    ],
    "description": "Total value locked chart with a scrubbable tooltip, flow figures, period tabs and a transactions meter."
  },
  {
    "slug": "payments-funnel-card",
    "name": "Payments Funnel Card",
    "category": "monitoring-dashboards",
    "states": [
      "idle"
    ],
    "description": "Payments funnel with hatched bars, stage selection showing conversion and drop-off, period switching and a follow-up question panel."
  },
  {
    "slug": "signal-strength-card",
    "name": "Signal Strength Card",
    "category": "monitoring-dashboards",
    "states": [
      "idle"
    ],
    "description": "Signal and noise meter with rolling digits, input channels you can switch on and off, and a draggable threshold."
  },
  {
    "slug": "ev-charger-card",
    "name": "EV Charger Card",
    "category": "monitoring-dashboards",
    "states": [
      "idle"
    ],
    "description": "Overnight charging plan with a draggable charge window, price comparison and charge target."
  },
  {
    "slug": "grid-price-card",
    "name": "Grid Price Card",
    "category": "monitoring-dashboards",
    "states": [
      "idle"
    ],
    "description": "Hourly electricity price chart you can scrub, with rolling price and difference from average."
  },
  {
    "slug": "self-sufficiency-card",
    "name": "Self-Sufficiency Card",
    "category": "monitoring-dashboards",
    "states": [
      "idle"
    ],
    "description": "Seven day bar chart with a draggable target line and a days on target count."
  },
  {
    "slug": "solar-output-card",
    "name": "Solar Output Card",
    "category": "monitoring-dashboards",
    "states": [
      "idle"
    ],
    "description": "Solar production curve you can scrub, with clear and cloudy sky modes."
  },
  {
    "slug": "heat-pump-card",
    "name": "Heat Pump Card",
    "category": "monitoring-dashboards",
    "states": [
      "idle"
    ],
    "description": "Heat pump efficiency chart with defrost markers and a draggable target band."
  },
  {
    "slug": "battery-reserve-card",
    "name": "Battery Reserve Card",
    "category": "monitoring-dashboards",
    "states": [
      "idle"
    ],
    "description": "Battery charge history and forecast with a draggable backup reserve line."
  },
  {
    "slug": "system-pulse-card",
    "name": "System Pulse Card",
    "category": "monitoring-dashboards",
    "states": [
      "idle"
    ],
    "description": "System monitor popover with segmented CPU, memory and GPU meters, process list and a keep awake timer."
  },
  {
    "slug": "credit-pulse-card",
    "name": "Credit Pulse Card",
    "category": "usage-billing",
    "states": ["idle", "done"],
    "description": "AI usage meter with rolling digits, springy period tabs, category filters, a daily scrubber with forecast, spark top ups, and light and dark themes."
  },
  {
    "slug": "stay-filter",
    "name": "Stay Filter",
    "category": "workflows-canvas",
    "states": ["idle", "done"],
    "description": "Tabbed stay search filter with editable price bounds, an interactive distribution slider, reset, and live result count."
  },
  {
    "slug": "plan-selector",
    "name": "Plan Selector",
    "category": "approvals-control",
    "states": ["idle", "done"],
    "description": "Selectable pricing tiers with monthly or yearly billing, expanded benefits for the popular plan, and a continue confirmation."
  },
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
    "slug": "multimodal-ai-composer",
    "name": "Multimodal AI Composer",
    "category": "prompt-input",
    "states": ["idle", "running", "done", "error"],
    "description": "Interactive assistant composer with a searchable model selector, drag-and-drop file uploads, and a simulated voice recording control."
  },
  {
    "slug": "workspace-agent-home",
    "name": "Workspace Agent Home",
    "category": "prompt-input",
    "states": ["idle", "running", "done"],
    "description": "Centered assistant welcome with a contextual composer, workspace/source/environment pickers, a source-connection prompt, and clickable starter questions."
  },
  {
    "slug": "ask-ai-answer-followup",
    "name": "Ask AI Answer Follow-Up",
    "category": "prompt-input",
    "states": ["idle", "running", "done"],
    "description": "An autoplaying answer that streams into a growing card, with citations, selection-to-reply context, follow-up suggestions, and a draggable Speed toggle."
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
    "description": "Live call capture with a simulated waveform, progressive transcript, timestamped decisions, and one-click task and recap actions."
  },
  {
    "slug": "voice-dictation-card",
    "name": "Voice Dictation Card",
    "category": "voice-realtime",
    "states": ["idle", "running", "done"],
    "description": "Hands-free dictation card with a live waveform, word-by-word transcript that resolves as you speak, Pause, and a morphing result view with Retry, Copy and Insert."
  },
  {
    "slug": "memory-remembered-toast",
    "name": "Memory Pill & Remembered Toast",
    "category": "memory-context",
    "states": ["idle", "running", "done"],
    "description": "Saved-to-memory pill that appears during a chat turn and expands to the stored fact with Edit and Forget actions."
  },
  {
    "slug": "knowledge-base-indexing",
    "name": "Knowledge Base Indexing Drawer",
    "category": "memory-context",
    "states": ["idle", "running", "done"],
    "description": "Live file list animating through Chunking, Embedding and Synced with chunk counts in tabular figures."
  },
  {
    "slug": "persona-instruction-switcher",
    "name": "Persona & Instruction Switcher",
    "category": "memory-context",
    "states": ["idle"],
    "description": "Compact Concise, Code Reviewer and Design Critic presets that swap active system rules with a live preview badge."
  },
  {
    "slug": "context-pinning-rail",
    "name": "Context Pinning Rail",
    "category": "memory-context",
    "states": ["idle", "done"],
    "description": "Horizontal rail of pinned files, URLs and entities with hover token cost and one-click unpin."
  },
  {
    "slug": "mcp-tool-connector-pill",
    "name": "MCP Server & Tool Connector Pill",
    "category": "tool-calls-citations",
    "states": ["idle", "running", "done", "error"],
    "description": "Compact live bar of connected tools with toggle switches and a simulated Needs Auth amber state."
  },
  {
    "slug": "computer-use-peek-card",
    "name": "Web Browser / Computer-Use Peek Card",
    "category": "tool-calls-citations",
    "states": ["idle", "running", "done"],
    "description": "Miniature browser viewport animating a cursor through checkout, form fill and verification with step captions and a live timer."
  },
  {
    "slug": "agent-task-log",
    "name": "Agent Task Log",
    "category": "multi-agent-artifacts",
    "states": ["idle", "running", "done"],
    "description": "A foldable board column of agent tasks, each card showing its latest log line, agents, timer and unread chat. Folding gathers the agent marks in the header."
  },
  {
    "slug": "computer-use-rewind",
    "name": "Rewindable Computer-Use Session",
    "category": "tool-calls-citations",
    "states": ["idle", "running", "done"],
    "description": "Agent session with a previewed next click, a scrubbable action timeline, take-over controls and hold-to-approve before money moves."
  },
  {
    "slug": "live-sql-code-sandbox",
    "name": "Live SQL & Code Execution Sandbox",
    "category": "tool-calls-citations",
    "states": ["idle", "running", "done"],
    "description": "Inline block showing a streamed SQL snippet, a Running latency pill and a crisp rendered result table."
  },
  {
    "slug": "clarifying-question-card",
    "name": "Interactive Clarifying Question Card",
    "category": "approvals-control",
    "states": ["idle", "done"],
    "description": "Two-step multiple-choice card an agent sends to resolve ambiguity before acting, with clickable options and Skip."
  },
  {
    "slug": "mid-run-steering-bar",
    "name": "Mid-Run Steering / Interrupt Bar",
    "category": "approvals-control",
    "states": ["idle", "running", "done"],
    "description": "Live running agent status bar with an inline redirect input that injects a course correction without canceling the run."
  },
  {
    "slug": "agent-swimlane-timeline",
    "name": "Agent Swimlane Timeline",
    "category": "multi-agent-artifacts",
    "states": ["idle", "running", "done"],
    "description": "Compact horizontal lanes for Orchestrator, Researcher and Coder with animated task bars and handoff connectors."
  },
  {
    "slug": "agent-inbox-triage",
    "name": "Agent Inbox & Triage List",
    "category": "multi-agent-artifacts",
    "states": ["idle", "running", "done"],
    "description": "Asynchronous queue of background runs grouped by Needs review, Running and Done with status dots and one-click inspect."
  },
  {
    "slug": "inline-selection-ai-toolbar",
    "name": "Inline Text Selection AI Toolbar",
    "category": "workflows-canvas",
    "states": ["idle", "running", "done"],
    "description": "Highlighted paragraph with a floating Shorten, Rewrite, Explain and Cite toolbar that previews an inline diff with Replace and Discard."
  },
  {
    "slug": "scheduled-routine-card",
    "name": "Scheduled Routine & Trigger Card",
    "category": "workflows-canvas",
    "states": ["idle", "running", "done"],
    "description": "Automation card with a cron trigger, last-run status, active toggle and expandable run log."
  },
  {
    "slug": "generative-form-card",
    "name": "Generative Form / Action Card",
    "category": "workflows-canvas",
    "states": ["idle", "done", "error"],
    "description": "Structured mini-form rendered inside a chat turn with validation and a submitted summary state."
  },
  {
    "slug": "model-eval-arena",
    "name": "Side-by-Side Model Eval Arena",
    "category": "workflows-canvas",
    "states": ["idle", "running", "done"],
    "description": "Dual-pane prompt runner streaming two model outputs with latency, cost pills and a Pick winner button."
  },
  {
    "slug": "canvas-history-scrubber",
    "name": "Canvas Version Diff & History Scrubber",
    "category": "workflows-canvas",
    "states": ["idle", "done"],
    "description": "Compact timeline slider that scrubs through AI-generated document revisions with live change badges."
  },
  {
    "slug": "ai-onboarding-suggestions",
    "name": "AI Onboarding & Suggestion Grid",
    "category": "workflows-canvas",
    "states": ["idle", "done"],
    "description": "Two-by-two starter-prompt grid with tool icons that populates a mini composer on click."
  },
  {
    "slug": "feedback-eval-drawer",
    "name": "Feedback & Eval Thumbs Drawer",
    "category": "workflows-canvas",
    "states": ["idle", "done"],
    "description": "Thumbs-up and thumbs-down row that unfolds into reason chips and logs a saved evaluation."
  },
  {
    "slug": "prompt-variable-chips",
    "name": "Prompt Variable & Template Chips",
    "category": "prompt-input",
    "states": ["idle", "done"],
    "description": "Inline editable pill slots inside a structured prompt such as Summarize a document for an audience in three bullets."
  },
  {
    "slug": "multimodal-attachment-strip",
    "name": "Multi-Modal Attachment Strip",
    "category": "prompt-input",
    "states": ["idle", "running", "done"],
    "description": "Interactive dropzone and attachment pills for image, PDF and audio that animate upload and parse states."
  },
  {
    "slug": "prompt-enhancer-toggle",
    "name": "Prompt Enhancer Toggle",
    "category": "prompt-input",
    "states": ["idle", "running", "done"],
    "description": "One-click Enhance button that rewrites a rough prompt into a structured prompt with Undo."
  },
  {
    "slug": "streaming-structured-table",
    "name": "Streaming Structured Table",
    "category": "streaming-reasoning",
    "states": ["idle", "running", "done"],
    "description": "Progressive row-by-row streaming table with skeleton-to-data fade and zero layout shift."
  },
  {
    "slug": "confidence-uncertainty-badge",
    "name": "Confidence & Uncertainty Badge",
    "category": "streaming-reasoning",
    "states": ["idle", "done"],
    "description": "Inline certainty pill that expands to show cited assumptions behind a High or Uncertain answer."
  },
  {
    "slug": "branching-reply-navigator",
    "name": "Branching Reply Navigator",
    "category": "streaming-reasoning",
    "states": ["idle", "done"],
    "description": "Inline switcher for cycling regenerated answer variants with a smooth crossfade."
  },
  {
    "slug": "guardrail-policy-notice",
    "name": "Guardrail & Policy Block Notice",
    "category": "approvals-control",
    "states": ["idle", "done", "error"],
    "description": "Calm warning card explaining why a rule paused an action, with a Request override button."
  },
  {
    "slug": "incident-rollback-card",
    "name": "Incident & Rollback Alert Card",
    "category": "multi-agent-artifacts",
    "states": ["idle", "error", "done"],
    "description": "Two-line alert that expands into an error sparkline, a recent prompt or model change diff, and one-click Rollback."
  }
];

export const SITE_URL = (import.meta.env?.VITE_SITE_URL ?? "https://statecraft.dev").replace(/\/$/, "");
export const installCommand = (slug: string) => `npx shadcn@latest add ${SITE_URL}/r/${slug}.json`;
