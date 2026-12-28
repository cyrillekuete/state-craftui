import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import { ErrorBoundary, type ErrorFallbackProps } from "@/components/error-boundary";
import { track } from "@/lib/analytics";
import { getPatternComponent } from "@/registry";
import { categories, installCommand, type PatternMeta, type PatternState } from "@/registry/meta";
import { CopyButton, ReplayButton } from "./controls";

function PreviewFallback({ resetError }: ErrorFallbackProps) {
  return (
    <div className="text-center text-sm text-muted-foreground">
      <p>This demo stopped unexpectedly.</p>
      <button type="button" onClick={resetError} className="mt-2 font-medium text-foreground underline underline-offset-4" data-testid="button-restart-demo">
        Restart it
      </button>
    </div>
  );
}

export function PatternDemo({ slug, state, runKey, size }: { slug: string; state?: PatternState; runKey: string | number; size?: "default" | "large" | "card" }) {
  const Demo = getPatternComponent(slug);
  if (!Demo) return <p className="text-center text-sm text-muted-foreground">This demo is not available right now.</p>;
  return (
    <ErrorBoundary FallbackComponent={PreviewFallback} resetKey={runKey}>
      <div className={size ? "w-full" : undefined} style={{ zoom: size === "large" && slug !== "split-artifact-drawer" ? 1.2 : undefined }}>
        <Demo key={runKey} state={state} size={size} />
      </div>
    </ErrorBoundary>
  );
}

/** Shrinks tall demos to fit the well. Only ever shrinks, so a growing demo never makes it bounce. */
function FitToWell({ children }: { children: ReactNode }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const box = outer.current;
    const content = inner.current;
    if (!box || !content) return;
    let width = 0;
    let smallest = 1;
    const observer = new ResizeObserver(() => {
      if (box.clientWidth !== width) {
        width = box.clientWidth;
        smallest = 1;
      }
      if (content.offsetHeight > 0) smallest = Math.min(smallest, Math.max(0.6, box.clientHeight / content.offsetHeight));
      setScale(smallest);
    });
    observer.observe(box);
    observer.observe(content);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={outer} className="absolute inset-x-4 bottom-4 top-12 flex items-center justify-center">
      <div
        ref={inner}
        className="grid shrink-0 justify-items-center transition-[transform,width] duration-200 motion-reduce:transition-none [&>*]:max-w-full"
        style={{ transform: `scale(${scale})`, width: `${100 / scale}%` }}
      >
        {children}
      </div>
    </div>
  );
}

export function PatternCard({ pattern }: { pattern: PatternMeta }) {
  const well = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [run, setRun] = useState(0);
  const category = categories.find((item) => item.slug === pattern.category);

  useEffect(() => {
    const node = well.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: "120px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <article className="surface group/card flex min-w-0 flex-col p-2 animate-in fade-in duration-200" data-testid={`card-pattern-${pattern.slug}`}>
      <div ref={well} className="relative aspect-[4/3] overflow-hidden rounded-[12px] bg-well text-foreground">
        {near && (
          <FitToWell>
            <PatternDemo slug={pattern.slug} runKey={run} size={pattern.slug === "split-artifact-drawer" ? "card" : undefined} />
          </FitToWell>
        )}
        <ReplayButton
          className="absolute right-2.5 top-2.5 z-10"
          testId={`button-replay-${pattern.slug}`}
          onClick={() => {
            setRun((value) => value + 1);
            track("pattern_replay", { pattern: pattern.slug });
          }}
        />
      </div>
      <div className="flex flex-1 items-center gap-2 pr-1">
        <Link href={`/patterns/${pattern.slug}`} className="min-w-0 flex-1 rounded-[10px] py-4 pl-3" data-testid={`link-pattern-${pattern.slug}`}>
          <h3 className="flex items-center gap-1 text-[15px] font-medium">
            <span className="truncate">{pattern.name}</span>
            <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 -translate-x-1 text-faint opacity-0 transition-[transform,opacity] duration-200 group-hover/card:translate-x-0 group-hover/card:opacity-100" />
          </h3>
          <p className="mt-0.5 truncate text-[13px] text-muted-foreground">{category?.name}</p>
        </Link>
        <CopyButton
          iconOnly
          text={installCommand(pattern.slug)}
          label={`Copy CLI command for ${pattern.name}`}
          testId={`button-copy-cli-${pattern.slug}`}
          onCopy={() => track("pattern_copy_cli", { pattern: pattern.slug })}
        />
      </div>
    </article>
  );
}
