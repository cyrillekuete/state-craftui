import { createHmac, timingSafeEqual } from "node:crypto";

export const stripeKey = () => process.env.STRIPE_SECRET_KEY;

export interface CheckoutSession {
  id: string;
  url: string | null;
  payment_status: string;
  status?: "open" | "complete" | "expired";
}

export async function stripeRequest(path: string, form?: Record<string, string>): Promise<CheckoutSession> {
  const res = await fetch(`https://api.stripe.com/v1/${path}`, {
    method: form ? "POST" : "GET",
    headers: { Authorization: `Bearer ${stripeKey()}` },
    body: form ? new URLSearchParams(form) : undefined,
    // A slow session creation must not outlive the checkout hold.
    signal: AbortSignal.timeout(20_000),
  });
  if (!res.ok) throw new Error(`Stripe request failed: ${res.status}`);
  return (await res.json()) as CheckoutSession;
}

export function verifyStripeSignature(body: Buffer, header: string, secret: string) {
  const parts = header.split(",").map((p) => p.split("=") as [string, string]);
  const timestamp = parts.find(([k]) => k === "t")?.[1];
  if (!timestamp || Math.abs(Date.now() / 1000 - Number(timestamp)) > 300) return false;
  const expected = Buffer.from(createHmac("sha256", secret).update(`${timestamp}.`).update(body).digest("hex"));
  return parts.some(([k, v]) => {
    const given = Buffer.from(v ?? "");
    return k === "v1" && given.length === expected.length && timingSafeEqual(given, expected);
  });
}
