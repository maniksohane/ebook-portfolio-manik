-- Client directory, automatic monthly invoices and sequential invoice numbers.
-- Additive only: existing agreements, invoices and their numbers are unchanged.

create table public.consulting_clients (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 150),
  email text not null check (email = lower(email)),
  phone text not null check (char_length(phone) between 7 and 20),
  company text check (char_length(company) <= 150),
  billing_address text check (char_length(billing_address) <= 500),
  gstin text check (gstin ~ '^[0-9]{2}[A-Z0-9]{10}[0-9A-Z]Z[0-9A-Z]$'),
  notes text check (char_length(notes) <= 1000),
  user_id uuid references auth.users(id) on delete set null,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index consulting_clients_email_key on public.consulting_clients (email);
alter table public.consulting_clients enable row level security;
-- No client-facing policies: the admin API reads and writes this table with the service role.

create trigger consulting_clients_set_updated_at
  before update on public.consulting_clients
  for each row execute procedure public.set_updated_at();

-- Backfill one client per email from existing agreements (latest details win).
insert into public.consulting_clients (name, email, phone, user_id, created_by, created_at)
select distinct on (lower(client_email)) client_name, lower(client_email), client_phone, client_user_id, created_by, created_at
from public.consulting_agreements
where deleted_at is null
order by lower(client_email), created_at desc
on conflict (email) do nothing;

alter table public.consulting_agreements
  add column client_id uuid references public.consulting_clients(id) on delete set null,
  add column auto_invoice boolean not null default false,
  add column invoice_day integer not null default 1 check (invoice_day between 1 and 28),
  add column payment_terms_days integer not null default 7 check (payment_terms_days between 0 and 60),
  add constraint consulting_agreements_auto_invoice_check check (not auto_invoice or billing_mode = 'fixed');
create index consulting_agreements_client_idx on public.consulting_agreements (client_id);
create index consulting_agreements_auto_invoice_idx on public.consulting_agreements (auto_invoice)
  where auto_invoice and deleted_at is null and status = 'active';

update public.consulting_agreements agreement set client_id = client.id
from public.consulting_clients client
where client.email = lower(agreement.client_email) and agreement.client_id is null;

alter table public.consulting_invoices
  add column auto_generated boolean not null default false;

-- Sequential numbers per Indian financial year (April to March): CS/2026-27/0001.
create table public.consulting_invoice_counters (
  financial_year text primary key,
  last_number integer not null default 0
);
alter table public.consulting_invoice_counters enable row level security;

create function public.assign_consulting_invoice_number()
returns trigger language plpgsql security invoker set search_path = '' as $$
declare
  local_day date := (now() at time zone 'Asia/Kolkata')::date;
  start_year integer := extract(year from local_day)::integer - case when extract(month from local_day) < 4 then 1 else 0 end;
  fy text := start_year::text || '-' || lpad(((start_year + 1) % 100)::text, 2, '0');
  next_number integer;
begin
  if new.razorpay_invoice_number is not null or new.payment_gateway = 'hosted_invoice' then
    return new;
  end if;
  if new.payment_gateway = 'checkout_test' then
    new.razorpay_invoice_number := 'TEST-' || upper(substr(replace(new.id::text, '-', ''), 1, 10));
    return new;
  end if;
  insert into public.consulting_invoice_counters as counter (financial_year, last_number)
    values (fy, 1)
    on conflict (financial_year) do update set last_number = counter.last_number + 1
    returning last_number into next_number;
  new.razorpay_invoice_number := 'CS/' || fy || '/' || lpad(next_number::text, 4, '0');
  return new;
end;
$$;
revoke execute on function public.assign_consulting_invoice_number() from public, anon, authenticated;
-- Runs in the inserting transaction, so a rejected insert (for example a
-- duplicate month) rolls the counter back and leaves no gap in the numbers.
create trigger assign_consulting_invoice_number before insert on public.consulting_invoices
  for each row execute function public.assign_consulting_invoice_number();

grant select (auto_generated) on public.consulting_invoices to authenticated;
