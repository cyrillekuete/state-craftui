import type { SponsorshipRow } from "./sponsorStore";
import { stripeKey } from "./stripe";

export type Tier = SponsorshipRow["tier"];

export const TIERS = {
  category: { name: "Category Sponsor", cents: 9900, days: 30, slots: 5 },
  featured: { name: "Featured Grid Sponsor", cents: 19900, days: 30, slots: 3 },
  headline: { name: "Headline Partner", cents: 39900, days: 30, slots: 1 },
  quarterly: { name: "Quarterly Featured Bundle", cents: 49900, days: 90, slots: 3 },
} as const;

export const isExpired = (row: SponsorshipRow) => !!row.endsAt && row.endsAt.getTime() < Date.now();

/** A row holds a slot once it has been paid for, until its run ends. */
export const holdsSlot = (row: SponsorshipRow) =>
  (row.status === "paid" || row.status === "approved") && !isExpired(row);

export const STRIPE_SESSION_MINUTES = 31; // Stripe's minimum is 30.
// Longer than the Stripe session, so nobody can still pay once the hold has lapsed.
const HOLD_MINUTES = 35;

/** An unpaid Stripe checkout that is still recent. Without Stripe there is no checkout to wait for. */
const isCheckingOut = (row: SponsorshipRow) =>
  row.status === "pending" && !!stripeKey() && Date.now() - row.createdAt.getTime() < HOLD_MINUTES * 60_000;

/** What a new buyer cannot have: paid slots, plus ones someone else is paying for right now. */
export const isUnavailable = (row: SponsorshipRow) => holdsSlot(row) || isCheckingOut(row);

// Featured and quarterly bookings share the same three grid slots.
const pool = (tier: Tier) => (tier === "quarterly" ? "featured" : tier);

// `counts` decides which rows occupy a slot: admin approval ignores unpaid checkouts, buyers do not.
export function remaining(rows: SponsorshipRow[], tier: Tier, counts = holdsSlot) {
  const used = rows.filter((r) => counts(r) && pool(r.tier) === pool(tier)).length;
  return Math.max(0, TIERS[tier].slots - used);
}

export function isSoldOut(rows: SponsorshipRow[], tier: Tier, categorySlug?: string | null, counts = holdsSlot) {
  if (remaining(rows, tier, counts) === 0) return true;
  return tier === "category" && rows.some((r) => counts(r) && r.tier === "category" && r.categorySlug === categorySlug);
}
