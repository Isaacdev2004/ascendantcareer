create table if not exists public.enquiry_rate (
  ip_hash text primary key,
  window_start timestamptz not null default now(),
  count integer not null default 1
);

alter table public.enquiry_rate enable row level security;
