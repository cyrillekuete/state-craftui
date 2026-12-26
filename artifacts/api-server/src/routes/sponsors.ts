import { timingSafeEqual } from "node:crypto";
import { Router, type IRouter, type Request, type Response } from "express";
import { CreateSponsorCheckoutBody, ModerateSponsorshipBody } from "@workspace/api-zod";
import { demoSponsors } from "../lib/demoSponsors";
import { notifyOwner } from "../lib/notifyOwner";
import {
  STRIPE_SESSION_MINUTES,
  TIERS,
  holdsSlot,
  isExpired,
  isSoldOut,
  isUnavailable,
  remaining,
  type Tier,
} from "../lib/sponsorRules";
import { store, type NewSponsorship, type SponsorshipRow } from "../lib/sponsorStore";
import { stripeKey, stripeRequest, verifyStripeSignature } from "../lib/stripe";

const router: IRouter = Router();

const serialize = (r: SponsorshipRow) => ({
  id: r.id,
  companyName: r.companyName,
  websiteUrl: r.websiteUrl,
  tagline: r.tagline,
  logoLightUrl: r.logoLightUrl,
  logoDarkUrl: r.logoDarkUrl,
  tier: r.tier,
  categorySlug: r.categorySlug,
  contactEmail: r.contactEmail,
  status: isExpired(r) ? "expired" : r.status,
  startsAt: r.startsAt?.toISOString() ?? null,
  endsAt: r.endsAt?.toISOString() ?? null,
  createdAt: r.createdAt.toISOString(),
});

const isWebUrl = (value: string) => {
  try {
    return ["http:", "https:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
};

router.get("/sponsors", async (_req, res) => {
  const rows = await store.list();
  const live = rows
    .filter((r) => r.status === "approved" && !isExpired(r))
    .sort((a, b) => (a.startsAt?.getTime() ?? 0) - (b.startsAt?.getTime() ?? 0))
    .map((r) => {
      const { contactEmail: _e, status: _s, startsAt: _a, endsAt: _b, createdAt: _c, ...pub } = serialize(r);
      return { ...pub, placeholder: false };
    });
  const showDemo = live.length === 0 && process.env.SHOW_DEMO_SPONSORS !== "false";
  res.json({
    sponsors: showDemo ? demoSponsors : live,
    availability: (Object.keys(TIERS) as Tier[]).map((tier) => ({
      tier,
      total: TIERS[tier].slots,
      remaining: remaining(rows, tier, isUnavailable),
    })),
    takenCategories: rows.filter((r) => isUnavailable(r) && r.tier === "category").map((r) => r.categorySlug),
    paymentsEnabled: !!stripeKey(),
  });
});

// Checkouts on one server instance take turns between checking for a spot and holding it.
let queue: Promise<unknown> = Promise.resolve();
function oneAtATime<T>(task: () => Promise<T>): Promise<T> {
  const result = queue.then(task);
  queue = result.catch(() => undefined);
  return result;
}

/** Saves a pending booking if its spot is free. Returns why not otherwise. */
function reserve(booking: NewSponsorship & { tier: Tier }) {
  const { tier, categorySlug } = booking;
  const unavailable = (rows: SponsorshipRow[]) => ({
    error: isSoldOut(rows, tier, categorySlug)
      ? "That spot is currently sold out."
      : "Another buyer is checking out that spot. Nothing was charged. Please try again in about 30 minutes.",
  });
  return oneAtATime(async () => {
    const before = await store.list();
    if (isSoldOut(before, tier, categorySlug, isUnavailable)) return unavailable(before);
    const row = await store.insert(booking);
    // Another server instance may have taken the spot meanwhile. Both sides save before
    // looking again, so at least one of them sees the other and backs off.
    const others = (await store.list()).filter((r) => r.id !== row.id);
    if (!isSoldOut(others, tier, categorySlug, isUnavailable)) return { row };
    await store.update(row.id, { status: "expired" });
    return unavailable(others);
  });
}

router.post("/sponsor/checkout", async (req, res) => {
  const parsed = CreateSponsorCheckoutBody.safeParse(req.body);
  if (!parsed.success) {
    const field = parsed.error.issues[0]?.path.join(".");
    res.status(400).json({ error: field ? `Please check the ${field} field.` : "Please check the form." });
    return;
  }
  const data = parsed.data;
  const logoDarkUrl = data.logoDarkUrl?.trim() || null;
  if (![data.websiteUrl, data.logoLightUrl, logoDarkUrl ?? data.logoLightUrl].every(isWebUrl)) {
    res.status(400).json({ error: "Website and logo links must start with http:// or https://." });
    return;
  }
  if (data.tier === "category" && !data.categorySlug) {
    res.status(400).json({ error: "Choose a category to sponsor." });
    return;
  }
  const categorySlug = data.tier === "category" ? data.categorySlug! : null;
  const reserved = await reserve({ ...data, logoDarkUrl, categorySlug, status: "pending" });
  if (!("row" in reserved)) {
    res.status(409).json({ error: reserved.error });
    return;
  }
  const { row } = reserved;

  if (!stripeKey()) {
    // No payment step, so the booking is ready for approval now.
    await notifyOwner(row);
    res.status(201).json({
      mode: "dev",
      sponsorshipId: row.id,
      checkoutUrl: null,
      message: "Test mode: your booking was saved as pending. No payment was taken.",
    });
    return;
  }

  const origin = (process.env.PUBLIC_SITE_URL || req.get("origin") || "https://statecraft.dev").replace(/\/$/, "");
  const tier = TIERS[data.tier];
  let session;
  try {
    session = await stripeRequest("checkout/sessions", {
      mode: "payment",
      customer_email: data.contactEmail,
      success_url: `${origin}/sponsor/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/sponsor?tier=${data.tier}&cancelled=${row.id}`,
      expires_at: String(Math.floor(Date.now() / 1000) + STRIPE_SESSION_MINUTES * 60),
      // Delayed methods such as bank debits could clear after the hold has lapsed.
      "payment_method_types[0]": "card",
      "line_items[0][quantity]": "1",
      "line_items[0][price_data][currency]": "usd",
      "line_items[0][price_data][unit_amount]": String(tier.cents),
      "line_items[0][price_data][product_data][name]": `Statecraft ${tier.name} (${tier.days} days)`,
      "metadata[sponsorship_id]": row.id,
    });
    await store.update(row.id, { stripeSessionId: session.id });
  } catch (error) {
    // The buyer never reached checkout, so free the spot straight away.
    await store.update(row.id, { status: "expired" });
    throw error;
  }
  res.status(201).json({ mode: "stripe", sponsorshipId: row.id, checkoutUrl: session.url, message: "Redirecting to checkout." });
});

// Stripe sends a buyer who backs out here, so their own hold does not lock them out.
router.post("/sponsor/checkout/:sponsorshipId/cancel", async (req, res) => {
  const row = (await store.list()).find((r) => r.id === req.params.sponsorshipId);
  if (row?.status !== "pending" || !row.stripeSessionId || !stripeKey()) {
    res.json({ status: row ? serialize(row).status : "unknown" });
    return;
  }
  // Close the Stripe session first: a spot is only freed once it can no longer be paid for.
  const path = `checkout/sessions/${encodeURIComponent(row.stripeSessionId)}`;
  const session = await stripeRequest(`${path}/expire`, {}).catch(() => stripeRequest(path));
  if (session.status !== "expired") {
    res.json({ status: row.status });
    return;
  }
  res.json({ status: (await store.update(row.id, { status: "expired" })).status });
});

async function markPaid(sessionId: string) {
  const row = (await store.list()).find((r) => r.stripeSessionId === sessionId);
  if (!row) return undefined;
  if (row.status !== "pending") return row;
  // The webhook and the success page can both get here; only one of them notifies.
  const paid = await store.claimPaid(row.id);
  if (!paid) return (await store.list()).find((r) => r.id === row.id);
  await notifyOwner(paid);
  return paid;
}

router.get("/sponsor/session/:sessionId", async (req, res) => {
  const { sessionId } = req.params;
  let row = (await store.list()).find((r) => r.stripeSessionId === sessionId);
  if (row?.status === "pending" && stripeKey()) {
    const session = await stripeRequest(`checkout/sessions/${encodeURIComponent(sessionId)}`);
    if (session.payment_status === "paid") row = await markPaid(sessionId);
  }
  res.json({ status: row ? serialize(row).status : "unknown" });
});

export async function stripeWebhook(req: Request, res: Response) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const signature = req.get("stripe-signature");
  if (!secret || !signature || !verifyStripeSignature(req.body as Buffer, signature, secret)) {
    res.status(400).json({ error: "Invalid signature" });
    return;
  }
  const event = JSON.parse((req.body as Buffer).toString("utf8")) as {
    type: string;
    data: { object: { id: string; payment_status?: string } };
  };
  if (event.type.startsWith("checkout.session.") && event.data.object.payment_status === "paid") {
    await markPaid(event.data.object.id);
  }
  res.json({ received: true });
}

function isAdmin(req: Request, res: Response) {
  const secret = process.env.ADMIN_SECRET;
  if (!secret) {
    res.status(401).json({ error: "Admin access is off until ADMIN_SECRET is set." });
    return false;
  }
  const given = Buffer.from(req.get("x-admin-secret") ?? "");
  const expected = Buffer.from(secret);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) {
    res.status(401).json({ error: "Incorrect admin secret." });
    return false;
  }
  return true;
}

router.get("/admin/sponsorships", async (req, res) => {
  if (!isAdmin(req, res)) return;
  res.json((await store.list()).map(serialize));
});

router.patch("/admin/sponsorships/:id", async (req, res) => {
  if (!isAdmin(req, res)) return;
  const parsed = ModerateSponsorshipBody.safeParse(req.body);
  const rows = await store.list();
  const row = rows.find((r) => r.id === req.params.id);
  if (!parsed.success || !row) {
    res.status(400).json({ error: "Unknown booking or action." });
    return;
  }
  if (parsed.data.action === "pause") {
    // Paused bookings stay paid and keep their original end date.
    if (row.status !== "approved") {
      res.status(400).json({ error: "Only live sponsorships can be paused." });
      return;
    }
    res.json(serialize(await store.update(row.id, { status: "paid" })));
    return;
  }
  if (row.status === "expired") {
    res.status(400).json({ error: "This checkout was closed without payment." });
    return;
  }
  if (isExpired(row)) {
    res.status(400).json({ error: "This sponsorship has ended." });
    return;
  }
  // Without Stripe there is no payment step, so pending bookings can be approved.
  if (row.status === "pending" && stripeKey()) {
    res.status(400).json({ error: "This booking has not been paid yet." });
    return;
  }
  if (isSoldOut(rows.filter((r) => r.id !== row.id), row.tier, row.categorySlug)) {
    res.status(400).json({ error: "No free slot for this tier." });
    return;
  }
  const startsAt = row.startsAt ?? new Date();
  const endsAt = row.endsAt ?? new Date(startsAt.getTime() + TIERS[row.tier].days * 86_400_000);
  res.json(serialize(await store.update(row.id, { status: "approved", startsAt, endsAt })));
});

export default router;
