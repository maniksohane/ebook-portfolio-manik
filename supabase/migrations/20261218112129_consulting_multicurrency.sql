-- All selected currencies have two decimal minor units. Existing amounts remain INR.
alter table public.consulting_agreements
  drop constraint consulting_agreements_currency_check,
  add constraint consulting_agreements_currency_check
    check (currency in ('INR', 'CAD', 'USD', 'GBP', 'EUR', 'AUD', 'SGD'));

alter table public.consulting_invoices
  drop constraint consulting_invoices_currency_check,
  add constraint consulting_invoices_currency_check
    check (currency in ('INR', 'CAD', 'USD', 'GBP', 'EUR', 'AUD', 'SGD')),
  add column inr_exchange_rate numeric(16,8) check (inr_exchange_rate > 0),
  add column inr_exchange_rate_date date,
  add column inr_exchange_rate_source text
    check (inr_exchange_rate_source in ('reference', 'manual')),
  add constraint consulting_invoice_fx_check check (
    (currency = 'INR' and inr_exchange_rate is null and inr_exchange_rate_date is null and inr_exchange_rate_source is null)
    or (currency <> 'INR' and inr_exchange_rate is not null and inr_exchange_rate_date is not null and inr_exchange_rate_source is not null)
  );

-- The portal is backed by an authenticated server API. Keep exchange-rate
-- accounting fields inaccessible to clients even through the Data API.
revoke select on public.consulting_invoices from public, anon, authenticated;
grant select (
  id, agreement_id, cycle_number, service_period_start, service_period_end,
  due_date, reminder_date, amount_paise, currency, status, razorpay_invoice_id,
  razorpay_invoice_number, razorpay_order_id, razorpay_payment_id, payment_url,
  provider_status, issued_at, paid_at, reminder_sent_at, receipt_sent_at,
  created_at, updated_at, billing_month, billable_hours, hourly_rate_paise
) on public.consulting_invoices to authenticated;
