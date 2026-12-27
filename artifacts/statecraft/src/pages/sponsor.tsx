import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Check, LoaderCircle } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { useSearch } from "wouter";
import { z } from "zod";
import { CategorySlug, getGetSponsorsQueryKey, useCancelSponsorCheckout, useCreateSponsorCheckout, type Tier } from "@workspace/api-client-react";
import { ThemeSegment } from "@/components/site/controls";
import { StateGlyph } from "@/components/site/mark";
import { PlacementMap, SponsorCardPreview } from "@/components/site/sponsor";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { usePageMeta } from "@/hooks/use-page-meta";
import { useSponsors } from "@/hooks/use-sponsors";
import { useTheme, type Theme } from "@/hooks/use-theme";
import { track } from "@/lib/analytics";
import { btn, errorMessage, safeUrl, scrollToId } from "@/lib/site";
import { isTier, tierById, tiers } from "@/lib/sponsor-tiers";
import { cn } from "@/lib/utils";
import seo from "@/generated/seo.json";
import { categories, patterns } from "@/registry/meta";

const webAddress = (message: string) =>
  z.string().trim().min(1, message).max(500, "Keep the address under 500 characters").refine((value) => safeUrl(value) !== null, "Enter a full address starting with https://");

const schema = z
  .object({
    tier: z.enum(["category", "featured", "headline", "quarterly"]),
    categorySlug: z.string(),
    companyName: z.string().trim().min(1, "Enter your company name").max(60, "Keep it under 60 characters"),
    websiteUrl: webAddress("Enter your website address"),
    tagline: z.string().trim().min(1, "Enter a short tagline").max(90, "Keep it to 90 characters"),
    logoLightUrl: webAddress("Enter a link to your logo"),
    logoDarkUrl: z.string().trim().max(500).refine((value) => value === "" || safeUrl(value) !== null, "Enter a full address starting with https://"),
    contactEmail: z.string().trim().min(1, "Enter your email").max(200).email("Enter a valid email address"),
  })
  .refine((value) => value.tier !== "category" || value.categorySlug in CategorySlug, { path: ["categorySlug"], message: "Pick a category" });

type Values = z.infer<typeof schema>;
type TextField = Exclude<keyof Values, "tier" | "categorySlug">;

const inputClass =
  "h-11 w-full rounded-[10px] border border-input bg-card px-3.5 text-base text-foreground transition-colors placeholder:text-faint hover:border-faint aria-[invalid=true]:border-destructive sm:text-sm";

const container = "mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8";

function fromSearch(search: string) {
  const params = new URLSearchParams(search);
  const tier = params.get("tier");
  const category = params.get("category") ?? "";
  return { tier: (isTier(tier) ? tier : "featured") as Tier, categorySlug: category in CategorySlug ? category : "" };
}

export default function Sponsor() {
  usePageMeta({
    title: seo.sponsor.title,
    description: seo.sponsor.description,
    path: "/sponsor",
    jsonLd: seo.sponsor.jsonLd,
  });
  const search = useSearch();
  const { theme: siteTheme } = useTheme();
  const [previewOverride, setPreviewOverride] = useState<Theme | null>(null);
  const previewTheme = previewOverride ?? siteTheme;
  const { overview, isLoading } = useSponsors();
  const [confirmation, setConfirmation] = useState<string | null>(null);
  const checkout = useCreateSponsorCheckout();
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { ...fromSearch(search), companyName: "", websiteUrl: "", tagline: "", logoLightUrl: "", logoDarkUrl: "", contactEmail: "" },
  });
  const { setValue } = form;

  // Back from Stripe without paying: release the spot this buyer was holding.
  const queryClient = useQueryClient();
  const refreshSpots = () => void queryClient.invalidateQueries({ queryKey: getGetSponsorsQueryKey() });
  const { mutate: cancelCheckout } = useCancelSponsorCheckout({ mutation: { onSuccess: refreshSpots } });
  const cancelled = new URLSearchParams(search).get("cancelled");
  useEffect(() => {
    if (cancelled) cancelCheckout({ sponsorshipId: cancelled });
  }, [cancelled, cancelCheckout]);

  useEffect(() => {
    const next = fromSearch(search);
    setValue("tier", next.tier);
    setValue("categorySlug", next.categorySlug);
  }, [search, setValue]);

  const values = form.watch();
  const selected = tierById(values.tier)!;
  const taken = overview?.takenCategories ?? [];
  const availability = Array.isArray(overview?.availability) ? overview.availability : undefined;
  const hasAvailability = availability !== undefined && tiers.every((tier) => availability.some((item) => item.tier === tier.id));
  const remaining = (tier: Tier) => availability?.find((item) => item.tier === tier)?.remaining;
  const soldOut = (tier: Tier) => remaining(tier) === 0;
  const categoryTaken = values.tier === "category" && taken.includes(values.categorySlug);
  const blocked = !hasAvailability || soldOut(values.tier) || categoryTaken;
  // Featured and quarterly draw from the same three slots, so count them once.
  const open = hasAvailability ? (["category", "featured", "headline"] as const).reduce((sum, tier) => sum + (remaining(tier) ?? 0), 0) : null;

  const pickTier = (tier: Tier) => {
    setValue("tier", tier);
    form.clearErrors("categorySlug");
  };

  const submit = form.handleSubmit((data) => {
    track("sponsor_checkout_start", { tier: data.tier });
    checkout.mutate(
      {
        data: {
          tier: data.tier,
          categorySlug: data.tier === "category" ? (data.categorySlug as CategorySlug) : undefined,
          companyName: data.companyName,
          websiteUrl: data.websiteUrl,
          tagline: data.tagline,
          logoLightUrl: data.logoLightUrl,
          logoDarkUrl: data.logoDarkUrl || undefined,
          contactEmail: data.contactEmail,
        },
      },
      {
        onSuccess: (result) => {
          if (result.mode === "stripe" && result.checkoutUrl) {
            window.location.assign(result.checkoutUrl);
            return;
          }
          setConfirmation(result.message);
          requestAnimationFrame(() => scrollToId("book"));
        },
        // The spot may have just been taken, so show current availability.
        onError: refreshSpots,
      },
    );
  });
  const leaving = checkout.data?.mode === "stripe";

  const textField = (name: TextField, label: string, props: { placeholder?: string; type?: string; autoComplete?: string; optional?: boolean; maxLength?: number; wide?: boolean }) => (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem className={cn("space-y-2", props.wide && "sm:col-span-2")}>
          <div className="flex items-baseline justify-between gap-3">
            <FormLabel className="text-sm font-medium">{label}{props.optional && <span className="font-normal text-muted-foreground"> (optional)</span>}</FormLabel>
            {name === "tagline" && (
              <span className={cn("font-mono text-xs", field.value.length > 90 ? "text-destructive" : "text-faint")} data-testid="text-tagline-count">{field.value.length}/90</span>
            )}
          </div>
          <FormControl>
            <input {...field} type={props.type ?? "text"} placeholder={props.placeholder} autoComplete={props.autoComplete} maxLength={props.maxLength} className={inputClass} data-testid={`input-${name}`} />
          </FormControl>
          <FormMessage className="text-[13px]" />
        </FormItem>
      )}
    />
  );

  return (
    <>
      <section className={`${container} grid gap-8 pb-12 pt-14 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:pt-20`}>
        <div>
          <span className="inline-flex h-8 items-center rounded-[10px] border bg-card px-3 text-[13px] font-medium" data-testid="badge-founding">Founding Sponsor Rates</span>
          <h1 className="mt-6 text-[clamp(2.75rem,6.4vw,5.25rem)] font-semibold leading-[0.98]">Sponsor Statecraft</h1>
        </div>
        <div className="lg:pb-2">
          <p className="max-w-[46ch] text-pretty text-lg leading-7 text-muted-foreground">Reach product designers and full-stack engineers actively building AI agents.</p>
          <ul className="mt-5 flex flex-wrap gap-2 text-[13px] text-muted-foreground">
            <li className="flex h-8 items-center gap-1.5 rounded-[10px] bg-well px-3"><span className="font-mono text-foreground">{patterns.length}</span> live patterns</li>
            <li className="flex h-8 items-center gap-1.5 rounded-[10px] bg-well px-3"><span className="font-mono text-foreground">{categories.length}</span> categories</li>
            {open !== null && (
              <li className="flex h-8 items-center gap-1.5 rounded-[10px] bg-well px-3" data-testid="text-open-spots">
                <span className="size-1.5 rounded-full bg-[#10B981]" aria-hidden="true" /><span className="font-mono text-foreground">{open}</span> {open === 1 ? "spot" : "spots"} open
              </li>
            )}
          </ul>
        </div>
      </section>

      <section className={container} aria-label="Sponsorship tiers">
        {!isLoading && !hasAvailability && (
          <p className="mb-4 rounded-[12px] border border-destructive/40 px-4 py-3 text-sm text-destructive" role="alert" data-testid="text-availability-error">
            Sponsor availability could not be loaded. Refresh the page and try again.
          </p>
        )}
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-[1fr_1.12fr_1fr_1fr]">
          {tiers.map((tier) => {
            const left = remaining(tier.id);
            const gone = left === 0;
            const popular = tier.id === "featured";
            return (
              <article key={tier.id} className={cn("surface flex flex-col p-6", popular && "border-primary")} data-testid={`card-tier-${tier.id}`}>
                <div className="flex min-h-7 items-start justify-between gap-3">
                  <h2 className="text-[15px] font-medium leading-6">{tier.name}</h2>
                  {tier.badge && <span className={cn("shrink-0 rounded-[8px] px-2 py-1 text-xs font-medium", popular ? "bg-primary text-primary-foreground" : "bg-well text-muted-foreground")}>{tier.badge}</span>}
                </div>
                <p className="mt-6 flex items-baseline gap-2 whitespace-nowrap">
                  <span className="text-[44px] font-semibold leading-none tracking-[-0.03em] tabular-nums">${tier.price}</span>
                  <span className="font-mono text-[13px] text-muted-foreground">/ {tier.days} days</span>
                </p>
                <p className="mt-4 text-sm leading-6 text-muted-foreground">{tier.summary}</p>
                <ul className="mb-8 mt-5 space-y-3 border-t pt-5 text-sm leading-5">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex gap-2.5"><Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-faint" />{feature}</li>
                  ))}
                </ul>
                <p className="mb-3 mt-auto flex min-h-5 items-center justify-between gap-2 text-[13px] text-muted-foreground" data-testid={`text-remaining-${tier.id}`}>
                  {isLoading ? <span className="h-4 w-20 animate-pulse rounded bg-well" /> : left === undefined ? <span>Availability unavailable</span> : <><span>{gone ? "Sold out" : <><span className="font-mono text-foreground">{left}</span> left</>}</span><span>{tier.slots}</span></>}
                </p>
                <button
                  type="button"
                  disabled={gone || !hasAvailability}
                  onClick={() => {
                    pickTier(tier.id);
                    setConfirmation(null);
                    scrollToId("book");
                  }}
                  className={btn({ variant: popular ? "primary" : "outline" })}
                  data-testid={`button-choose-${tier.id}`}
                >
                  {gone ? "Sold out" : "Book this spot"}
                </button>
              </article>
            );
          })}
        </div>
      </section>

      <section id="book" className={`${container} grid scroll-mt-20 gap-12 pb-28 pt-24 lg:grid-cols-[1.25fr_1fr] lg:gap-20`}>
        {confirmation ? (
          <div className="flex min-h-[420px] flex-col justify-center" role="status" data-testid="status-booking-confirmed">
            <StateGlyph phase="done" className="-ml-5 size-28" />
            <h2 className="mt-3 text-3xl font-semibold">Booking received</h2>
            <p className="mt-3 max-w-[52ch] leading-7 text-muted-foreground">{confirmation}</p>
            <button type="button" className={cn(btn(), "mt-8 w-fit")} data-testid="button-book-another" onClick={() => { form.reset(); setConfirmation(null); checkout.reset(); }}>Book another spot</button>
          </div>
        ) : (
          <Form {...form}>
            <form onSubmit={submit} noValidate className="min-w-0">
              <h2 className="text-3xl font-semibold">Book your spot</h2>
              <p className="mt-3 max-w-[54ch] leading-7 text-muted-foreground">Fill this in, pay, and your placement goes live once it has been approved.</p>

              <fieldset className="mt-9">
                <legend className="mb-3 text-sm font-medium">Tier</legend>
                <div className="grid gap-2 sm:grid-cols-2">
                  {tiers.map((tier) => (
                    <label key={tier.id} className="flex min-h-14 cursor-pointer items-center gap-3 rounded-[12px] border border-input bg-card px-4 py-3 transition-colors hover:bg-well has-[:checked]:border-primary has-[:disabled]:pointer-events-none has-[:disabled]:opacity-45 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring">
                      <input type="radio" name="tier" value={tier.id} checked={values.tier === tier.id} disabled={soldOut(tier.id) || !hasAvailability} onChange={() => pickTier(tier.id)} className="size-4 shrink-0 accent-primary" data-testid={`radio-tier-${tier.id}`} />
                      <span className="flex-1 text-sm font-medium leading-5">{tier.name}</span>
                      <span className="font-mono text-[13px] text-muted-foreground">{soldOut(tier.id) ? "Sold out" : `$${tier.price}`}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              {values.tier === "category" && (
                <FormField
                  control={form.control}
                  name="categorySlug"
                  render={({ field }) => (
                    <FormItem className="mt-6 space-y-2 animate-in fade-in duration-200">
                      <FormLabel className="text-sm font-medium">Category</FormLabel>
                      <FormControl>
                        <select {...field} className={inputClass} data-testid="select-category">
                          <option value="" disabled>Choose a category</option>
                          {categories.map((category) => (
                            <option key={category.slug} value={category.slug} disabled={taken.includes(category.slug)}>{category.name}{taken.includes(category.slug) ? " (taken)" : ""}</option>
                          ))}
                        </select>
                      </FormControl>
                      <FormMessage className="text-[13px]" />
                    </FormItem>
                  )}
                />
              )}

              <div className="mt-6 grid gap-x-4 gap-y-6 sm:grid-cols-2">
                {textField("companyName", "Company name", { autoComplete: "organization", maxLength: 60 })}
                {textField("websiteUrl", "Website URL", { type: "url", placeholder: "https://", autoComplete: "url" })}
                {textField("tagline", "Short tagline", { placeholder: "What you do, in one line", wide: true })}
                {textField("logoLightUrl", "Light logo URL", { type: "url", placeholder: "https://  SVG or PNG" })}
                {textField("logoDarkUrl", "Dark logo URL", { type: "url", placeholder: "https://  SVG or PNG", optional: true })}
                {textField("contactEmail", "Contact email", { type: "email", autoComplete: "email", wide: true })}
              </div>

              {blocked && hasAvailability && (
                <p className="mt-6 text-sm text-destructive" role="alert" data-testid="text-sold-out">
                  {categoryTaken ? "That category already has a sponsor. Pick another one to continue." : `${selected.name} is sold out right now. Pick another tier to continue.`}
                </p>
              )}
              {checkout.isError && (
                <p className="mt-6 rounded-[12px] border border-destructive/40 px-4 py-3 text-sm text-destructive" role="alert" data-testid="text-checkout-error">
                  {errorMessage(checkout.error, "The booking did not go through. Your details are still here, so please try again.")}
                </p>
              )}

              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
                <button type="submit" disabled={checkout.isPending || leaving || blocked} className={btn({ variant: "primary" })} data-testid="button-submit-booking">
                  {checkout.isPending || leaving ? <><LoaderCircle aria-hidden="true" className="size-4 animate-spin" />{leaving ? "Opening checkout" : "Saving booking"}</> : <>Continue to payment <ArrowRight aria-hidden="true" className="size-4" /></>}
                </button>
                <span className="font-mono text-[13px] text-muted-foreground" data-testid="text-total">${selected.price} for {selected.days} days</span>
              </div>
            </form>
          </Form>
        )}

        <aside className="min-w-0 lg:sticky lg:top-24 lg:self-start" aria-label="Live preview">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-medium tracking-normal">Your card in the grid</h2>
            <ThemeSegment value={previewTheme} onChange={setPreviewOverride} testId="button-preview-theme" />
          </div>
          <div className={cn(previewTheme, "rounded-[20px] border bg-background p-5 text-foreground sm:p-8")}>
            <div className="mx-auto max-w-[380px]">
              <SponsorCardPreview
                sponsor={{
                  companyName: values.companyName.trim() || "Your company",
                  tagline: values.tagline.trim() || "Your tagline sits here, up to 90 characters.",
                  logoLightUrl: values.logoLightUrl,
                  logoDarkUrl: values.logoDarkUrl,
                }}
              />
            </div>
          </div>
          <div className="mt-8 flex items-center gap-6">
            <PlacementMap tier={values.tier} className="max-w-[168px] shrink-0 p-3" />
            <div>
              <p className="text-sm font-medium">Where you appear</p>
              <p className="mt-1.5 text-sm leading-6 text-muted-foreground" data-testid="text-placement">
                {values.tier === "category"
                  ? "A chip in the filter bar when your category is open, and a callout on its pattern pages. This tier has no grid card."
                  : values.tier === "headline"
                    ? "First in the hero strip, and pinned at position 6 in the grid."
                    : "In the hero strip and as a native card in the grid."}
              </p>
            </div>
          </div>
        </aside>
      </section>
    </>
  );
}
