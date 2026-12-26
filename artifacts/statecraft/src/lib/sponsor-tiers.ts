import type { Tier } from "@workspace/api-client-react";

export interface TierInfo {
  id: Tier;
  name: string;
  price: number;
  days: number;
  summary: string;
  features: string[];
  slots: string;
  badge?: string;
}

export const tiers: TierInfo[] = [
  {
    id: "category",
    name: "Category Sponsor",
    price: 99,
    days: 30,
    summary: "Own one of the five categories.",
    features: [
      "Exclusive chip in the sticky filter bar",
      "\"Wire it live with you\" callout on that category's 4 pattern pages",
    ],
    slots: "1 per category",
  },
  {
    id: "featured",
    name: "Featured Grid Sponsor",
    price: 199,
    days: 30,
    summary: "A native card among the live demos.",
    features: ["Native in-grid sponsor card", "Logo in the hero \"Sponsored by\" strip", "Quiet label, same surface as every pattern"],
    slots: "3 at a time",
    badge: "Most popular",
  },
  {
    id: "headline",
    name: "Headline Partner",
    price: 399,
    days: 30,
    summary: "First everywhere, and only one of you.",
    features: ["Permanent first logo in the hero strip", "Pinned native card at grid position 6", "Shoutout in the monthly X pattern-drop thread"],
    slots: "1 exclusive",
  },
  {
    id: "quarterly",
    name: "Quarterly Featured Bundle",
    price: 499,
    days: 90,
    summary: "Three months of Featured, locked in.",
    features: ["Everything in Featured for 90 days", "One payment upfront", "Shares the 3 Featured slots"],
    slots: "3 at a time",
    badge: "Save $98",
  },
];

export const tierById = (id: string) => tiers.find((tier) => tier.id === id);
export const isTier = (value: string | null): value is Tier => tiers.some((tier) => tier.id === value);
