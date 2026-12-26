import { Link } from "wouter";
import { StateGlyph } from "@/components/site/mark";
import { SectionLink } from "@/components/site/shell";
import { usePageMeta } from "@/hooks/use-page-meta";
import { btn } from "@/lib/site";

export default function NotFound() {
  usePageMeta({ title: "Page not found | Statecraft", description: "There is no page at this address.", path: "/", noindex: true });
  return (
    <div className="mx-auto flex min-h-[70dvh] max-w-[1160px] flex-col justify-center px-4 py-16 sm:px-6 lg:px-8">
      <StateGlyph phase="queued" className="-ml-7 size-36" />
      <h1 className="mt-2 max-w-[16ch] text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[1.02]">This page never left the queue.</h1>
      <p className="mt-5 text-muted-foreground">There is nothing at this address. All 20 patterns are where you left them.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <SectionLink section="patterns" className={btn({ variant: "primary" })} testId="link-404-patterns">Browse patterns</SectionLink>
        <Link href="/" className={btn()} data-testid="link-404-home">Go home</Link>
      </div>
    </div>
  );
}
