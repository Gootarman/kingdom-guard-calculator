-- Kingdom Guard calculator: scoring rules database
-- Run once in the Supabase dashboard: SQL Editor -> New query -> Paste -> Run.

create table if not exists public.rules (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('item', 'action')),
  name_ru text not null,
  name_en text not null,
  unit text not null default 'шт',
  points numeric not null default 0,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.event_rules (
  event_id text not null,
  rule_id uuid not null references public.rules (id) on delete cascade,
  multiplier numeric not null default 1,
  position int not null default 0,
  primary key (event_id, rule_id)
);

-- Row Level Security: everyone may read, only logged-in admins may write.
alter table public.rules enable row level security;
alter table public.event_rules enable row level security;

drop policy if exists "public read rules" on public.rules;
create policy "public read rules" on public.rules for select using (true);

drop policy if exists "public read event_rules" on public.event_rules;
create policy "public read event_rules" on public.event_rules for select using (true);

drop policy if exists "admin write rules" on public.rules;
create policy "admin write rules" on public.rules
  for all to authenticated
  using (true) with check (true);

drop policy if exists "admin write event_rules" on public.event_rules;
create policy "admin write event_rules" on public.event_rules
  for all to authenticated
  using (true) with check (true);

-- Table privileges (new Supabase projects do not grant these automatically).
grant usage on schema public to anon, authenticated, service_role;
grant select on public.rules, public.event_rules to anon, authenticated, service_role;
grant insert, update, delete on public.rules, public.event_rules to authenticated, service_role;

-- Starter rows for the Alliance Duel test event (points = 0 until filled in).
insert into public.rules (kind, name_ru, name_en, unit, points) values
  ('action', 'Монстры убито', 'Monsters killed', 'шт', 0),
  ('action', 'Войска противника убито', 'Enemy troops killed', 'млн', 0),
  ('action', 'Ресурсы потрачено', 'Resources spent', 'млн', 0)
on conflict do nothing;
