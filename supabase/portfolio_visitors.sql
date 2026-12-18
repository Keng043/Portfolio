-- Run in the Supabase SQL editor before enabling visitor statistics.
-- This creates separate objects and leaves any existing counters unchanged.
begin;

create table if not exists public.portfolio_visitor_sessions (
  session_id uuid primary key,
  first_seen timestamptz not null default now(),
  last_seen timestamptz not null default now()
);

alter table public.portfolio_visitor_sessions enable row level security;
revoke all on table public.portfolio_visitor_sessions from public, anon, authenticated;

create index if not exists portfolio_visitor_last_seen_idx
  on public.portfolio_visitor_sessions (last_seen);

create or replace function public.portfolio_touch_visitor(p_session_id uuid)
returns void
language sql
security definer
set search_path = pg_catalog
as $$
  insert into public.portfolio_visitor_sessions (session_id)
  values (p_session_id)
  on conflict (session_id) do update set last_seen = now();
$$;

create or replace function public.portfolio_visitor_stats()
returns table (online_visitors bigint, total_visits bigint)
language sql
stable
security definer
set search_path = pg_catalog
as $$
  select count(*) filter (where last_seen > now() - interval '90 seconds'), count(*)
  from public.portfolio_visitor_sessions;
$$;

revoke all on function public.portfolio_touch_visitor(uuid) from public, anon, authenticated;
revoke all on function public.portfolio_visitor_stats() from public, anon, authenticated;
grant execute on function public.portfolio_touch_visitor(uuid) to service_role;
grant execute on function public.portfolio_visitor_stats() to service_role;

commit;
