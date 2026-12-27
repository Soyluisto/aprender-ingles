-- Esquema de Solo English Leveling (ya aplicado en el proyecto english-gym).
-- Para un proyecto nuevo: Supabase → SQL Editor → New query → pega esto → Run.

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

-- Lista de emails autorizados: aunque alguien consiguiera crearse una cuenta,
-- no podrá leer ni guardar nada si su email no está aquí.
create table if not exists public.allowed_users (
  email text primary key,
  added_at timestamptz not null default now()
);
alter table public.allowed_users enable row level security;

create or replace function public.is_allowed() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.allowed_users a where a.email = lower(auth.jwt() ->> 'email'));
$$;
revoke execute on function public.is_allowed() from public, anon;
grant execute on function public.is_allowed() to authenticated;

alter table public.cards enable row level security;
alter table public.stats enable row level security;
grant select, insert, update, delete on public.cards, public.stats to authenticated;

-- Cada usuario autorizado solo ve y modifica sus propios datos.
create policy "own cards" on public.cards for all to authenticated
  using (user_id = (select auth.uid()) and (select public.is_allowed()))
  with check (user_id = (select auth.uid()) and (select public.is_allowed()));
create policy "own stats" on public.stats for all to authenticated
  using (user_id = (select auth.uid()) and (select public.is_allowed()))
  with check (user_id = (select auth.uid()) and (select public.is_allowed()));

-- Llamadas de voz: solo para quien tenga can_call = true.
alter table public.allowed_users add column if not exists can_call boolean not null default false;
create or replace function public.can_call() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.allowed_users a where a.email = lower(auth.jwt() ->> 'email') and a.can_call);
$$;
grant execute on function public.can_call() to authenticated;

-- Para autorizar a alguien: créale el usuario en Authentication → Users y luego
-- insert into public.allowed_users(email) values ('su-email@ejemplo.com');
