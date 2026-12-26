import { Link, useSearch } from "wouter";
import { getGetCheckoutSessionQueryKey, useGetCheckoutSession } from "@workspace/api-client-react";
import { StateGlyph, type Phase } from "@/components/site/mark";
import { usePageMeta } from "@/hooks/use-page-meta";
import { btn, errorMessage } from "@/lib/site";

const settled = ["paid", "complete", "approved", "no_payment_required"];

export default function SponsorSuccess() {
  usePageMeta({ title: "Your sponsorship | Statecraft", description: "Payment status for your Statecraft sponsorship.", path: "/sponsor/success", noindex: true });
  const sessionId = new URLSearchParams(useSearch()).get("session_id") ?? "";
  const { data, error, isLoading, isFetching, refetch } = useGetCheckoutSession(sessionId, {
    query: {
      enabled: sessionId !== "",
      queryKey: getGetCheckoutSessionQueryKey(sessionId),
      retry: 1,
      // Card payments can take a moment to confirm. Check for about a minute.
      refetchInterval: (query) =>
        query.state.data && !settled.includes(query.state.data.status) && query.state.dataUpdateCount < 20 ? 3000 : false,
    },
  });

  let phase: Phase = "running";
  let title = "Checking your payment";
  let body = "This usually takes a few seconds.";
  if (!sessionId) {
    phase = "queued";
    title = "No booking to show";
    body = "This page needs the link from your checkout. If you have paid, open it again from there.";
  } else if (error) {
    phase = "queued";
    title = "We could not check your payment";
    body = errorMessage(error, "The payment service did not answer. Your booking is not affected.");
  } else if (data && settled.includes(data.status)) {
    phase = "done";
    title = "Payment received. Thank you.";
    body = "Your booking is in. Paid bookings go live after approval, so your placement will appear once it has been reviewed.";
  } else if (data) {
    title = "Payment not confirmed yet";
    body = "The payment has not cleared so far. Once it has, your booking goes to review and goes live after approval.";
  }

  return (
    <div className="mx-auto flex min-h-[74dvh] max-w-[1160px] flex-col justify-center px-4 py-16 sm:px-6 lg:px-8">
      <div role="status" aria-live="polite">
        <StateGlyph phase={phase} className="-ml-7 size-40" />
        <h1 className="mt-3 max-w-[18ch] text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[1.02]" data-testid="text-payment-title">{title}</h1>
        <p className="mt-5 max-w-[54ch] leading-7 text-muted-foreground">{body}</p>
        {data && (
          <p className="mt-5 text-sm text-muted-foreground">Status: <span className="font-mono text-foreground" data-testid="status-payment">{data.status.replaceAll("_", " ")}</span></p>
        )}
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        {sessionId && phase !== "done" && !isLoading && (
          <button type="button" onClick={() => void refetch()} disabled={isFetching} className={btn({ variant: "primary" })} data-testid="button-check-again">Check again</button>
        )}
        {!sessionId && <Link href="/sponsor" className={btn({ variant: "primary" })} data-testid="link-success-sponsor">See sponsor spots</Link>}
        <Link href="/" className={btn()} data-testid="link-success-home">Back to the gallery</Link>
      </div>
    </div>
  );
}
