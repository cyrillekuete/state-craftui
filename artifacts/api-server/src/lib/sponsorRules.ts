import type { SponsorshipRow } from "./sponsorStore";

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

// Featured and quarterly bookings share the same three grid slots.
const pool = (tier: Tier) => (tier === "quarterly" ? "featured" : tier);

export function remaining(rows: SponsorshipRow[], tier: Tier) {
  const used = rows.filter((r) => holdsSlot(r) && pool(r.tier) === pool(tier)).length;
  return Math.max(0, TIERS[tier].slots - used);
}

export function isSoldOut(rows: SponsorshipRow[], tier: Tier, categorySlug?: string | null) {
  if (remaining(rows, tier) === 0) return true;
  return tier === "category" && rows.some((r) => holdsSlot(r) && r.tier === "category" && r.categorySlug === categorySlug);
}
