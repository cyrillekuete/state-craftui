import { useState, type FormEvent } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { Check, Lock, Pause, RefreshCw } from "lucide-react";
import {
  getGetSponsorsQueryKey,
  getListSponsorshipsQueryKey,
  useListSponsorships,
  useModerateSponsorship,
  type ModerationActionAction,
  type Sponsorship,
  type SponsorshipStatus,
} from "@workspace/api-client-react";
import { Segmented } from "@/components/site/controls";
import { SponsorLogo } from "@/components/site/sponsor";
import { usePageMeta } from "@/hooks/use-page-meta";
import { btn, errorMessage, safeUrl } from "@/lib/site";
import { tierById } from "@/lib/sponsor-tiers";
import { cn } from "@/lib/utils";
import { categories } from "@/registry/meta";

const KEY = "statecraft-admin-secret";
const container = "mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8";
const dots: Record<SponsorshipStatus, string> = { pending: "bg-faint", paid: "bg-[#F59E0B]", approved: "bg-[#10B981]", expired: "bg-[#F43F5E]" };

function readSecret() {
  try {
    return sessionStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}
function saveSecret(value: string) {
  try {
    if (value) sessionStorage.setItem(KEY, value);
    else sessionStorage.removeItem(KEY);
  } catch {
    // Storage is blocked: the secret stays in memory for this visit.
  }
}

const day = (value?: string | null) => (value ? format(new Date(value), "d MMM yyyy") : null);

function Booking({ item, busy, onModerate }: { item: Sponsorship; busy: boolean; onModerate: (action: ModerationActionAction) => void }) {
  const site = safeUrl(item.websiteUrl);
  const category = categories.find((entry) => entry.slug === item.categorySlug);
  const live = item.status === "approved";
  return (
    <li className="grid gap-5 border-b px-5 py-6 last:border-b-0 md:grid-cols-[140px_1fr_190px_120px] md:items-center" data-testid={`row-sponsorship-${item.id}`}>
      <div className="flex h-16 items-center justify-center rounded-[10px] bg-well px-4 text-sm"><SponsorLogo sponsor={item} className="max-h-8 max-w-full" /></div>
      <div className="min-w-0">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
          {site ? <a href={site} target="_blank" rel="noopener noreferrer" className="font-medium underline decoration-input underline-offset-4 hover:decoration-foreground" data-testid={`link-website-${item.id}`}>{item.companyName}</a> : <span className="font-medium">{item.companyName}</span>}
          <span className="flex items-center gap-1.5 text-[13px] capitalize text-muted-foreground" data-testid={`status-sponsorship-${item.id}`}><span className={cn("size-2 rounded-full", dots[item.status])} aria-hidden="true" />{item.status}</span>
        </p>
        <p className="mt-1 break-words text-sm leading-6 text-muted-foreground">{item.tagline}</p>
        <a href={`mailto:${item.contactEmail}`} className="mt-1 block truncate text-[13px] text-muted-foreground hover:text-foreground" data-testid={`link-email-${item.id}`}>{item.contactEmail}</a>
      </div>
      <div className="text-[13px] leading-5 text-muted-foreground">
        <p className="font-medium text-foreground">{tierById(item.tier)?.name}</p>
        {category && <p>{category.name}</p>}
        <p className="mt-1 font-mono text-xs">{item.startsAt ? `${day(item.startsAt)} to ${day(item.endsAt) ?? "open"}` : `Booked ${day(item.createdAt)}`}</p>
      </div>
      <button
        type="button"
        disabled={busy}
        onClick={() => onModerate(live ? "pause" : "approve")}
        className={btn({ variant: live ? "outline" : "primary", size: "sm" })}
        data-testid={`button-${live ? "pause" : "approve"}-${item.id}`}
      >
        {live ? <Pause aria-hidden="true" className="size-3.5" /> : <Check aria-hidden="true" className="size-3.5" />}
        {live ? "Pause" : "Approve"}
      </button>
    </li>
  );
}

function Bookings({ secret, onLock }: { secret: string; onLock: () => void }) {
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState<SponsorshipStatus | "all">("all");
  const request = { headers: { "x-admin-secret": secret } };
  const { data, error, isLoading, isFetching, refetch } = useListSponsorships({ request, query: { queryKey: getListSponsorshipsQueryKey(), retry: false } });
  const moderate = useModerateSponsorship({ request });
  const shown = data?.filter((item) => filter === "all" || item.status === filter) ?? [];

  return (
    <div className={`${container} pb-24 pt-14`}>
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-semibold">Sponsorships</h1>
          <p className="mt-2 text-muted-foreground">Approve a booking to put it live. Pause to take it down.</p>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => void refetch()} disabled={isFetching} className={btn({ size: "sm" })} data-testid="button-refresh"><RefreshCw aria-hidden="true" className={cn("size-3.5", isFetching && "animate-spin")} />Refresh</button>
          <button type="button" onClick={onLock} className={btn({ size: "sm" })} data-testid="button-lock"><Lock aria-hidden="true" className="size-3.5" />Lock</button>
        </div>
      </header>

      {error ? (
        <div className="surface mt-8 px-6 py-14 text-center" role="alert">
          <p className="font-medium" data-testid="text-admin-error">{errorMessage(error, "The bookings could not be loaded.")}</p>
          <div className="mt-6 flex justify-center gap-2">
            <button type="button" onClick={() => void refetch()} className={btn({ variant: "primary", size: "sm" })} data-testid="button-retry">Try again</button>
            <button type="button" onClick={onLock} className={btn({ size: "sm" })} data-testid="button-change-secret">Enter a different secret</button>
          </div>
        </div>
      ) : (
        <>
          <div className="mb-4 mt-8">
            <Segmented
              label="Filter by status"
              value={filter}
              onChange={(next) => setFilter(next as typeof filter)}
              testId="button-status"
              options={(["all", "pending", "paid", "approved", "expired"] as const).map((value) => ({
                value,
                label: <span className="capitalize">{value}{data && <span className="ml-1.5 font-mono text-xs text-faint">{value === "all" ? data.length : data.filter((item) => item.status === value).length}</span>}</span>,
              }))}
            />
          </div>
          {moderate.isError && <p className="mb-4 text-sm text-destructive" role="alert" data-testid="text-moderate-error">{errorMessage(moderate.error, "That change was not saved. Please try again.")}</p>}
          <div className="surface overflow-hidden">
            {isLoading ? (
              <div aria-busy="true" aria-label="Loading bookings">{[0, 1, 2].map((row) => <div key={row} className="flex gap-5 border-b px-5 py-6 last:border-b-0"><div className="h-16 w-[140px] animate-pulse rounded-[10px] bg-well" /><div className="flex-1 space-y-3 pt-2"><div className="h-4 w-1/4 animate-pulse rounded bg-well" /><div className="h-3 w-1/2 animate-pulse rounded bg-well" /></div></div>)}</div>
            ) : shown.length === 0 ? (
              <div className="px-6 py-20 text-center" data-testid="status-empty">
                <p className="font-medium">{filter === "all" ? "No bookings yet" : `Nothing is ${filter} right now`}</p>
                <p className="mt-1.5 text-sm text-muted-foreground">New bookings from the sponsor page show up here.</p>
              </div>
            ) : (
              <ul>
                {shown.map((item) => (
                  <Booking
                    key={item.id}
                    item={item}
                    busy={moderate.isPending && moderate.variables?.id === item.id}
                    onModerate={(action) =>
                      moderate.mutate(
                        { id: item.id, data: { action } },
                        {
                          onSuccess: () => {
                            void queryClient.invalidateQueries({ queryKey: getListSponsorshipsQueryKey() });
                            void queryClient.invalidateQueries({ queryKey: getGetSponsorsQueryKey() });
                          },
                        },
                      )
                    }
                  />
                ))}
              </ul>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default function AdminSponsorships() {
  usePageMeta({ title: "Sponsorships | Statecraft", description: "Statecraft sponsorship moderation.", path: "/admin/sponsorships", noindex: true });
  const queryClient = useQueryClient();
  const [secret, setSecret] = useState(readSecret);
  const [draft, setDraft] = useState("");

  const change = (value: string) => {
    queryClient.removeQueries({ queryKey: getListSponsorshipsQueryKey() });
    saveSecret(value);
    setSecret(value);
    setDraft("");
  };

  if (secret) return <Bookings secret={secret} onLock={() => change("")} />;

  const unlock = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim()) change(draft.trim());
  };

  return (
    <div className={`${container} flex min-h-[74dvh] items-center justify-center py-16`}>
      <form onSubmit={unlock} className="surface w-full max-w-[420px] p-6 sm:p-8">
        <Lock aria-hidden="true" className="size-5 text-faint" />
        <h1 className="mt-5 text-2xl font-semibold">Sponsorship admin</h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">Enter the admin secret. It is kept until you close this tab.</p>
        <label htmlFor="admin-secret" className="mt-6 block text-sm font-medium">Admin secret</label>
        <input id="admin-secret" type="password" autoComplete="current-password" value={draft} onChange={(event) => setDraft(event.target.value)} className="mt-2 h-11 w-full rounded-[10px] border border-input bg-card px-3.5 text-base sm:text-sm" data-testid="input-admin-secret" />
        <button type="submit" disabled={!draft.trim()} className={cn(btn({ variant: "primary" }), "mt-4 w-full")} data-testid="button-unlock">Open bookings</button>
      </form>
    </div>
  );
}
