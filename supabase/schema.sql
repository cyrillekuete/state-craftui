-- Run in the Supabase SQL editor, then set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.
create table if not exists public.sponsorships (
  id uuid primary key default gen_random_uuid(),
  company_name text not null,
  website_url text not null,
  tagline text not null check (char_length(tagline) <= 90),
  logo_light_url text not null,
  logo_dark_url text,
  tier text not null check (tier in ('category','featured','headline','quarterly')),
  category_slug text,
  contact_email text not null,
  status text not null default 'pending' check (status in ('pending','paid','approved','expired')),
  stripe_session_id text,
  starts_at timestamptz,
  ends_at timestamptz,
  created_at timestamptz not null default now()
);

-- Only the server (service role key) may read or write. No public policies.
alter table public.sponsorships enable row level security;
