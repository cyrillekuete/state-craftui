import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const sponsorshipsTable = pgTable("sponsorships", {
  id: uuid("id").primaryKey().defaultRandom(),
  companyName: text("company_name").notNull(),
  websiteUrl: text("website_url").notNull(),
  tagline: text("tagline").notNull(),
  logoLightUrl: text("logo_light_url").notNull(),
  logoDarkUrl: text("logo_dark_url"),
  tier: text("tier").$type<"category" | "featured" | "headline" | "quarterly">().notNull(),
  categorySlug: text("category_slug"),
  contactEmail: text("contact_email").notNull(),
  status: text("status").$type<"pending" | "paid" | "approved" | "expired">().notNull().default("pending"),
  stripeSessionId: text("stripe_session_id"),
  startsAt: timestamp("starts_at", { withTimezone: true }),
  endsAt: timestamp("ends_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type SponsorshipRow = typeof sponsorshipsTable.$inferSelect;
