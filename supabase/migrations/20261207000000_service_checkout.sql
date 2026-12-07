create table if not exists public.rc_service_checkout_events (
  id text primary key,
  checkout_session_id text unique not null,
  stripe_payment_intent_id text unique,
  quote_reference text not null,
  service text not null,
  customer_email text not null,
  amount_cents integer not null check (amount_cents > 0),
  currency text not null default 'cad' check (currency = 'cad'),
  status text not null default 'paid' check (status in ('paid','refunded')),
  created_at timestamptz not null default now(),
  paid_at timestamptz,
  refunded_at timestamptz
);
alter table public.rc_service_checkout_events enable row level security;
