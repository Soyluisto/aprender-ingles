-- Ejecuta esto en Supabase → SQL Editor → New query → Run.

create table if not exists public.cards (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  deck text not null default 'General',
  front text not null,
  back text not null,
  example text default '',
  ease real not null default 2.5,
  interval_days real not null default 0,
  reps int not null default 0,
  due timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists cards_user_idx on public.cards(user_id);

create table if not exists public.stats (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Seguridad: cada usuario solo ve y modifica sus propios datos.
alter table public.cards enable row level security;
alter table public.stats enable row level security;

drop policy if exists "own cards" on public.cards;
create policy "own cards" on public.cards
  for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists "own stats" on public.stats;
create policy "own stats" on public.stats
  for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
