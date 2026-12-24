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
  updated_at timestamptz not null default now(),
  live_scores jsonb not null default '{}'::jsonb,
  live_scores_updated_at timestamptz,
  live_scores_sync_lock_until timestamptz,
  live_scores_checked_dates jsonb not null default '{}'::jsonb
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


-- A short-lived database lock ensures only one browser visitor refreshes ESPN
-- for the pool at a time. The function runs as the caller; only service_role
-- receives permission to invoke it from the server-side Edge Function.
create or replace function public.try_claim_espn_sync()
returns boolean
language plpgsql
security invoker
set search_path = public
as $
declare
  affected_rows integer;
begin
  update public.stb_pool_state
     set live_scores_sync_lock_until = now() + interval '2 minutes'
   where id = 1
     and (
       live_scores_sync_lock_until is null
       or live_scores_sync_lock_until < now()
     );

  get diagnostics affected_rows = row_count;
  return affected_rows = 1;
end;
$;

revoke all on function public.try_claim_espn_sync() from public, anon, authenticated;
grant execute on function public.try_claim_espn_sync() to service_role;

alter database postgres set timezone to 'America/Chicago';
