import { useRef } from "react";
import { ArrowDown, ArrowRight, Terminal } from "lucide-react";
import { motion } from "motion/react";
import { Link, useSearch } from "wouter";
import { CodeBlock } from "@/components/site/code-block";
import { CommandLine, CopyButton } from "@/components/site/controls";
import { StateExhibit } from "@/components/site/mark";
import { PatternCard } from "@/components/site/pattern-card";
import { GridSponsorSlot, PlacementMap, SponsorLink, SponsorLogo, SponsorStrip } from "@/components/site/sponsor";
import { usePageMeta } from "@/hooks/use-page-meta";
import { useSponsors } from "@/hooks/use-sponsors";
import { track } from "@/lib/analytics";
import { siteAgentPrompt } from "@/lib/ai-prompt";
import { asset, btn, scrollToId } from "@/lib/site";
import seo from "@/generated/seo.json";
import { categories, installCommand, patterns, SITE_URL } from "@/registry/meta";

const container = "mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8";

// Grid positions for sponsor cards, in booking priority: headline first, then featured.
const SPONSOR_POSITIONS = [6, 15, 10, 19];
// Desktop width of the closing tile, so it always fills the last row of the three columns.
const CLOSING_SPAN = ["lg:col-span-3", "lg:col-span-2", "lg:col-span-1"];

const registryConfig = `{
  "registries": {
    "@statecraft": "${SITE_URL}/r/{name}.json"
  }
}`;

export default function Home() {
  usePageMeta({
    title: seo.title,
    description: seo.description,
    path: "/",
    markdownPath: "/index.md",
    jsonLd: seo.homeJsonLd,
  });
  const sponsors = useSponsors();
  const search = useSearch();
  const params = new URLSearchParams(search);
  const requested = params.get("category");
  const query = (params.get("q") ?? "").trim().toLowerCase();
  const active = categories.find((category) => category.slug === requested);
  const shown = patterns.filter((pattern) => {
    if (active && pattern.category !== active.slug) return false;
    if (!query) return true;
    return [pattern.slug, pattern.name, pattern.description, pattern.category].join(" ").toLowerCase().includes(query);
  });
  const categorySponsor = active && sponsors.forCategory(active.slug);
  const section = useRef<HTMLElement>(null);

  const keepPatternsInView = () => {
    const top = section.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) requestAnimationFrame(() => scrollToId("patterns", false));
  };

  // Every paying sponsor gets a card; the first two spots stay visible as open slots when unbooked.
  const slotCount = Math.max(2, sponsors.strip.length);
  const cells = shown.map((pattern) => <PatternCard key={pattern.slug} pattern={pattern} />);
  if (!active) {
    Array.from({ length: slotCount }, (_, i) => ({ sponsor: sponsors.strip[i], position: SPONSOR_POSITIONS[i] ?? patterns.length + i + 1 }))
      .sort((a, b) => a.position - b.position)
      .forEach(({ sponsor, position }) => {
        cells.splice(position - 1, 0, <GridSponsorSlot key={`sponsor-${position}`} sponsor={sponsor} loading={sponsors.isLoading} position={position} />);
      });
  }
  const pills = [{ slug: null, label: `All (${patterns.length})` }, ...categories.map((category) => ({ slug: category.slug, label: category.name }))];

  return (
    <>
      <section className={container}>
        <div className="grid items-center gap-10 pb-12 pt-14 md:grid-cols-[1.35fr_1fr] md:pt-12 lg:pb-14">
          <div>
            <h1 className="max-w-[11ch] text-[clamp(2.75rem,6.6vw,5.5rem)] font-semibold leading-[0.98]">Live UI patterns for AI agents.</h1>
            <p className="mt-6 max-w-[54ch] text-pretty text-base leading-7 text-muted-foreground sm:text-lg">
              Interactive React and shadcn blocks for streaming, tool calls, reasoning, and approvals. Free to copy, built for light and dark mode.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button type="button" onClick={() => scrollToId("patterns")} className={btn({ variant: "primary" })} data-testid="button-browse">
                Browse patterns <ArrowDown aria-hidden="true" className="size-4" />
              </button>
              <button type="button" onClick={() => scrollToId("cli")} className={btn()} data-testid="button-install-cli">
                <Terminal aria-hidden="true" className="size-4" /> Install via CLI
              </button>
            </div>
          </div>
          <div className="hidden justify-center md:flex lg:justify-end">
            <StateExhibit />
          </div>
        </div>
        <SponsorStrip sponsors={sponsors.strip} loading={sponsors.isLoading} />
      </section>

      <section id="patterns" ref={section} className="scroll-mt-16 pt-6" aria-labelledby="patterns-heading">
        <h2 id="patterns-heading" className="sr-only">Patterns</h2>
        <div className="sticky top-16 z-30 border-b bg-background">
          <div className={`${container} flex flex-col gap-x-6 lg:h-16 lg:flex-row lg:items-center lg:justify-between`}>
            <nav className="scrollbar-none -mx-4 flex min-w-0 gap-1 overflow-x-auto px-4 py-3 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-1" aria-label="Filter by category">
              {pills.map((pill) => {
                const selected = (active?.slug ?? null) === pill.slug;
                const href = pill.slug ? `/?category=${pill.slug}${query ? `&q=${encodeURIComponent(query)}` : ""}` : query ? `/?q=${encodeURIComponent(query)}` : "/";
                return (
                  <Link
                    key={pill.label}
                    href={href}
                    aria-current={selected ? "page" : undefined}
                    onClick={(event) => {
                      keepPatternsInView();
                      event.currentTarget.scrollIntoView({ inline: "center", block: "nearest" });
                    }}
                    data-testid={`button-filter-${pill.slug ?? "all"}`}
                    className="relative inline-flex h-9 shrink-0 items-center rounded-[10px] px-3.5 text-[13px] font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground aria-[current=page]:text-primary-foreground"
                  >
                    {selected && <motion.span layoutId="filter-pill" transition={{ type: "spring", duration: 0.28, bounce: 0.12 }} className="absolute inset-0 rounded-[10px] bg-primary" />}
                    <span className="relative tabular-nums">{pill.label}</span>
                  </Link>
                );
              })}
            </nav>
            {active && (
              <div key={active.slug} className="shrink-0 pb-3 animate-in fade-in duration-200 lg:py-0">
                {categorySponsor ? (
                  <SponsorLink sponsor={categorySponsor} placement={`category-${active.slug}`} testId="link-category-sponsor" className="flex h-9 w-fit items-center gap-2 rounded-[10px] border bg-card px-3 text-[13px] transition-colors hover:bg-well">
                    <span className="text-faint">{categorySponsor.placeholder ? "Demo" : "Sponsored by"}</span>
                    <SponsorLogo sponsor={categorySponsor} className="max-h-4 max-w-24" />
                  </SponsorLink>
                ) : (
                  <Link href={`/sponsor?tier=category&category=${active.slug}`} data-testid="link-category-open" className="flex h-9 w-fit items-center gap-1.5 rounded-[10px] border border-dashed border-input px-3 text-[13px] text-muted-foreground transition-colors hover:text-foreground">
                    Sponsor this category <ArrowRight aria-hidden="true" className="size-3.5" />
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>

        <div className={`${container} grid gap-4 pb-24 pt-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-5`}>
          {cells}
          {active && <GridSponsorSlot sponsor={sponsors.strip[0]} loading={sponsors.isLoading} position={6} />}
          {!active && (
            <a
              href="https://x.com/cyrillekuete"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="link-request-pattern"
              className={`group/req hidden flex-col justify-end rounded-[20px] border border-dashed border-input p-8 lg:flex ${CLOSING_SPAN[cells.length % 3]}`}
            >
              <span className="max-w-[18ch] text-[28px] font-medium leading-tight tracking-[-0.02em]">Missing a state your agent needs?</span>
              <span className="mt-3 flex items-center gap-1.5 text-sm text-muted-foreground transition-colors group-hover/req:text-foreground">
                Ask @cyrillekuete on X <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-200 group-hover/req:translate-x-0.5" />
              </span>
            </a>
          )}
        </div>
      </section>

      <section id="cli" className="scroll-mt-16 border-t">
        <div className={`${container} grid gap-12 py-20 lg:grid-cols-[1fr_1.35fr] lg:gap-20 lg:py-28`}>
          <div>
            <h2 className="max-w-[13ch] text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.05]">One command, one file, all yours.</h2>
            <p className="mt-5 max-w-[46ch] leading-7 text-muted-foreground">
              Every pattern is a single React and Tailwind file in the shadcn registry format. It lands in your repo, and you edit it like anything else there.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={asset("llms.txt")} className={btn()} data-testid="link-llms">Read llms.txt</a>
              <CopyButton text={siteAgentPrompt()} label="Copy prompt for AI" testId="button-copy-site-prompt" onCopy={() => track("pattern_copy_prompt", { pattern: "site" })} />
            </div>
            <p className="mt-3 max-w-[40ch] text-sm leading-6 text-muted-foreground">A plain index of all {patterns.length} patterns and their install commands, for your agent to read. The full reference is <a href={asset("llms-full.txt")} className="text-foreground underline decoration-input underline-offset-4 hover:decoration-foreground" data-testid="link-llms-full">llms-full.txt</a>.</p>
          </div>
          <div className="min-w-0 space-y-10">
            <div>
              <h3 className="mb-3 font-medium">From the terminal</h3>
              <CommandLine command={installCommand("action-approval-card")} testId="button-copy-cli-example" onCopy={() => track("pattern_copy_cli", { pattern: "action-approval-card" })} />
            </div>
            <div>
              <h3 className="mb-3 font-medium">From your coding agent, over MCP</h3>
              <CommandLine command={`${SITE_URL}/api/mcp`} testId="button-copy-mcp-url" />
              <p className="my-4 text-sm leading-6 text-muted-foreground">
                Point Cursor, Claude Code, Codex, or Windsurf at this read-only MCP endpoint. Tools: <code className="font-mono text-foreground">list_patterns</code>, <code className="font-mono text-foreground">search_patterns</code>, and <code className="font-mono text-foreground">get_pattern</code>. You can also start from <a href={asset("llms.txt")} className="text-foreground underline decoration-input underline-offset-4 hover:decoration-foreground">llms.txt</a>.
              </p>
              <CommandLine command="npx shadcn@latest mcp init" testId="button-copy-mcp" />
              <p className="my-4 text-sm leading-6 text-muted-foreground">
                Or add the registry to <code className="font-mono text-foreground">components.json</code>, then ask for a pattern by name, like <code className="font-mono text-foreground">@statecraft/live-plan-checklist</code>.
              </p>
              <div className="relative">
                <CodeBlock code={registryConfig} language="json" />
                <CopyButton text={registryConfig} label="Copy" testId="button-copy-registry" className="absolute right-2 top-2" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="questions" className="scroll-mt-16 border-t">
        <div className={`${container} py-20 lg:py-24`}>
          <h2 className="max-w-[16ch] text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.05]">Questions developers ask.</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {seo.faqs.map((faq) => (
              <article key={faq.question}>
                <h3 className="text-base font-medium">{faq.question}</h3>
                <p className="mt-2 max-w-[54ch] text-sm leading-6 text-muted-foreground">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${container} pb-20`}>
        <div className="grid items-center gap-10 overflow-hidden rounded-[20px] bg-well px-6 pt-12 sm:px-12 md:grid-cols-[1.5fr_1fr] md:pt-0">
          <div className="md:py-20">
            <h2 className="max-w-[18ch] text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1.04]">Put your product in front of engineers shipping AI apps.</h2>
            <Link href="/sponsor" className={`${btn({ variant: "primary" })} mt-8`} data-testid="link-view-spots">
              View sponsor spots <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <PlacementMap tier="featured" className="mx-auto max-h-[300px] translate-y-6 self-end overflow-hidden rounded-b-none md:mr-0" />
        </div>
      </section>
    </>
  );
}
