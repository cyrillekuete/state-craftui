# Statecraft

> Interactive React and shadcn blocks for streaming, tool calls, reasoning, and approvals. Free to copy, built for light and dark mode.

Statecraft is a free gallery and shadcn registry of 24 live React UI patterns for AI agents. Patterns are MIT licensed, free to copy, and built with React and Tailwind for light and dark mode.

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

Statecraft is a free gallery and shadcn-compatible registry of 24 live React UI patterns for AI agents, covering prompt input, streaming, tool calls, approvals, multi-agent runs, and voice.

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
- [Model & Reasoning Picker](https://statecraft.dev/patterns/model-reasoning-picker.md): Compact model dropdown with latency and cost badges and a Low / Med / High reasoning-effort toggle.
- [Slash Command & Skill Menu](https://statecraft.dev/patterns/slash-command-menu.md): Floating /command palette with arrow-key navigation and live filtering.
- [Context Window Meter](https://statecraft.dev/patterns/context-window-meter.md): Segmented token bar for system, files and messages with a percentage readout and an animated Compact button.

## Streaming & Reasoning

- [Zero-Shift Streaming Reply](https://statecraft.dev/patterns/zero-shift-streaming-reply.md): Token-by-token markdown streaming at a stable height, with Copy and Regenerate actions on completion.
- [Collapsible Thinking Trace](https://statecraft.dev/patterns/collapsible-thinking-trace.md): Pulsing Thinking pill with a live timer that unfolds into structured reasoning steps.
- [Live Plan Checklist](https://statecraft.dev/patterns/live-plan-checklist.md): Four-step plan moving through queued, running and done with per-step durations.
- [Streaming Activity Bar](https://statecraft.dev/patterns/streaming-activity-bar.md): Single-line status strip with pulsing dot, live timer, rotating step label and a Stop button.

## Tool Calls & Citations

- [Tool Call Accordion](https://statecraft.dev/patterns/tool-call-accordion.md): One-line tool row that turns from spinner to check and expands to JSON arguments and output.
- [Inline Citation Popover](https://statecraft.dev/patterns/inline-citation-popover.md): Streamed paragraph with numbered citation pills that reveal source cards on hover or focus.
- [Source Shelf](https://statecraft.dev/patterns/source-shelf.md): Horizontal rail of fetched web and doc cards sliding in as the agent reads them, with a count badge.
- [Tool Error & Retry Card](https://statecraft.dev/patterns/tool-error-retry-card.md): Failure state showing a 429 rate limit with a Retry button that transitions to success.

## Approvals & Control

- [Action Approval Card](https://statecraft.dev/patterns/action-approval-card.md): Human-in-the-loop gate showing exact tool parameters with Approve, Edit and Deny.
- [Batch Permission Queue](https://statecraft.dev/patterns/batch-permission-queue.md): Stacked deck of three pending agent actions to approve or reject one by one, or all at once.
- [Autonomy Level Switcher](https://statecraft.dev/patterns/autonomy-level-switcher.md): Segmented control for Ask every time, Safe auto and Full auto with risk-level helper text.
- [Diff & Rollback Card](https://statecraft.dev/patterns/diff-rollback-card.md): Compact before-and-after diff with Accept and Undo.

## Multi-Agent & Artifacts

- [Subagent Run Tree](https://statecraft.dev/patterns/subagent-run-tree.md): Orchestrator spawning Researcher, Coder and Reviewer subagents with live status, duration and rolled-up spend.
- [Trace Waterfall Mini-View](https://statecraft.dev/patterns/trace-waterfall-mini.md): Timeline bars showing latency and cost per LLM or tool call, highlighting the slowest step.
- [Split Artifact Drawer](https://statecraft.dev/patterns/split-artifact-drawer.md): Side-by-side chat and artifact preview or code panel with a v1 / v2 switcher.
- [Agent Spend & Health Pill](https://statecraft.dev/patterns/agent-spend-health-pill.md): Header telemetry pill with run cost, success rate and active runs that expands into a breakdown.

## Voice & Realtime

- [Voice Waveform & Turn-State Orb](https://statecraft.dev/patterns/voice-waveform-orb.md): Tactile voice orb and bar visualizer that morph between Listening, Thinking and Speaking, with state switching and replay.
- [Live Transcript & Interruption Stream](https://statecraft.dev/patterns/live-transcript-interruption.md): Streaming conversation captions with mono timestamps and an animated user barge-in that interrupts the AI sentence.
- [Voice Mode Switcher Bar](https://statecraft.dev/patterns/voice-mode-switcher.md): Compact Text, Voice Memo and Live Call selector with a simulated recording timer, waveform, mute and end controls.
- [Call Summary & Action-Item Card](https://statecraft.dev/patterns/call-summary-action-card.md): Post-call summary with a simulated audio scrubber, three key decisions and one-click task and recap actions.
