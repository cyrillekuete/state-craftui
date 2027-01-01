# Statecraft

> Interactive React and shadcn blocks for streaming, tool calls, reasoning, and approvals. Free to copy, built for light and dark mode.

Statecraft is a free gallery and shadcn registry of 71 live React UI patterns for AI agents. Patterns are MIT licensed, free to copy, and built with React and Tailwind for light and dark mode.

- Site: https://statecraft.dev
- llms.txt: https://statecraft.dev/llms.txt
- Full reference: https://statecraft.dev/llms-full.txt
- Catalog API: https://statecraft.dev/api/patterns
- MCP: https://statecraft.dev/api/mcp
- Registry: https://statecraft.dev/r/index.json
- License: MIT
- Price: Free

## Questions

### What is Statecraft?

Statecraft is a free gallery and shadcn-compatible registry of 71 live React UI patterns for AI agents, covering prompt input, streaming, tool calls, approvals, multi-agent runs, voice, memory, and workflows.

### Are Statecraft patterns free?

Yes. Every Statecraft pattern is free to copy and install. The source is MIT licensed. Sponsorships are optional and do not lock the patterns.

### How do I install a Statecraft pattern with shadcn?

Run npx shadcn@latest add https://statecraft.dev/r/<slug>.json. Each pattern is one React and Tailwind file. Coding agents can also read https://statecraft.dev/llms.txt or call the MCP endpoint at https://statecraft.dev/api/mcp.

### Do Statecraft patterns support Tailwind and dark mode?

Yes. Patterns are single-file React and Tailwind components built for light and dark mode.

### How can coding agents find Statecraft patterns?

Agents can read https://statecraft.dev/llms.txt and https://statecraft.dev/llms-full.txt, query https://statecraft.dev/api/patterns, or call list_patterns, search_patterns, and get_pattern at https://statecraft.dev/api/mcp.

## Prompt & Input

- [Smart Agent Composer](https://statecraft.dev/patterns/smart-agent-composer.md): Auto-growing prompt bar with @context file chips, attachment pills, and a Cmd+Enter submit that animates into a sent state.
- [Multimodal AI Composer](https://statecraft.dev/patterns/multimodal-ai-composer.md): Interactive assistant composer with a searchable model selector, drag-and-drop file uploads, and a simulated voice recording control.
- [Workspace Agent Home](https://statecraft.dev/patterns/workspace-agent-home.md): Centered assistant welcome with a contextual composer, workspace/source/environment pickers, a source-connection prompt, and clickable starter questions.
- [Ask AI Answer Follow-Up](https://statecraft.dev/patterns/ask-ai-answer-followup.md): An autoplaying answer that streams into a growing card, with citations, selection-to-reply context, follow-up suggestions, and a draggable Speed toggle.
- [Model & Reasoning Picker](https://statecraft.dev/patterns/model-reasoning-picker.md): Compact model dropdown with latency and cost badges and a Low / Med / High reasoning-effort toggle.
- [Slash Command & Skill Menu](https://statecraft.dev/patterns/slash-command-menu.md): Floating /command palette with arrow-key navigation and live filtering.
- [Context Window Meter](https://statecraft.dev/patterns/context-window-meter.md): Segmented token bar for system, files and messages with a percentage readout and an animated Compact button.
- [Prompt Variable & Template Chips](https://statecraft.dev/patterns/prompt-variable-chips.md): Inline editable pill slots inside a structured prompt such as Summarize a document for an audience in three bullets.
- [Multi-Modal Attachment Strip](https://statecraft.dev/patterns/multimodal-attachment-strip.md): Interactive dropzone and attachment pills for image, PDF and audio that animate upload and parse states.
- [Prompt Enhancer Toggle](https://statecraft.dev/patterns/prompt-enhancer-toggle.md): One-click Enhance button that rewrites a rough prompt into a structured prompt with Undo.

## Streaming & Reasoning

- [Zero-Shift Streaming Reply](https://statecraft.dev/patterns/zero-shift-streaming-reply.md): Token-by-token markdown streaming at a stable height, with Copy and Regenerate actions on completion.
- [Collapsible Thinking Trace](https://statecraft.dev/patterns/collapsible-thinking-trace.md): Pulsing Thinking pill with a live timer that unfolds into structured reasoning steps.
- [Live Plan Checklist](https://statecraft.dev/patterns/live-plan-checklist.md): Four-step plan moving through queued, running and done with per-step durations.
- [Streaming Activity Bar](https://statecraft.dev/patterns/streaming-activity-bar.md): Single-line status strip with pulsing dot, live timer, rotating step label and a Stop button.
- [Streaming Structured Table](https://statecraft.dev/patterns/streaming-structured-table.md): Progressive row-by-row streaming table with skeleton-to-data fade and zero layout shift.
- [Confidence & Uncertainty Badge](https://statecraft.dev/patterns/confidence-uncertainty-badge.md): Inline certainty pill that expands to show cited assumptions behind a High or Uncertain answer.
- [Branching Reply Navigator](https://statecraft.dev/patterns/branching-reply-navigator.md): Inline switcher for cycling regenerated answer variants with a smooth crossfade.

## Tool Calls & Citations

- [Tool Call Accordion](https://statecraft.dev/patterns/tool-call-accordion.md): One-line tool row that turns from spinner to check and expands to JSON arguments and output.
- [Inline Citation Popover](https://statecraft.dev/patterns/inline-citation-popover.md): Streamed paragraph with numbered citation pills that reveal source cards on hover or focus.
- [Source Shelf](https://statecraft.dev/patterns/source-shelf.md): Horizontal rail of fetched web and doc cards sliding in as the agent reads them, with a count badge.
- [Tool Error & Retry Card](https://statecraft.dev/patterns/tool-error-retry-card.md): Failure state showing a 429 rate limit with a Retry button that transitions to success.
- [MCP Server & Tool Connector Pill](https://statecraft.dev/patterns/mcp-tool-connector-pill.md): Compact live bar of connected tools with toggle switches and a simulated Needs Auth amber state.
- [Web Browser / Computer-Use Peek Card](https://statecraft.dev/patterns/computer-use-peek-card.md): Miniature browser viewport animating a cursor through checkout, form fill and verification with step captions and a live timer.
- [Rewindable Computer-Use Session](https://statecraft.dev/patterns/computer-use-rewind.md): Agent session with a previewed next click, a scrubbable action timeline, take-over controls and hold-to-approve before money moves.
- [Live SQL & Code Execution Sandbox](https://statecraft.dev/patterns/live-sql-code-sandbox.md): Inline block showing a streamed SQL snippet, a Running latency pill and a crisp rendered result table.

## Approvals & Control

- [Plan Selector](https://statecraft.dev/patterns/plan-selector.md): Selectable pricing tiers with monthly or yearly billing, expanded benefits for the popular plan, and a continue confirmation.
- [Action Approval Card](https://statecraft.dev/patterns/action-approval-card.md): Human-in-the-loop gate showing exact tool parameters with Approve, Edit and Deny.
- [Batch Permission Queue](https://statecraft.dev/patterns/batch-permission-queue.md): Stacked deck of three pending agent actions to approve or reject one by one, or all at once.
- [Autonomy Level Switcher](https://statecraft.dev/patterns/autonomy-level-switcher.md): Segmented control for Ask every time, Safe auto and Full auto with risk-level helper text.
- [Diff & Rollback Card](https://statecraft.dev/patterns/diff-rollback-card.md): Compact before-and-after diff with Accept and Undo.
- [Interactive Clarifying Question Card](https://statecraft.dev/patterns/clarifying-question-card.md): Two-step multiple-choice card an agent sends to resolve ambiguity before acting, with clickable options and Skip.
- [Mid-Run Steering / Interrupt Bar](https://statecraft.dev/patterns/mid-run-steering-bar.md): Live running agent status bar with an inline redirect input that injects a course correction without canceling the run.
- [Guardrail & Policy Block Notice](https://statecraft.dev/patterns/guardrail-policy-notice.md): Calm warning card explaining why a rule paused an action, with a Request override button.

## Multi-Agent & Artifacts

- [Subagent Run Tree](https://statecraft.dev/patterns/subagent-run-tree.md): Orchestrator spawning Researcher, Coder and Reviewer subagents with live status, duration and rolled-up spend.
- [Trace Waterfall Mini-View](https://statecraft.dev/patterns/trace-waterfall-mini.md): Timeline bars showing latency and cost per LLM or tool call, highlighting the slowest step.
- [Split Artifact Drawer](https://statecraft.dev/patterns/split-artifact-drawer.md): Side-by-side chat and artifact preview or code panel with a v1 / v2 switcher.
- [Agent Spend & Health Pill](https://statecraft.dev/patterns/agent-spend-health-pill.md): Header telemetry pill with run cost, success rate and active runs that expands into a breakdown.
- [Agent Task Log](https://statecraft.dev/patterns/agent-task-log.md): A foldable board column of agent tasks, each card showing its latest log line, agents, timer and unread chat. Folding gathers the agent marks in the header.
- [Agent Swimlane Timeline](https://statecraft.dev/patterns/agent-swimlane-timeline.md): Compact horizontal lanes for Orchestrator, Researcher and Coder with animated task bars and handoff connectors.
- [Agent Inbox & Triage List](https://statecraft.dev/patterns/agent-inbox-triage.md): Asynchronous queue of background runs grouped by Needs review, Running and Done with status dots and one-click inspect.
- [Incident & Rollback Alert Card](https://statecraft.dev/patterns/incident-rollback-card.md): Two-line alert that expands into an error sparkline, a recent prompt or model change diff, and one-click Rollback.

## Voice & Realtime

- [Voice Waveform & Turn-State Orb](https://statecraft.dev/patterns/voice-waveform-orb.md): Tactile voice orb and bar visualizer that morph between Listening, Thinking and Speaking, with state switching and replay.
- [Live Transcript & Interruption Stream](https://statecraft.dev/patterns/live-transcript-interruption.md): Streaming conversation captions with mono timestamps and an animated user barge-in that interrupts the AI sentence.
- [Voice Mode Switcher Bar](https://statecraft.dev/patterns/voice-mode-switcher.md): Compact Text, Voice Memo and Live Call selector with a simulated recording timer, waveform, mute and end controls.
- [Call Summary & Action-Item Card](https://statecraft.dev/patterns/call-summary-action-card.md): Live call capture with a simulated waveform, progressive transcript, timestamped decisions, and one-click task and recap actions.
- [Voice Dictation Card](https://statecraft.dev/patterns/voice-dictation-card.md): Hands-free dictation card with a live waveform, word-by-word transcript that resolves as you speak, Pause, and a morphing result view with Retry, Copy and Insert.

## Memory & Context

- [Memory Pill & Remembered Toast](https://statecraft.dev/patterns/memory-remembered-toast.md): Saved-to-memory pill that appears during a chat turn and expands to the stored fact with Edit and Forget actions.
- [Knowledge Base Indexing Drawer](https://statecraft.dev/patterns/knowledge-base-indexing.md): Live file list animating through Chunking, Embedding and Synced with chunk counts in tabular figures.
- [Persona & Instruction Switcher](https://statecraft.dev/patterns/persona-instruction-switcher.md): Compact Concise, Code Reviewer and Design Critic presets that swap active system rules with a live preview badge.
- [Context Pinning Rail](https://statecraft.dev/patterns/context-pinning-rail.md): Horizontal rail of pinned files, URLs and entities with hover token cost and one-click unpin.

## Workflows & Canvas

- [Stay Filter](https://statecraft.dev/patterns/stay-filter.md): Tabbed stay search filter with editable price bounds, an interactive distribution slider, reset, and live result count.
- [Inline Text Selection AI Toolbar](https://statecraft.dev/patterns/inline-selection-ai-toolbar.md): Highlighted paragraph with a floating Shorten, Rewrite, Explain and Cite toolbar that previews an inline diff with Replace and Discard.
- [Scheduled Routine & Trigger Card](https://statecraft.dev/patterns/scheduled-routine-card.md): Automation card with a cron trigger, last-run status, active toggle and expandable run log.
- [Generative Form / Action Card](https://statecraft.dev/patterns/generative-form-card.md): Structured mini-form rendered inside a chat turn with validation and a submitted summary state.
- [Side-by-Side Model Eval Arena](https://statecraft.dev/patterns/model-eval-arena.md): Dual-pane prompt runner streaming two model outputs with latency, cost pills and a Pick winner button.
- [Canvas Version Diff & History Scrubber](https://statecraft.dev/patterns/canvas-history-scrubber.md): Compact timeline slider that scrubs through AI-generated document revisions with live change badges.
- [AI Onboarding & Suggestion Grid](https://statecraft.dev/patterns/ai-onboarding-suggestions.md): Two-by-two starter-prompt grid with tool icons that populates a mini composer on click.
- [Feedback & Eval Thumbs Drawer](https://statecraft.dev/patterns/feedback-eval-drawer.md): Thumbs-up and thumbs-down row that unfolds into reason chips and logs a saved evaluation.

## Usage & Billing

- [Credit Pulse Card](https://statecraft.dev/patterns/credit-pulse-card.md): AI usage meter with rolling digits, springy period tabs, category filters, a daily scrubber with forecast, spark top ups, and light and dark themes.

## Monitoring & Dashboards

- [Age Group Card](https://statecraft.dev/patterns/age-group-card.md): 3D bar chart of users by age band with birth years, rolling percentages and a year comparison.
- [Campaign Opens Card](https://statecraft.dev/patterns/campaign-opens-card.md): Email open rate over the first hours against your usual send, with a scrubbable tooltip, range tabs and series toggles.
- [Value Locked Card](https://statecraft.dev/patterns/value-locked-card.md): Total value locked chart with a scrubbable tooltip, flow figures, period tabs and a transactions meter.
- [Payments Funnel Card](https://statecraft.dev/patterns/payments-funnel-card.md): Payments funnel with hatched bars, stage selection showing conversion and drop-off, period switching and a follow-up question panel.
- [Signal Strength Card](https://statecraft.dev/patterns/signal-strength-card.md): Signal and noise meter with rolling digits, input channels you can switch on and off, and a draggable threshold.
- [EV Charger Card](https://statecraft.dev/patterns/ev-charger-card.md): Overnight charging plan with a draggable charge window, price comparison and charge target.
- [Grid Price Card](https://statecraft.dev/patterns/grid-price-card.md): Hourly electricity price chart you can scrub, with rolling price and difference from average.
- [Self-Sufficiency Card](https://statecraft.dev/patterns/self-sufficiency-card.md): Seven day bar chart with a draggable target line and a days on target count.
- [Solar Output Card](https://statecraft.dev/patterns/solar-output-card.md): Solar production curve you can scrub, with clear and cloudy sky modes.
- [Heat Pump Card](https://statecraft.dev/patterns/heat-pump-card.md): Heat pump efficiency chart with defrost markers and a draggable target band.
- [Battery Reserve Card](https://statecraft.dev/patterns/battery-reserve-card.md): Battery charge history and forecast with a draggable backup reserve line.
- [System Pulse Card](https://statecraft.dev/patterns/system-pulse-card.md): System monitor popover with segmented CPU, memory and GPU meters, process list and a keep awake timer.
