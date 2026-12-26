import { db, sponsorshipsTable, type SponsorshipRow } from "@workspace/db";
import { and, desc, eq } from "drizzle-orm";

export type NewSponsorship = typeof sponsorshipsTable.$inferInsert;
export type { SponsorshipRow };

interface Store {
  list(): Promise<SponsorshipRow[]>;
  insert(row: NewSponsorship): Promise<SponsorshipRow>;
  update(id: string, patch: Partial<NewSponsorship>): Promise<SponsorshipRow>;
  /** Moves a pending row to paid. Returns it only to the one caller that made the change. */
  claimPaid(id: string): Promise<SponsorshipRow | undefined>;
}

const databaseStore: Store = {
  list: () => db.select().from(sponsorshipsTable).orderBy(desc(sponsorshipsTable.createdAt)),
  insert: async (row) => (await db.insert(sponsorshipsTable).values(row).returning())[0]!,
  update: async (id, patch) =>
    (await db.update(sponsorshipsTable).set(patch).where(eq(sponsorshipsTable.id, id)).returning())[0]!,
  claimPaid: async (id) =>
    (
      await db
        .update(sponsorshipsTable)
        .set({ status: "paid" })
        .where(and(eq(sponsorshipsTable.id, id), eq(sponsorshipsTable.status, "pending")))
        .returning()
    )[0],
};

const toSnake = (row: object) =>
  Object.fromEntries(Object.entries(row).map(([k, v]) => [k.replace(/[A-Z]/g, (c) => "_" + c.toLowerCase()), v]));

function fromSnake(row: Record<string, unknown>): SponsorshipRow {
  const out = Object.fromEntries(
    Object.entries(row).map(([k, v]) => [k.replace(/_([a-z])/g, (_, c: string) => c.toUpperCase()), v]),
  ) as unknown as SponsorshipRow;
  for (const key of ["startsAt", "endsAt", "createdAt"] as const) {
    if (out[key]) (out as Record<string, unknown>)[key] = new Date(out[key] as unknown as string);
  }
  return out;
}

function supabaseStore(url: string, key: string): Store {
  async function request(query: string, init: RequestInit = {}) {
    const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/sponsorships${query}`, {
      ...init,
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Prefer: "return=representation",
      },
    });
    if (!res.ok) throw new Error(`Supabase request failed: ${res.status}`);
    return ((await res.json()) as Record<string, unknown>[]).map(fromSnake);
  }
  return {
    list: () => request("?select=*&order=created_at.desc"),
    insert: async (row) => (await request("", { method: "POST", body: JSON.stringify(toSnake(row)) }))[0]!,
    update: async (id, patch) =>
      (await request(`?id=eq.${encodeURIComponent(id)}`, { method: "PATCH", body: JSON.stringify(toSnake(patch)) }))[0]!,
    claimPaid: async (id) =>
      (
        await request(`?id=eq.${encodeURIComponent(id)}&status=eq.pending`, {
          method: "PATCH",
          body: JSON.stringify({ status: "paid" }),
        })
      )[0],
  };
}

const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = process.env;

export const store: Store =
  SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY
    ? supabaseStore(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY)
    : databaseStore;
