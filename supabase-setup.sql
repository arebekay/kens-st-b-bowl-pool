-- Ken's St. B Bowl Pool shared results database
-- Before running this script, replace CHANGE-THIS-TO-A-PRIVATE-PIN below
-- with a private PIN known only to the pool administrator.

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

-- Replace the placeholder with a private PIN before running this script.
-- Re-running the script resets the PIN to the value entered here.
insert into public.stb_pool_admin (id, pin_hash)
values (
  1,
  extensions.crypt('CHANGE-THIS-TO-A-PRIVATE-PIN', extensions.gen_salt('bf'))
)
on conflict (id) do update
set pin_hash = excluded.pin_hash;

alter table public.stb_pool_state enable row level security;
alter table public.stb_pool_admin enable row level security;

-- Anyone with the pool site can view the shared scores and standings.
drop policy if exists "Public can view pool state" on public.stb_pool_state;
create policy "Public can view pool state"
on public.stb_pool_state for select to anon, authenticated using (true);

-- Browser clients cannot directly change either table.
revoke all on table public.stb_pool_state from anon, authenticated;
revoke all on table public.stb_pool_admin from anon, authenticated;
grant select on table public.stb_pool_state to anon, authenticated;

-- The only write path checks the PIN against a salted hash stored in the database.
create or replace function public.save_stb_pool_state(
  p_results jsonb,
  p_actual_tiebreaker integer,
  p_championship_winner_code text,
  p_admin_pin text
)
returns void
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  saved_hash text;
begin
  select pin_hash into saved_hash
  from public.stb_pool_admin where id = 1;

  if saved_hash is null
     or p_admin_pin is null
     or extensions.crypt(p_admin_pin, saved_hash) <> saved_hash then
    raise exception 'Incorrect administrator PIN';
  end if;

  if jsonb_typeof(coalesce(p_results, '{}'::jsonb)) <> 'object' then
    raise exception 'Results must be a JSON object';
  end if;

  if p_actual_tiebreaker is not null and p_actual_tiebreaker < 0 then
    raise exception 'Tiebreaker total cannot be negative';
  end if;

  if p_championship_winner_code is not null
     and p_championship_winner_code not in ('G', 'U', 'W', 'I', 'N') then
    raise exception 'Unknown championship winner code';
  end if;

  update public.stb_pool_state
  set results = coalesce(p_results, '{}'::jsonb),
      actual_tiebreaker = p_actual_tiebreaker,
      championship_winner_code = p_championship_winner_code,
      updated_at = now()
  where id = 1;
end;
$$;

revoke all on function public.save_stb_pool_state(jsonb, integer, text, text) from public;
grant execute on function public.save_stb_pool_state(jsonb, integer, text, text) to anon, authenticated;
