import { useEffect, useRef, useState } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import { ArrowUpRight } from "lucide-react";
import { Link, useParams } from "wouter";
import { CodeBlock } from "@/components/site/code-block";
import { CommandLine, CopyButton, ReplayButton, Segmented, ThemeSegment } from "@/components/site/controls";
import { PatternCard, PatternDemo } from "@/components/site/pattern-card";
import { SponsorLink } from "@/components/site/sponsor";
import { usePageMeta } from "@/hooks/use-page-meta";
import { useSponsors } from "@/hooks/use-sponsors";
import { useTheme, type Theme } from "@/hooks/use-theme";
import { track } from "@/lib/analytics";
import { patternAgentPrompt } from "@/lib/ai-prompt";
import { asset } from "@/lib/site";
import { wireSnippet } from "@/lib/snippets";
import { cn } from "@/lib/utils";
import NotFound from "@/pages/not-found";
import { getPatternSource } from "@/registry";
import seo from "@/generated/seo.json";
import { categories, installCommand, patterns, type PatternMeta, type PatternState } from "@/registry/meta";

const container = "mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8";
const stateLabels: Record<PatternState, string> = { idle: "Idle", running: "Running", done: "Done", error: "Error" };
const tabClass =
  "relative -mb-px shrink-0 border-b border-transparent py-3.5 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground data-[state=active]:border-foreground data-[state=active]:text-foreground";

function Stage({ pattern }: { pattern: PatternMeta }) {
  const { theme: siteTheme } = useTheme();
  const [override, setOverride] = useState<Theme | null>(null);
  const [state, setState] = useState<PatternState | "auto">("auto");
  const [run, setRun] = useState(0);
  const [scale, setScale] = useState(1);
  const [contentHeight, setContentHeight] = useState(0);
  const [scrollable, setScrollable] = useState(false);
  const compactPreview = pattern.slug === "payments-funnel-card";
  const viewportRef = useRef<HTMLDivElement>(null);
  const demoRef = useRef<HTMLDivElement>(null);
  const theme = override ?? siteTheme;

  useEffect(() => {
    const viewport = viewportRef.current;
    const demo = demoRef.current;
    if (!viewport || !demo) return;

    const fit = () => {
      const availableWidth = Math.max(0, viewport.clientWidth - 16);
      const availableHeight = Math.max(0, viewport.clientHeight - 16);
      const naturalWidth = demo.scrollWidth;
      const naturalHeight = demo.scrollHeight;
      if (!naturalWidth || !naturalHeight) return;

      const next = Math.max(compactPreview ? 0.3 : 0.55, Math.min(1, availableWidth / naturalWidth, availableHeight / naturalHeight));
      setContentHeight((current) => (current === naturalHeight ? current : naturalHeight));
      setScrollable(!compactPreview && naturalHeight * next > availableHeight + 1);
      setScale((current) => (Math.abs(current - next) < 0.01 ? current : next));
    };

    const observer = new ResizeObserver(fit);
    observer.observe(viewport);
    observer.observe(demo);
    fit();
    return () => observer.disconnect();
  }, [compactPreview, pattern.slug, run]);

  return (
    <div className="surface p-1.5 sm:p-2">
      <div className="flex flex-wrap items-center justify-between gap-2 p-1.5 pb-2">
        {pattern.states.length > 1 ? (
          <Segmented
            label="Pattern state"
            value={state}
            testId="button-state"
            onChange={(next) => {
              setState(next);
              setRun((value) => value + 1);
            }}
            options={[{ value: "auto", label: "Autoplay" }, ...pattern.states.map((item) => ({ value: item, label: stateLabels[item] }))]}
          />
        ) : (
          <p className="px-2 text-[13px] text-muted-foreground">Try it: every control works.</p>
        )}
        <div className="flex items-center gap-2">
          <ReplayButton
            className="h-8 px-2.5 text-xs"
            testId="button-replay-stage"
            onClick={() => {
              setState("auto");
              setRun((value) => value + 1);
              track("pattern_replay", { pattern: pattern.slug });
            }}
          />
          <ThemeSegment value={theme} onChange={setOverride} testId="button-stage-theme" />
        </div>
      </div>
      <div
        ref={viewportRef}
        className={cn(theme, "relative flex justify-center overflow-x-hidden rounded-[12px] bg-well px-2 py-3 text-foreground sm:px-6", compactPreview ? "overflow-y-hidden" : "overflow-y-auto", scrollable ? "items-start" : "items-center")}
        data-testid="stage-pattern"
        style={{ height: "clamp(320px, calc(100dvh - 350px), 560px)" }}
      >
        <div
          ref={demoRef}
          className="grid w-full max-w-[900px] justify-items-center transition-transform duration-200 motion-reduce:transition-none [&>*]:max-w-full [&>*]:w-full"
          style={{ transform: `scale(${scale})`, transformOrigin: "center", marginBottom: contentHeight ? `${(scale - 1) * contentHeight}px` : undefined }}
        >
          <PatternDemo slug={pattern.slug} state={state === "auto" ? undefined : state} runKey={run} size="large" />
        </div>
      </div>
    </div>
  );
}

function PatternPage({ pattern }: { pattern: PatternMeta }) {
  const category = categories.find((item) => item.slug === pattern.category)!;
  const { forCategory } = useSponsors();
  const sponsor = forCategory(pattern.category);
  const source = getPatternSource(pattern.slug);
  const snippet = wireSnippet(pattern);
  const related = patterns.filter((item) => item.category === pattern.category && item.slug !== pattern.slug);

  const page = seo.patterns[pattern.slug as keyof typeof seo.patterns];
  usePageMeta({
    title: page.title,
    description: page.description,
    path: `/patterns/${pattern.slug}`,
    markdownPath: `/patterns/${pattern.slug}.md`,
    ogType: "article",
    jsonLd: page.jsonLd,
  });

  return (
    <div className={container}>
      <nav aria-label="Breadcrumb" className="pt-4 sm:pt-5">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-muted-foreground">
          <li><Link href="/#patterns" className="hover:text-foreground" data-testid="link-breadcrumb-patterns">Patterns</Link></li>
          <li aria-hidden="true" className="text-faint">/</li>
          <li><Link href={`/?category=${category.slug}#patterns`} className="hover:text-foreground" data-testid="link-breadcrumb-category">{category.name}</Link></li>
          <li aria-hidden="true" className="text-faint">/</li>
          <li aria-current="page" className="text-foreground">{pattern.name}</li>
        </ol>
      </nav>

      <header className="grid gap-2 pb-4 pt-5 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-8">
        <h1 className="text-[clamp(1.875rem,3.4vw,2.75rem)] font-semibold leading-[1.05]">{pattern.name}</h1>
        <p className="max-w-[56ch] text-pretty text-sm leading-6 text-muted-foreground lg:pb-1" data-testid="text-description">{pattern.description}</p>
      </header>

      <Stage pattern={pattern} />

      <section className="mt-12 grid gap-6 md:grid-cols-3" aria-labelledby="pattern-answers">
        <h2 id="pattern-answers" className="sr-only">About this pattern</h2>
        <article>
          <h3 className="text-sm font-medium">What is {pattern.name}?</h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">{page.answers.what}</p>
        </article>
        <article>
          <h3 className="text-sm font-medium">When to use it</h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">{page.answers.when}</p>
        </article>
        <article>
          <h3 className="text-sm font-medium">How to install it with shadcn/CLI</h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">{page.answers.install}</p>
        </article>
      </section>

      <Tabs.Root defaultValue="cli" className="mt-12">
        <Tabs.List aria-label="Install and code" className="scrollbar-none flex gap-7 overflow-x-auto overflow-y-hidden border-b">
          <Tabs.Trigger value="cli" className={tabClass} data-testid="tab-cli">CLI</Tabs.Trigger>
          <Tabs.Trigger value="code" className={tabClass} data-testid="tab-code">Code</Tabs.Trigger>
          <Tabs.Trigger value="wire" className={tabClass} data-testid="tab-wire">
            {sponsor ? `Wire it live with ${sponsor.companyName}` : "Wire it live"}
          </Tabs.Trigger>
        </Tabs.List>
        <div className="min-h-[220px] pt-6">
          <Tabs.Content value="cli" className="space-y-4">
            <CommandLine command={installCommand(pattern.slug)} testId="button-copy-cli" onCopy={() => track("pattern_copy_cli", { pattern: pattern.slug })} />
            <div className="flex flex-wrap items-center gap-3">
              <CopyButton
                text={patternAgentPrompt(pattern)}
                label="Copy prompt for AI"
                testId="button-copy-ai-prompt"
                onCopy={() => track("pattern_copy_prompt", { pattern: pattern.slug })}
              />
              <p className="text-sm leading-6 text-muted-foreground">
                A ready prompt for Cursor, Claude Code, Codex, or ChatGPT.
              </p>
            </div>
            <p className="text-sm leading-6 text-muted-foreground">
              Adds one file to your project. You can also read the <a href={asset(`r/${pattern.slug}.json`)} className="text-foreground underline decoration-input underline-offset-4 hover:decoration-foreground" data-testid="link-registry-json">registry JSON</a> it installs from, the <a href={asset(`patterns/${pattern.slug}.md`)} className="text-foreground underline decoration-input underline-offset-4 hover:decoration-foreground" data-testid="link-pattern-markdown">Markdown</a> reference, or connect a coding agent through <a href={asset("llms.txt")} className="text-foreground underline decoration-input underline-offset-4 hover:decoration-foreground">llms.txt</a> or <a href={asset("api/mcp")} className="text-foreground underline decoration-input underline-offset-4 hover:decoration-foreground" data-testid="link-mcp">/api/mcp</a>.
            </p>
          </Tabs.Content>
          <Tabs.Content value="code">
            {source ? (
              <div>
                <div className="mb-3 flex items-center justify-between gap-4">
                  <span className="truncate font-mono text-[13px] text-muted-foreground">{pattern.slug}.tsx</span>
                  <CopyButton text={source} label="Copy code" testId="button-copy-code" onCopy={() => track("pattern_copy_code", { pattern: pattern.slug })} />
                </div>
                <CodeBlock code={source} numbered />
              </div>
            ) : (
              <p className="rounded-[12px] bg-well px-6 py-14 text-center text-sm text-muted-foreground">The source for this pattern is not available right now.</p>
            )}
          </Tabs.Content>
          <Tabs.Content value="wire">
            {sponsor && (
              <SponsorLink sponsor={sponsor} placement={`wire-${pattern.category}`} testId="link-wire-sponsor" className="group/w mb-5 flex items-center gap-4 rounded-[12px] border bg-card px-5 py-4 transition-colors hover:bg-well">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{sponsor.companyName}</p>
                  <p className="mt-0.5 text-[13px] leading-5 text-muted-foreground">{sponsor.tagline}</p>
                </div>
                <span className="font-mono text-[10px] tracking-[0.06em] text-faint">{sponsor.placeholder ? "DEMO" : "SPONSORED"}</span>
                <ArrowUpRight aria-hidden="true" className="size-4 text-faint transition-transform duration-200 group-hover/w:-translate-y-0.5 group-hover/w:translate-x-0.5" />
              </SponsorLink>
            )}
            <div className="mb-3 flex items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground">A starting point with the AI SDK. Works with any provider it supports.</p>
              <CopyButton text={snippet} label="Copy" testId="button-copy-wire" onCopy={() => track("pattern_copy_code", { pattern: pattern.slug, tab: "wire" })} />
            </div>
            <CodeBlock code={snippet} />
          </Tabs.Content>
        </div>
      </Tabs.Root>

      <section className="pb-24 pt-20">
        <h2 className="mb-6 text-2xl font-semibold">More in {category.name}</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {related.map((item) => <PatternCard key={item.slug} pattern={item} />)}
        </div>
      </section>
    </div>
  );
}

export default function PatternDetail() {
  const { slug } = useParams<{ slug: string }>();
  const pattern = patterns.find((item) => item.slug === slug);
  return pattern ? <PatternPage key={pattern.slug} pattern={pattern} /> : <NotFound />;
}
