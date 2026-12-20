-- Distinguish hosted invoices from new consulting checkout transactions.
alter table public.consulting_invoices
  add column payment_gateway text not null default 'hosted_invoice'
    check (payment_gateway in ('hosted_invoice', 'checkout_live', 'checkout_test')),
  add column checkout_claimed_at timestamptz;

create unique index consulting_checkout_order_unique
  on public.consulting_invoices (razorpay_order_id)
  where payment_gateway in ('checkout_live', 'checkout_test') and razorpay_order_id is not null;

create unique index consulting_checkout_payment_unique
  on public.consulting_invoices (razorpay_payment_id)
  where payment_gateway in ('checkout_live', 'checkout_test') and razorpay_payment_id is not null;
