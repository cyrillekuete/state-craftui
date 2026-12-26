import { logger } from "./logger";
import { TIERS } from "./sponsorRules";
import type { SponsorshipRow } from "./sponsorStore";

// Slack and Discord would otherwise read "<!channel>" and similar in buyer-supplied text as markup.
const escape = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/**
 * Tells the owner a booking is waiting for approval, through a Slack or Discord
 * compatible webhook. Never throws: the booking must succeed either way.
 */
export async function notifyOwner(row: SponsorshipRow) {
  const url = process.env.NOTIFY_WEBHOOK_URL;
  if (!url) {
    logger.warn({ sponsorshipId: row.id }, "Booking awaits approval; NOTIFY_WEBHOOK_URL is not set");
    return;
  }
  // Never built from request headers, so a buyer cannot choose where the link points.
  const domain = process.env.REPLIT_DOMAINS?.split(",")[0];
  const site = process.env.PUBLIC_SITE_URL || (domain ? `https://${domain}` : "https://statecraft.dev");
  const message = `New sponsor booking waiting for approval: ${escape(row.companyName.slice(0, 200))} (${TIERS[row.tier].name})
${site.replace(/\/$/, "")}/admin/sponsorships`;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // Slack reads "text", Discord reads "content".
      body: JSON.stringify({ text: message, content: message, allowed_mentions: { parse: [] } }),
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) logger.error({ sponsorshipId: row.id, status: res.status }, "Owner notification was rejected");
  } catch (error) {
    // Only the error name: the message can contain the secret webhook URL.
    logger.error({ sponsorshipId: row.id, reason: (error as Error).name }, "Owner notification failed");
  }
}
