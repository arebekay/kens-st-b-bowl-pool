-- Reference schema setup for Ken's St. B Bowl Pool.
-- The production project is already configured. Do not run this file against it
-- unless intentionally rebuilding the database.
--
-- The administrator PIN hash is seeded separately. Never store the plaintext
-- PIN in this repository. The Edge Function in
-- supabase/functions/save-stb-pool-state/index.ts checks the PIN and performs
-- the privileged write using Supabase's server-side secret key.

create extension if not exists pgcrypto with schema extensions;

create table if not exists public.stb_pool_state (
  id integer primary key check (id = 1),
  results jsonb not null default '{}'::jsonb,
  actual_tiebreaker integer,
  championship_winner_code text,
  updated_at timestamptz not null default now()
);

create table if not exists public.stb_pool_admin (
  id integer primary key check (id = 1),
  pin_hash text not null
);

insert into public.stb_pool_state (id)
values (1)
on conflict (id) do nothing;

alter table public.stb_pool_state enable row level security;
alter table public.stb_pool_admin enable row level security;

drop policy if exists "Public can view pool state" on public.stb_pool_state;
create policy "Public can view pool state"
on public.stb_pool_state for select
to anon, authenticated
using (id = 1);

revoke all on table public.stb_pool_state from anon, authenticated;
revoke all on table public.stb_pool_admin from anon, authenticated;
grant select on table public.stb_pool_state to anon, authenticated;

-- After securely generating a SHA-256 hash of your private PIN plus the salt
-- "ken-st-b-bowl-pool-admin-v1", insert only the hash:
-- insert into public.stb_pool_admin (id, pin_hash)
-- values (1, 'PASTE_HASH_HERE')
-- on conflict (id) do update set pin_hash = excluded.pin_hash;

alter database postgres set timezone to 'America/Chicago';
