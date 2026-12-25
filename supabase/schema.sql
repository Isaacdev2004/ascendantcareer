-- Ascendant Career resume builder and order tracking
-- Run this in the Supabase SQL editor after creating the project.

create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  is_admin boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.resumes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null default 'Untitled resume',
  template_id text not null default 'classic',
  data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  slug text not null,
  title text not null,
  price_label text not null,
  amount numeric,
  customer_name text,
  customer_email text,
  status text not null default 'Pending payment',
  flutterwave_tx_ref text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint orders_status_check check (
    status in (
      'Pending payment',
      'Payment received',
      'In progress',
      'Awaiting client review',
      'Completed'
    )
  )
);

create index if not exists resumes_user_id_idx on public.resumes (user_id);
create index if not exists orders_reference_idx on public.orders (reference);
create index if not exists orders_status_idx on public.orders (status);

alter table public.profiles enable row level security;
alter table public.resumes enable row level security;
alter table public.orders enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(
    (select is_admin from public.profiles where id = auth.uid()),
    false
  );
$$;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', ''))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

drop policy if exists "Users read own profile" on public.profiles;
create policy "Users read own profile"
  on public.profiles for select
  using (auth.uid() = id or public.is_admin());

drop policy if exists "Users update own profile" on public.profiles;
create policy "Users update own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id and is_admin = false);

drop policy if exists "Users read own resumes" on public.resumes;
create policy "Users read own resumes"
  on public.resumes for select
  using (auth.uid() = user_id);

drop policy if exists "Users insert own resumes" on public.resumes;
create policy "Users insert own resumes"
  on public.resumes for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users update own resumes" on public.resumes;
create policy "Users update own resumes"
  on public.resumes for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users delete own resumes" on public.resumes;
create policy "Users delete own resumes"
  on public.resumes for delete
  using (auth.uid() = user_id);

drop policy if exists "Anyone can create a pending order" on public.orders;
create policy "Anyone can create a pending order"
  on public.orders for insert
  with check (status = 'Pending payment');

drop policy if exists "Lookup order by reference" on public.orders;
drop policy if exists "Admins read orders" on public.orders;
create policy "Admins read orders"
  on public.orders for select
  using (public.is_admin());

drop policy if exists "Admins update orders" on public.orders;
create policy "Admins update orders"
  on public.orders for update
  using (public.is_admin())
  with check (public.is_admin());

create or replace function public.get_order_by_reference(p_reference text)
returns table (
  reference text,
  slug text,
  title text,
  price_label text,
  amount numeric,
  status text,
  created_at timestamptz,
  customer_name text,
  customer_email text,
  notes text
)
language sql
security definer
set search_path = public
as $$
  select
    o.reference, o.slug, o.title, o.price_label, o.amount, o.status,
    o.created_at, o.customer_name, o.customer_email, o.notes
  from public.orders o
  where o.reference = upper(trim(p_reference));
$$;

grant execute on function public.get_order_by_reference(text) to anon, authenticated;

create table if not exists public.enquiry_rate (
  ip_hash text primary key,
  window_start timestamptz not null default now(),
  count integer not null default 1
);

alter table public.enquiry_rate enable row level security;
