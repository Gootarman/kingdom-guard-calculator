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
  icon text,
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

-- Monday Alliance Duel scoring rules (from in-game rules screen).
-- Linking to events is done via the site admin panel.
insert into public.rules (kind, name_ru, name_en, unit, points, notes, icon) values
  ('item',   'Фрагменты галереи использовано', 'Gallery fragments used', 'шт', 2500, null, '🎴'),
  ('action', 'Задания станции Дженнифер', 'Jennifer station tasks', 'шт', 20000, null, '🛰️'),
  ('action', 'Очки покупок из наборов', 'Set purchase points', 'очко', 50, null, '🛒'),
  ('item',   'Книга опыта бойца ранг 1', 'Warrior XP book rank 1', 'шт', 2400, null, '📘'),
  ('item',   'Книга опыта бойца ранг 2', 'Warrior XP book rank 2', 'шт', 12000, null, '📗'),
  ('item',   'Книга опыта бойца ранг 3', 'Warrior XP book rank 3', 'шт', 60000, null, '📒'),
  ('item',   'Книга опыта бойца ранг 4', 'Warrior XP book rank 4', 'шт', 300000, null, '📕'),
  ('item',   'Книга Мастера Таланты (за XP)', 'Talent Master Book (per XP)', 'XP', 0.00021504, '420 очков за каждые 1 953 125 XP', '📚'),
  ('item',   'Корона Оракула (за XP)', 'Oracle''s Crown (per XP)', 'XP', 0.0021504, '840 очков за каждые 390 625 XP', '👑')
on conflict do nothing;
