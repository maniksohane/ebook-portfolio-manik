-- Keep billing history available for reconciliation after removal from both portals.
alter table public.consulting_agreements add column deleted_at timestamptz;

create policy "hide deleted agreements" on public.consulting_agreements
  as restrictive for select to authenticated using (deleted_at is null);

-- Lock the agreement before inserting a monthly invoice, including when an
-- exchange rate was fetched between the agreement read and the insert.
create function public.check_consulting_agreement_open()
returns trigger language plpgsql security invoker set search_path = '' as $$
begin
  perform 1 from public.consulting_agreements
    where id = new.agreement_id and deleted_at is null for share;
  if not found then
    raise sqlstate 'PT409' using message = 'This agreement is no longer available.';
  end if;
  return new;
end;
$$;
revoke execute on function public.check_consulting_agreement_open() from public, anon, authenticated;
create trigger check_consulting_agreement_open before insert on public.consulting_invoices
  for each row execute function public.check_consulting_agreement_open();

create function public.delete_consulting_agreement(
  p_agreement_id uuid, p_invoice_ids uuid[], p_order_ids text[]
) returns integer language plpgsql security invoker set search_path = '' as $$
declare
  cancelled_count integer;
begin
  perform 1 from public.consulting_agreements
    where id = p_agreement_id and deleted_at is null for update;
  if not found then
    raise sqlstate 'PT404' using message = 'Agreement not found.';
  end if;
  perform 1 from public.consulting_invoices where agreement_id = p_agreement_id order by id for update;
  if array(select id from public.consulting_invoices where agreement_id = p_agreement_id order by id)
      is distinct from array(select value from unnest(p_invoice_ids) as value order by value)
    or array(select razorpay_order_id from public.consulting_invoices
      where agreement_id = p_agreement_id and razorpay_order_id is not null order by razorpay_order_id)
      is distinct from array(select value from unnest(p_order_ids) as value order by value)
  then
    raise sqlstate 'PT409' using message = 'Billing changed. Refresh and review the agreement again.';
  end if;
  if exists (select 1 from public.consulting_invoices where agreement_id = p_agreement_id and (
    status in ('paid', 'processing') or paid_at is not null or razorpay_payment_id is not null
    or checkout_claimed_at is not null
    or (status = 'issued' and (payment_gateway = 'hosted_invoice' or razorpay_invoice_id is not null))
  )) then
    raise sqlstate 'PT409' using message = 'Check payments and open hosted invoices before deleting this agreement.';
  end if;
  update public.consulting_invoices set status = 'cancelled', payment_url = null
    where agreement_id = p_agreement_id and status in ('scheduled', 'issued');
  get diagnostics cancelled_count = row_count;
  update public.consulting_agreements set status = 'cancelled', deleted_at = now()
    where id = p_agreement_id;
  return cancelled_count;
end;
$$;
revoke execute on function public.delete_consulting_agreement(uuid, uuid[], text[]) from public, anon, authenticated;
grant execute on function public.delete_consulting_agreement(uuid, uuid[], text[]) to service_role;
