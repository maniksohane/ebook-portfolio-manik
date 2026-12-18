-- Preserve existing scheduled agreements while enabling manually released invoices.
alter table public.consulting_agreements
  add column billing_mode text not null default 'legacy' check (billing_mode in ('legacy', 'fixed', 'hourly', 'manual')),
  add column hourly_rate_paise bigint check (hourly_rate_paise > 0),
  alter column monthly_fee_paise drop not null,
  alter column duration_months drop not null,
  drop constraint consulting_agreements_duration_months_check,
  add constraint consulting_agreements_term_check check (duration_months between 1 and 120),
  add constraint consulting_agreements_rate_check check (
    (billing_mode = 'legacy' and monthly_fee_paise is not null and duration_months between 1 and 4 and hourly_rate_paise is null)
    or (billing_mode = 'fixed' and monthly_fee_paise is not null and hourly_rate_paise is null)
    or (billing_mode = 'hourly' and hourly_rate_paise is not null and monthly_fee_paise is null)
    or (billing_mode = 'manual' and hourly_rate_paise is null and monthly_fee_paise is null)
  );

alter table public.consulting_invoices
  add column billing_month date check (extract(day from billing_month) = 1),
  add column billable_hours numeric(7,2) check (billable_hours > 0 and billable_hours <= 744),
  add column hourly_rate_paise bigint check (hourly_rate_paise > 0),
  drop constraint consulting_invoices_cycle_number_check,
  add constraint consulting_invoices_cycle_positive check (cycle_number > 0),
  add constraint consulting_invoices_hourly_check check (
    (billable_hours is null and hourly_rate_paise is null)
    or (billable_hours is not null and hourly_rate_paise is not null
      and amount_paise = round(billable_hours * hourly_rate_paise))
  );

create unique index consulting_invoice_month_unique
  on public.consulting_invoices (agreement_id, billing_month)
  where billing_month is not null;
create index consulting_agreements_client_user_idx
  on public.consulting_agreements (client_user_id);

-- Retain client-specific read policies; backend writes continue under the service role.
