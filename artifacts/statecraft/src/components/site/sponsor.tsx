import { useState, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import type { PublicSponsor, Tier } from "@workspace/api-client-react";
import { track } from "@/lib/analytics";
import { safeUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

type SponsorFace = Pick<PublicSponsor, "companyName" | "tagline" | "logoLightUrl" | "logoDarkUrl">;

function LogoImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <span className={cn("font-semibold tracking-[-0.02em]", className)}>{alt}</span>;
  return <img src={src} alt={alt} onError={() => setFailed(true)} className={cn("w-auto object-contain", className)} />;
}

/** Sponsor logo, or the company name set as a wordmark when there is no usable image. */
export function SponsorLogo({ sponsor, className }: { sponsor: SponsorFace; className?: string }) {
  const light = safeUrl(sponsor.logoLightUrl);
  const dark = safeUrl(sponsor.logoDarkUrl);
  if (!light) return <span className="max-w-full truncate font-semibold tracking-[-0.02em]">{sponsor.companyName}</span>;
  return (
    <>
      <LogoImage key={light} src={light} alt={sponsor.companyName} className={cn(className, dark ? "dark:hidden" : "dark:grayscale dark:invert")} />
      {dark && <LogoImage key={dark} src={dark} alt={sponsor.companyName} className={cn(className, "hidden dark:block")} />}
    </>
  );
}

/** Real sponsors link out; fictional demo sponsors lead to the booking page. */
export function SponsorLink({ sponsor, placement, className, children, testId }: {
  sponsor: PublicSponsor;
  placement: string;
  className?: string;
  children: ReactNode;
  testId: string;
}) {
  const href = sponsor.placeholder ? null : safeUrl(sponsor.websiteUrl);
  const onClick = () => track("sponsor_click", { sponsor: sponsor.companyName, placement });
  if (!href) return <Link href="/sponsor" className={className} onClick={onClick} data-testid={testId}>{children}</Link>;
  return (
    <a href={href} target="_blank" rel="sponsored noopener noreferrer" className={className} onClick={onClick} data-testid={testId}>
      {children}
    </a>
  );
}

function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="absolute right-2.5 top-2.5 inline-flex h-7 items-center rounded-[10px] border bg-card px-2.5 font-mono text-[10px] tracking-[0.06em] text-muted-foreground">
      {children}
    </span>
  );
}

const cardClass = "surface group/sponsor flex min-w-0 flex-col p-2 text-foreground";

export function SponsorCardFace({ sponsor, demo = false }: { sponsor: SponsorFace; demo?: boolean }) {
  return (
    <>
      <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[12px] bg-well px-8 text-[clamp(1.5rem,2.4vw,2rem)]">
        <SponsorLogo sponsor={sponsor} className="max-h-14 max-w-[70%]" />
        <Pill>{demo ? "DEMO" : "SPONSORED"}</Pill>
      </div>
      <div className="flex flex-1 items-start gap-3 px-3 py-4">
        <div className="min-w-0 flex-1">
          <p className="truncate text-[15px] font-medium">{sponsor.companyName}</p>
          <p className="mt-0.5 line-clamp-3 break-words text-[13px] leading-5 text-muted-foreground">{sponsor.tagline}</p>
        </div>
        <ArrowUpRight aria-hidden="true" className="mt-1 size-4 shrink-0 text-faint transition-transform duration-200 group-hover/sponsor:-translate-y-0.5 group-hover/sponsor:translate-x-0.5" />
      </div>
    </>
  );
}

export const SponsorCardPreview = ({ sponsor }: { sponsor: SponsorFace }) => (
  <div className={cardClass} data-testid="preview-sponsor-card"><SponsorCardFace sponsor={sponsor} /></div>
);

export function GridSponsorSlot({ sponsor, loading, position }: { sponsor?: PublicSponsor; loading: boolean; position: number }) {
  if (loading) {
    return (
      <div className={cardClass} aria-hidden="true">
        <div className="aspect-[4/3] animate-pulse rounded-[12px] bg-well" />
        <div className="space-y-2 px-3 py-4"><div className="h-4 w-1/3 rounded bg-well" /><div className="h-3 w-2/3 rounded bg-well" /></div>
      </div>
    );
  }
  if (sponsor) {
    return (
      <SponsorLink sponsor={sponsor} placement={`grid-${position}`} className={cardClass} testId={`card-sponsor-${position}`}>
        <SponsorCardFace sponsor={sponsor} demo={sponsor.placeholder} />
      </SponsorLink>
    );
  }
  return (
    <Link
      href="/sponsor?tier=featured"
      className={cardClass}
      data-testid={`card-sponsor-open-${position}`}
      onClick={() => track("sponsor_click", { sponsor: "open", placement: `grid-${position}` })}
    >
      <div className="relative flex aspect-[4/3] items-center justify-center rounded-[12px] bg-well p-8">
        <span className="absolute inset-4 rounded-[10px] border border-dashed border-input" aria-hidden="true" />
        <span className="flex items-center gap-2 text-lg font-medium tracking-[-0.02em]">
          Sponsor this spot
          <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-200 group-hover/sponsor:translate-x-1" />
        </span>
      </div>
      <div className="px-3 py-4">
        <p className="text-[15px] font-medium">Your product, in the grid</p>
        <p className="mt-0.5 text-[13px] text-muted-foreground"><span className="font-mono">$199</span> for 30 days</p>
      </div>
    </Link>
  );
}

export function SponsorStrip({ sponsors, loading }: { sponsors: PublicSponsor[]; loading: boolean }) {
  return (
    <div className="flex min-h-16 flex-wrap items-center gap-x-8 gap-y-3 border-y py-4" data-testid="strip-sponsors">
      <span className="text-[13px] text-faint">Sponsored by</span>
      {loading && [88, 112, 76].map((width) => <span key={width} style={{ width }} className="h-5 animate-pulse rounded bg-well" />)}
      {!loading && sponsors.length === 0 && <span className="text-[13px] text-muted-foreground">The first logo here could be yours.</span>}
      {sponsors.map((sponsor) => (
        <SponsorLink
          key={sponsor.id}
          sponsor={sponsor}
          placement="hero-strip"
          testId={`link-strip-sponsor-${sponsor.id}`}
          className="flex items-center gap-2 text-[17px] text-muted-foreground grayscale transition-colors duration-200 hover:text-foreground"
        >
          <SponsorLogo sponsor={sponsor} className="max-h-6 max-w-32" />
          {sponsor.placeholder && <span className="rounded-[5px] border px-1 py-px font-mono text-[9px] text-faint">DEMO</span>}
        </SponsorLink>
      ))}
      <Link href="/sponsor" className="group/s ml-auto inline-flex items-center gap-1.5 text-[13px] text-muted-foreground transition-colors hover:text-foreground" data-testid="link-strip-sponsor">
        Sponsor <ArrowRight aria-hidden="true" className="size-3.5 transition-transform duration-200 group-hover/s:translate-x-0.5" />
      </Link>
    </div>
  );
}

/** A to-scale sketch of the homepage showing where each tier appears. */
export function PlacementMap({ tier, className }: { tier: Tier; className?: string }) {
  const featured = tier === "featured" || tier === "quarterly";
  const on = "bg-primary";
  const off = "bg-foreground/[0.09]";
  const cell = "transition-colors duration-200";
  return (
    <div className={cn("w-full max-w-[250px] rounded-[14px] border bg-card p-4", className)} aria-hidden="true">
      <div className={cn("h-2.5 w-3/5 rounded-sm", off)} />
      <div className={cn("mt-1.5 h-1.5 w-2/5 rounded-sm", off)} />
      <div className="mt-4 flex gap-2 border-y py-2">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className={cn("h-2 w-8 rounded-sm", cell, (tier === "headline" && i === 0) || (featured && i > 0) ? on : off)} />
        ))}
      </div>
      <div className="my-2.5 flex items-center gap-1.5">
        {[14, 24, 20, 26].map((width) => <span key={width} style={{ width }} className={cn("h-2 rounded-full", off)} />)}
        <span className={cn("ml-auto h-2 w-10 rounded-full", cell, tier === "category" ? on : off)} />
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        {Array.from({ length: 21 }, (_, i) => (
          <span key={i} className={cn("aspect-[5/3] rounded-[4px]", cell, (i === 5 && tier !== "category") || ([9, 14, 18].includes(i) && featured) ? on : off)} />
        ))}
      </div>
    </div>
  );
}
