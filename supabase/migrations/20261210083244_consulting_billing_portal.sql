create table public.consulting_agreements (
  id uuid primary key default gen_random_uuid(),
  client_user_id uuid references auth.users(id) on delete set null,
  client_name text not null,
  client_email text not null,
  client_phone text not null,
  service_description text not null default 'Microsoft Dynamics 365 CRM consulting and support',
  monthly_fee_paise bigint not null check (monthly_fee_paise > 0),
  currency text not null default 'INR' check (currency = 'INR'),
  duration_months integer not null check (duration_months between 1 and 4),
  first_due_date date not null,
  reminder_days_before integer not null default 5 check (reminder_days_before between 0 and 28),
  status text not null default 'active' check (status in ('active', 'completed', 'cancelled')),
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index consulting_agreements_active_email_start_key
  on public.consulting_agreements (lower(client_email), first_due_date)
  where status = 'active';

create table public.consulting_invoices (
  id uuid primary key default gen_random_uuid(),
  agreement_id uuid not null references public.consulting_agreements(id) on delete restrict,
  cycle_number integer not null check (cycle_number between 1 and 4),
  service_period_start date not null,
  service_period_end date not null,
  due_date date not null,
  reminder_date date not null,
  amount_paise bigint not null check (amount_paise > 0),
  currency text not null default 'INR' check (currency = 'INR'),
  status text not null default 'scheduled' check (status in ('scheduled', 'processing', 'issued', 'paid', 'expired', 'cancelled')),
  razorpay_invoice_id text unique,
  razorpay_invoice_number text,
  razorpay_order_id text,
  razorpay_payment_id text,
  payment_url text,
  provider_status text,
  issued_at timestamptz,
  paid_at timestamptz,
  reminder_sent_at timestamptz,
  receipt_sent_at timestamptz,
  last_email_error text,
  last_processing_error text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (agreement_id, cycle_number),
  check (service_period_end >= service_period_start)
);

create index consulting_invoices_reminder_queue_idx
  on public.consulting_invoices (reminder_date, status)
  where reminder_sent_at is null and status in ('scheduled', 'issued');

create table public.consulting_webhook_events (
  event_id text primary key,
  event_type text not null,
  received_at timestamptz not null default now()
);

alter table public.consulting_agreements enable row level security;
alter table public.consulting_invoices enable row level security;
alter table public.consulting_webhook_events enable row level security;

create policy "clients read own consulting agreements"
  on public.consulting_agreements for select
  to authenticated
  using ((select auth.uid()) = client_user_id);

create policy "clients read own consulting invoices"
  on public.consulting_invoices for select
  to authenticated
  using (exists (
    select 1
    from public.consulting_agreements agreement
    where agreement.id = consulting_invoices.agreement_id
      and agreement.client_user_id = (select auth.uid())
  ));

create trigger consulting_agreements_set_updated_at
  before update on public.consulting_agreements
  for each row execute procedure public.set_updated_at();

create trigger consulting_invoices_set_updated_at
  before update on public.consulting_invoices
  for each row execute procedure public.set_updated_at();

alter function public.set_updated_at() set search_path = public;
revoke execute on function public.handle_new_user() from public, anon, authenticated;
