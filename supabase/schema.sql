-- Esquema de Dungeon of Tongues (ya aplicado en el proyecto english-gym).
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

-- Entrar con Google y aprobar a la gente desde la app (Ajustes → People).
-- Quien entra por primera vez queda en espera hasta que un administrador lo acepta.
alter table public.allowed_users add column if not exists is_admin boolean not null default false;

create table if not exists public.blocked_users (
  email text primary key,
  added_at timestamptz not null default now()
);
alter table public.blocked_users enable row level security; -- sin políticas: solo lo tocan las funciones

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.allowed_users a where a.email = lower(auth.jwt() ->> 'email') and a.is_admin);
$$;

create or replace function public.admin_people() returns table (email text, status text, joined timestamptz)
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'Not allowed'; end if;
  return query
    select lower(u.email)::text,
      case when a.is_admin then 'admin' when a.email is not null then 'approved'
           when b.email is not null then 'rejected' else 'pending' end,
      u.created_at
    from auth.users u
    left join public.allowed_users a on a.email = lower(u.email)
    left join public.blocked_users b on b.email = lower(u.email)
    where u.email is not null and u.email_confirmed_at is not null
    order by u.created_at desc;
end $$;

create or replace function public.admin_set_access(person text, allow boolean) returns void
language plpgsql security definer set search_path = '' as $$
declare who text := lower(person);
begin
  if not public.is_admin() then raise exception 'Not allowed'; end if;
  if exists (select 1 from public.allowed_users a where a.email = who and a.is_admin) then
    raise exception 'An administrator cannot be changed here';
  end if;
  if allow then
    insert into public.allowed_users(email) values (who) on conflict (email) do nothing;
    delete from public.blocked_users b where b.email = who;
  else
    delete from public.allowed_users a where a.email = who;
    insert into public.blocked_users(email) values (who) on conflict (email) do nothing;
  end if;
end $$;

-- Para autorizar a alguien a mano: créale el usuario en Authentication → Users y luego
-- insert into public.allowed_users(email) values ('su-email@ejemplo.com');
-- El primer administrador se marca a mano:
-- update public.allowed_users set is_admin = true where email = 'su-email@ejemplo.com';
