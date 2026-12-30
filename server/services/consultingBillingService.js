const supabase = require("../config/supabase");
const { portalLink, currentInvoiceLink } = require("./consultingPortal");
const razorpay = require("./razorpayService");
const { chooseConsultingGateway, getCheckoutGateway } = require("./consultingGateway");
const { randomBytes } = require("node:crypto");
const {
  sendConsultingInvoiceReminder,
  sendConsultingPaymentReceipt,
} = require("./emailService");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^\+?[0-9()\-\s]{7,20}$/;
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const billingCurrencies = new Set(["INR", "CAD", "USD", "GBP", "EUR", "AUD", "SGD"]);

function dateParts(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || ""));
  if (!match) return null;
  const year = Number(match[1]), month = Number(match[2]), day = Number(match[3]);
  const candidate = new Date(Date.UTC(year, month - 1, day));
  if (candidate.getUTCFullYear() !== year || candidate.getUTCMonth() !== month - 1 || candidate.getUTCDate() !== day) return null;
  return { year, month, day };
}

function formatDate(date) {
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}-${String(date.getUTCDate()).padStart(2, "0")}`;
}

function addMonths(value, months) {
  const parts = dateParts(value);
  if (!parts) throw Object.assign(new Error("A valid first due date is required."), { status: 400 });
  const targetMonth = parts.month - 1 + months;
  const year = parts.year + Math.floor(targetMonth / 12);
  const month = ((targetMonth % 12) + 12) % 12;
  const lastDay = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  return formatDate(new Date(Date.UTC(year, month, Math.min(parts.day, lastDay))));
}

function addDays(value, days) {
  const parts = dateParts(value);
  if (!parts) throw Object.assign(new Error("A valid billing date is required."), { status: 400 });
  return formatDate(new Date(Date.UTC(parts.year, parts.month - 1, parts.day + days)));
}

function daysBetween(earlier, later) {
  const first = dateParts(earlier), second = dateParts(later);
  if (!first || !second) return NaN;
  const firstTime = Date.UTC(first.year, first.month - 1, first.day);
  const secondTime = Date.UTC(second.year, second.month - 1, second.day);
  return Math.round((secondTime - firstTime) / 86400000);
}

function todayInIndia(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit",
  }).format(now);
}

function endOfDueDateSeconds(value) {
  const parts = dateParts(value);
  if (!parts) throw new Error("Invalid invoice due date.");
  const dueEnd = Date.UTC(parts.year, parts.month - 1, parts.day, 18, 29, 59) / 1000;
  return Math.floor(Math.max(dueEnd, Date.now() / 1000 + 86400));
}

function validateAgreement(input = {}) {
  const clientName = String(input.clientName || "").trim();
  const clientEmail = String(input.clientEmail || "").trim().toLowerCase();
  const clientPhone = String(input.clientPhone || "").trim();
  const description = String(input.serviceDescription || "Microsoft Dynamics 365 CRM consulting and support").trim();
  const monthlyFee = Number(input.monthlyFee);
  const durationMonths = Number(input.durationMonths);
  const firstDueDate = String(input.firstDueDate || "");
  const firstReminderDate = String(input.firstReminderDate || "");
  const reminderDaysBefore = firstReminderDate ? daysBetween(firstReminderDate, firstDueDate) : Number(input.reminderDaysBefore);
  if (!clientName || !emailPattern.test(clientEmail) || !phonePattern.test(clientPhone)) {
    throw Object.assign(new Error("Client name, valid email and valid phone number are required."), { status: 400 });
  }
  if (!description || description.length > 500) throw Object.assign(new Error("A service description of 500 characters or fewer is required."), { status: 400 });
  if (!Number.isFinite(monthlyFee) || monthlyFee <= 0 || monthlyFee > 10000000) throw Object.assign(new Error("Enter a valid monthly fee."), { status: 400 });
  if (!Number.isInteger(durationMonths) || durationMonths < 1 || durationMonths > 4) throw Object.assign(new Error("Duration must be between one and four months."), { status: 400 });
  if (!dateParts(firstDueDate)) throw Object.assign(new Error("Enter a valid first payment due date."), { status: 400 });
  if (!Number.isInteger(reminderDaysBefore) || reminderDaysBefore < 0 || reminderDaysBefore > 28) throw Object.assign(new Error("The reminder date must be on or up to 28 days before the payment due date."), { status: 400 });
  return {
    client_name: clientName,
    client_email: clientEmail,
    client_phone: clientPhone,
    service_description: description,
    monthly_fee_paise: Math.round(monthlyFee * 100),
    currency: "INR",
    duration_months: durationMonths,
    first_due_date: firstDueDate,
    reminder_days_before: reminderDaysBefore,
  };
}

function buildInvoiceRows(agreement) {
  return Array.from({ length: agreement.duration_months }, (_, index) => {
    const dueDate = addMonths(agreement.first_due_date, index);
    const nextDueDate = addMonths(agreement.first_due_date, index + 1);
    return {
      agreement_id: agreement.id,
      cycle_number: index + 1,
      service_period_start: dueDate,
      service_period_end: addDays(nextDueDate, -1),
      due_date: dueDate,
      reminder_date: addDays(dueDate, -agreement.reminder_days_before),
      amount_paise: agreement.monthly_fee_paise,
      currency: agreement.currency,
      status: "scheduled",
    };
  });
}

async function createAgreement(input, adminUserId) {
  if (input.billingMode) {
    const client = input.clientId ? await loadClient(input.clientId) : null;
    const details = client ? { ...input, clientName: client.name, clientEmail: client.email, clientPhone: client.phone } : input;
    const payload = { ...validateEngagement(details), ...validateAutomation(input), created_by: adminUserId };
    payload.client_id = client?.id || await findClientIdByEmail(payload.client_email) || await addClientFromAgreement(payload, adminUserId);
    const { data, error } = await supabase.from("consulting_agreements").insert(payload).select().single();
    if (error) {
      if (error.code === "23505") throw Object.assign(new Error("An active agreement already exists for this client and start month."), { status: 409 });
      throw error;
    }
    return { ...data, invoices: [] };
  }
  const payload = { ...validateAgreement(input), created_by: adminUserId };
  const { data: agreement, error } = await supabase.from("consulting_agreements").insert(payload).select().single();
  if (error) {
    if (error.code === "23505") throw Object.assign(new Error("An active agreement already exists for this client and start date."), { status: 409 });
    throw error;
  }
  const { data: invoices, error: invoiceError } = await supabase.from("consulting_invoices").insert(buildInvoiceRows(agreement)).select();
  if (invoiceError) {
    await supabase.from("consulting_agreements").delete().eq("id", agreement.id);
    throw invoiceError;
  }
  return { ...agreement, invoices: invoices || [] };
}

function badRequest(message, status = 400) {
  return Object.assign(new Error(message), { status });
}

function validateCurrency(value = "INR") {
  const currency = String(value).toUpperCase();
  if (!billingCurrencies.has(currency)) throw badRequest("Choose a supported billing currency.");
  return currency;
}

function toPaise(value, label, currency = "INR") {
  const number = Number(value);
  const paise = Math.round(number * 100);
  if (!Number.isFinite(number) || paise < 100 || paise > 1000000000 || Math.abs(number * 100 - paise) > 0.00001) {
    throw badRequest(`Enter a valid ${label} (1 to 10,000,000 ${currency}, up to two decimal places).`);
  }
  return paise;
}

function validateEngagement(input) {
  const { billingMode } = input;
  const currency = validateCurrency(input.currency);
  if (!["fixed", "hourly", "manual"].includes(billingMode)) throw badRequest("Choose a billing method.");
  const clientName = String(input.clientName || "").trim();
  const clientEmail = String(input.clientEmail || "").trim().toLowerCase();
  const clientPhone = String(input.clientPhone || "").trim();
  const description = String(input.serviceDescription || "").trim();
  const start = String(input.startMonth || "") + "-01";
  const duration = input.durationMonths === "" || input.durationMonths == null ? null : Number(input.durationMonths);
  if (!clientName || clientName.length > 150 || !emailPattern.test(clientEmail) || !phonePattern.test(clientPhone)) throw badRequest("Enter a valid client name, email and phone.");
  if (!description || description.length > 500) throw badRequest("Enter a service description of up to 500 characters.");
  if (!dateParts(start)) throw badRequest("Choose a valid start month.");
  if (duration !== null && (!Number.isInteger(duration) || duration < 1 || duration > 120)) throw badRequest("Enter a duration between 1 and 120 months, or leave it ongoing.");
  return {
    client_name: clientName, client_email: clientEmail, client_phone: clientPhone,
    service_description: description, billing_mode: billingMode, currency,
    monthly_fee_paise: billingMode === "fixed" ? toPaise(input.monthlyFee, "monthly fee", currency) : null,
    hourly_rate_paise: billingMode === "hourly" ? toPaise(input.hourlyRate, "hourly rate", currency) : null,
    duration_months: duration, first_due_date: start, reminder_days_before: 0,
  };
}

function validateAutomation(input) {
  const auto = input.autoInvoice === true || input.autoInvoice === "true";
  const day = input.invoiceDay === undefined || input.invoiceDay === "" ? 1 : Number(input.invoiceDay);
  const terms = input.paymentTermsDays === undefined || input.paymentTermsDays === "" ? 7 : Number(input.paymentTermsDays);
  if (auto && input.billingMode !== "fixed") throw badRequest("Automatic invoices are available for fixed monthly fees only.");
  if (!Number.isInteger(day) || day < 1 || day > 28) throw badRequest("Choose an invoice day between 1 and 28.");
  if (!Number.isInteger(terms) || terms < 0 || terms > 60) throw badRequest("Payment terms must be between 0 and 60 days.");
  return { auto_invoice: auto, invoice_day: day, payment_terms_days: terms };
}

// Which month's invoice is due today for an automatic agreement, if any.
function automaticInvoiceFor(agreement, today) {
  if (!agreement.auto_invoice || agreement.status !== "active" || agreement.deleted_at || agreement.billing_mode !== "fixed") return null;
  const now = dateParts(today), start = dateParts(agreement.first_due_date);
  if (!now || !start || now.day < Number(agreement.invoice_day || 1)) return null;
  const cycle = (now.year - start.year) * 12 + now.month - start.month + 1;
  if (cycle < 1 || (agreement.duration_months != null && cycle > agreement.duration_months)) return null;
  return {
    billingMonth: today.slice(0, 7),
    dueDate: addDays(today, Number(agreement.payment_terms_days ?? 7)),
  };
}

async function generateAutomaticInvoices(now = new Date()) {
  const today = todayInIndia(now);
  const { data, error } = await supabase.from("consulting_agreements")
    .select("*,consulting_invoices(billing_month)")
    .eq("auto_invoice", true).eq("status", "active").eq("billing_mode", "fixed").is("deleted_at", null);
  if (error) throw error;
  const results = [];
  for (const agreement of data || []) {
    const next = automaticInvoiceFor(agreement, today);
    if (!next) continue;
    if ((agreement.consulting_invoices || []).some(invoice => invoice.billing_month?.slice(0, 7) === next.billingMonth)) continue;
    try {
      const result = await releaseInvoice(agreement.id, { ...next, testPayment: false }, { auto: true });
      results.push({ agreementId: agreement.id, created: true, emailSent: result.emailSent });
    } catch (releaseError) {
      if (releaseError.status !== 409) console.error("Automatic consulting invoice failed:", agreement.id, releaseError.code || releaseError.message);
      results.push({ agreementId: agreement.id, created: false });
    }
  }
  return results;
}

function buildReleasedInvoice(agreement, input) {
  if (agreement.status !== "active" || !["fixed", "hourly", "manual"].includes(agreement.billing_mode)) throw badRequest("This agreement does not accept new monthly invoices.", 409);
  const period = String(input.billingMonth || "") + "-01";
  const dueDate = String(input.dueDate || "");
  const start = dateParts(agreement.first_due_date), month = dateParts(period);
  if (!start || !month || !dateParts(dueDate)) throw badRequest("Choose a valid billing month and payment due date.");
  const cycle = (month.year - start.year) * 12 + month.month - start.month + 1;
  if (cycle < 1 || (agreement.duration_months != null && cycle > agreement.duration_months)) throw badRequest("The month is outside the agreement term.");
  const hours = agreement.billing_mode === "hourly" ? Number(input.hours) : null;
  if (hours !== null && (!Number.isFinite(hours) || hours <= 0 || hours > 744 || Math.abs(hours * 100 - Math.round(hours * 100)) > 0.00001)) throw badRequest("Enter billable hours between 0.01 and 744, up to two decimal places.");
  const amount = agreement.billing_mode === "hourly"
    ? Math.round(Number(agreement.hourly_rate_paise) * hours)
    : agreement.billing_mode === "fixed" ? Number(agreement.monthly_fee_paise) : toPaise(input.amount, "invoice amount", agreement.currency);
  if (!Number.isSafeInteger(amount) || amount < 100 || amount > 1000000000) throw badRequest(`Invoice amount must be between 1 and 10,000,000 ${agreement.currency}.`);
  return {
    agreement_id: agreement.id, cycle_number: cycle, billing_month: period,
    service_period_start: period, service_period_end: addDays(addMonths(period, 1), -1),
    due_date: dueDate, reminder_date: todayInIndia(), status: "scheduled",
    amount_paise: amount, currency: agreement.currency, billable_hours: hours,
    hourly_rate_paise: hours !== null ? agreement.hourly_rate_paise : null,
  };
}

async function getInrExchangeRate(value, { manualRate, now = new Date() } = {}) {
  const currency = validateCurrency(value);
  if (currency === "INR") return { currency, rate: 1, date: todayInIndia(now), source: "native" };
  if (manualRate !== undefined && manualRate !== null && manualRate !== "") {
    const rate = Number(manualRate);
    if (!Number.isFinite(rate) || rate <= 0 || rate > 10000 || Math.abs(rate * 1e8 - Math.round(rate * 1e8)) > 0.0001) {
      throw badRequest("Enter a valid positive INR exchange rate (up to eight decimal places).");
    }
    return { currency, rate, date: todayInIndia(now), source: "manual" };
  }
  try {
    const response = await fetch(`https://api.frankfurter.dev/v1/latest?base=${currency}&symbols=INR`, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error("Exchange rate request failed.");
    const data = await response.json();
    const rate = Number(data.rates?.INR);
    const age = daysBetween(data.date, todayInIndia(now));
    if (data.base !== currency || Number(data.amount) !== 1 || !Number.isFinite(rate) || rate <= 0 || rate > 10000 || !Number.isInteger(age) || age < 0 || age > 7) throw new Error("Invalid or stale reference rate.");
    return { currency, rate: Math.round(rate * 1e8) / 1e8, date: data.date, source: "reference" };
  } catch {
    throw badRequest("Reference exchange rate unavailable. Enter the INR rate manually to release this invoice.", 503);
  }
}

async function releaseInvoice(agreementId, input, { auto = false } = {}) {
  if (!uuidPattern.test(String(agreementId || ""))) throw badRequest("Invalid agreement.");
  const { data: agreement, error } = await supabase.from("consulting_agreements").select("*").eq("id", agreementId).maybeSingle();
  if (error) throw error;
  if (!agreement) throw badRequest("Agreement not found.", 404);
  const row = buildReleasedInvoice(agreement, input);
  row.payment_gateway = chooseConsultingGateway(auto ? false : input.testPayment);
  row.auto_generated = auto;
  if (row.currency !== "INR") {
    const quote = await getInrExchangeRate(row.currency, { manualRate: input.manualInrRate });
    row.inr_exchange_rate = quote.rate;
    row.inr_exchange_rate_date = quote.date;
    row.inr_exchange_rate_source = quote.source;
  }
  const { data: invoice, error: insertError } = await supabase.from("consulting_invoices").insert(row).select().single();
  if (insertError) {
    if (insertError.code === "23505") throw badRequest("An invoice already exists for this agreement and month. Use its existing reminder action.", 409);
    throw insertError;
  }
  try {
    const issued = await sendReminder(invoice.id);
    return { invoice: issued, emailSent: true };
  } catch {
    return { invoice: await loadInvoice(invoice.id), emailSent: false };
  }
}

function clientPassword(custom, name) {
  if (custom !== undefined && custom !== "") {
    if (typeof custom !== "string" || custom.length < 8 || Buffer.byteLength(custom, "utf8") > 72 || !custom.trim()) {
      throw badRequest("Enter a password of at least 8 characters and no more than 72 UTF-8 bytes.");
    }
    return custom;
  }
  const namePart = Array.from(name.trim().split(/\s+/)[0] || "Client").slice(0, 10).join("");
  return `${namePart}@${todayInIndia().replace(/-/g, "")}-${randomBytes(12).toString("base64url")}aA!`;
}

async function provisionClient(input = {}) {
  const email = String(input.email || "").trim().toLowerCase();
  const fullName = String(input.name || "").trim();
  if (!emailPattern.test(email) || !fullName || fullName.length > 150) throw badRequest("Enter the client's name and email.");
  const password = clientPassword(input.password, fullName);
  const { error, data } = await supabase.auth.admin.createUser({
    email, password, email_confirm: true, user_metadata: { full_name: fullName }, app_metadata: { consulting_client: true },
  });
  if (error?.code === "weak_password") throw badRequest("This password does not meet the website’s password requirements. Choose another or generate one.");
  if (error) throw badRequest("Could not create account. If this email already has an account, use that existing login.", 409);
  if (!data?.user?.id) throw new Error("Account was not created.");
  return { email, password };
}

const gstinPattern = /^[0-9]{2}[A-Z0-9]{10}[0-9A-Z]Z[0-9A-Z]$/;
const clientColumns = "id,name,email,phone,company,billing_address,gstin,notes,user_id,created_at,updated_at";

function optionalText(value, max, label) {
  const text = String(value ?? "").trim();
  if (text.length > max) throw badRequest(`${label} must be ${max} characters or fewer.`);
  return text || null;
}

function validateClient(input = {}) {
  const name = String(input.name || "").trim();
  const email = String(input.email || "").trim().toLowerCase();
  const phone = String(input.phone || "").trim() || null;
  if (!name || name.length > 150) throw badRequest("Enter the client's name (up to 150 characters).");
  if (!emailPattern.test(email)) throw badRequest("Enter a valid client email address.");
  if (phone && !phonePattern.test(phone)) throw badRequest("Enter a valid client phone number, for example +91 98765 43210.");
  const gstin = optionalText(input.gstin, 15, "GSTIN")?.toUpperCase() || null;
  if (gstin && !gstinPattern.test(gstin)) throw badRequest("Enter a valid 15-character GSTIN, or leave it blank.");
  return {
    name, email, phone, gstin,
    company: optionalText(input.company, 150, "Company"),
    billing_address: optionalText(input.billingAddress, 500, "Billing address"),
    notes: optionalText(input.notes, 1000, "Notes"),
  };
}

async function loadClient(id) {
  if (!uuidPattern.test(String(id || ""))) throw badRequest("Choose a valid client.");
  const { data, error } = await supabase.from("consulting_clients").select(clientColumns).eq("id", id).maybeSingle();
  if (error) throw error;
  if (!data) throw badRequest("Client not found.", 404);
  return data;
}

async function findClientIdByEmail(email) {
  const { data, error } = await supabase.from("consulting_clients").select("id").eq("email", email).maybeSingle();
  if (error) throw error;
  return data?.id || null;
}

// An agreement typed in by hand (or from an older admin page) still gets a
// client account, so it shows on the Clients tab.
async function addClientFromAgreement(agreement, adminUserId) {
  const { data, error } = await supabase.from("consulting_clients").insert({
    name: agreement.client_name, email: agreement.client_email, phone: agreement.client_phone, created_by: adminUserId,
  }).select("id").single();
  if (error?.code === "23505") return findClientIdByEmail(agreement.client_email);
  if (error) throw error;
  return data.id;
}

async function listClients() {
  const { data, error } = await supabase.from("consulting_clients").select(clientColumns).order("name", { ascending: true });
  if (error) throw error;
  return data || [];
}

async function createClient(input = {}, adminUserId) {
  const createLogin = input.createLogin !== false && input.createLogin !== "false";
  if (!String(input.phone || "").trim() && createLogin) {
    // Login only, as the earlier admin page sends it. The client account is
    // saved when their agreement is set up with a phone number.
    return { client: null, credentials: await provisionClient({ name: input.name, email: input.email, password: input.password }) };
  }
  const payload = { ...validateClient(input), created_by: adminUserId };
  if (!payload.phone) throw badRequest("Enter the client's phone number, for example +91 98765 43210.");
  const { data: client, error } = await supabase.from("consulting_clients").insert(payload).select(clientColumns).single();
  if (error) {
    if (error.code === "23505") throw badRequest("A client with this email already exists. Edit that client instead.", 409);
    throw error;
  }
  await supabase.from("consulting_agreements").update({ client_id: client.id }).eq("client_email", client.email).is("client_id", null);
  if (!createLogin) return { client, credentials: null };
  try {
    return { client, credentials: await provisionClient({ name: client.name, email: client.email, password: input.password }) };
  } catch (loginError) {
    return { client, credentials: null, loginError: loginError.message };
  }
}

async function updateClient(id, input = {}) {
  const current = await loadClient(id);
  const payload = validateClient({ ...input, email: current.email });
  const { data: client, error } = await supabase.from("consulting_clients").update(payload).eq("id", id).select(clientColumns).single();
  if (error) throw error;
  // Keep open agreements' contact details in step for future invoices and emails.
  const { error: syncError } = await supabase.from("consulting_agreements")
    .update({ client_name: client.name, client_phone: client.phone })
    .eq("client_id", id).is("deleted_at", null).eq("status", "active");
  if (syncError) throw syncError;
  return client;
}

async function findClientAuthUser(email, linkedId) {
  if (linkedId) {
    const { data, error } = await supabase.auth.admin.getUserById(linkedId);
    if (error) throw error;
    if (data.user?.email?.toLowerCase() === email) return data.user;
  }
  const perPage = 100;
  for (let page = 1; ; page++) {
    const { data, error } = await supabase.auth.admin.listUsers({ page, perPage });
    if (error) throw error;
    const user = data.users.find(candidate => candidate.email?.toLowerCase() === email);
    if (user || data.users.length < perPage) return user;
  }
}

async function resetClientPassword(input = {}, adminId) {
  const email = String(input.email || "").trim().toLowerCase();
  if (!emailPattern.test(email)) throw badRequest("Enter a valid client email address.");
  const { data: agreement, error } = await supabase.from("consulting_agreements")
    .select("client_name,client_user_id").eq("client_email", email).is("deleted_at", null).order("created_at", { ascending: false }).limit(1).maybeSingle();
  if (error) throw error;
  const user = await findClientAuthUser(email, agreement?.client_user_id);
  if (!user || (!agreement && user.app_metadata?.consulting_client !== true)) {
    throw badRequest("No consulting login found for this email. Check the email or create a client login first.", 404);
  }
  const { data: profile, error: profileError } = await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle();
  if (profileError) throw profileError;
  if (user.id === adminId || profile?.role === "admin") throw badRequest("Administrator passwords cannot be reset here.", 403);
  const password = clientPassword(input.password, String(agreement?.client_name || user.user_metadata?.full_name || "Client"));
  const { error: updateError } = await supabase.auth.admin.updateUserById(user.id, { password });
  if (updateError?.code === "weak_password") throw badRequest("This password does not meet the website’s password requirements. Choose another or generate one.");
  if (updateError) throw updateError;
  return { email, password };
}

async function deleteAgreement(agreementId, invoiceIds) {
  if (!uuidPattern.test(agreementId) || !Array.isArray(invoiceIds) || invoiceIds.some(id => !uuidPattern.test(id))) {
    throw badRequest("Select an agreement and confirm its invoices.");
  }
  const { data, error } = await supabase.from("consulting_agreements")
    .select("id,consulting_invoices(id,status,payment_gateway,razorpay_order_id,razorpay_invoice_id,razorpay_payment_id,checkout_claimed_at)")
    .eq("id", agreementId).is("deleted_at", null).maybeSingle();
  if (error) throw error;
  if (!data) throw badRequest("Agreement not found.", 404);
  const invoices = data.consulting_invoices;
  const confirmed = new Set(invoiceIds);
  if (invoices.length !== confirmed.size || invoices.some(invoice => !confirmed.has(invoice.id))) {
    throw badRequest("The invoice list changed. Refresh and review the agreement again.", 409);
  }
  const orderIds = [];
  for (const invoice of invoices) {
    if (invoice.status === "paid" || invoice.razorpay_payment_id) throw badRequest("This agreement has a payment on record and cannot be deleted.", 409);
    if (invoice.status === "processing" || invoice.checkout_claimed_at) throw badRequest("Checkout is in progress. Refresh and try again later.", 409);
    if (invoice.status === "issued" && (invoice.payment_gateway === "hosted_invoice" || invoice.razorpay_invoice_id)) {
      throw badRequest("Cancel the hosted invoice in Razorpay and wait for its status to update first.", 409);
    }
    if (!invoice.razorpay_order_id) continue;
    const gateway = getCheckoutGateway(invoice.payment_gateway);
    let order, payments;
    try {
      order = await gateway.razorpay.orders.fetch(invoice.razorpay_order_id);
      payments = await gateway.razorpay.orders.fetchPayments(invoice.razorpay_order_id);
    } catch {
      throw badRequest("Unable to verify the Razorpay order. Please retry later.", 409);
    }
    if (order?.id !== invoice.razorpay_order_id || !["created", "attempted"].includes(order.status) ||
        Number(order.amount_paid) !== 0 || !Array.isArray(payments?.items) ||
        payments.items.some(payment => payment.status !== "failed")) {
      throw badRequest("Razorpay shows a payment or a pending attempt. Review the order before deleting.", 409);
    }
    orderIds.push(order.id);
  }
  const result = await supabase.rpc("delete_consulting_agreement", {
    p_agreement_id: agreementId, p_invoice_ids: invoiceIds, p_order_ids: orderIds,
  });
  if (result.error?.code === "PT409") throw badRequest(result.error.message, 409);
  if (result.error?.code === "PT404") throw badRequest("Agreement not found.", 404);
  if (result.error) throw result.error;
  return { cancelledInvoices: result.data };
}

async function listAgreements() {
  const { data, error } = await supabase.from("consulting_agreements")
    .select("*,consulting_invoices(*),consulting_clients(company,billing_address,gstin)")
    .is("deleted_at", null)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data || []).map(normalizeAgreement);
}

function normalizeAgreement(agreement) {
  const invoices = (agreement.consulting_invoices || agreement.invoices || []).slice().sort((a, b) => a.cycle_number - b.cycle_number);
  const { consulting_invoices, consulting_clients, ...rest } = agreement;
  const client = consulting_clients || {};
  return {
    ...rest,
    client_company: client.company || null, client_billing_address: client.billing_address || null, client_gstin: client.gstin || null,
    invoices: invoices.map(currentInvoiceLink),
  };
}

async function linkClientAgreements(user) {
  if (!user?.id || user.is_anonymous || !user.email_confirmed_at || !emailPattern.test(String(user.email || ""))) return;
  const email = user.email.trim().toLowerCase();
  const { data: unlinked, error } = await supabase.from("consulting_agreements")
    .select("id").is("client_user_id", null).is("deleted_at", null).eq("client_email", email);
  if (error) throw error;
  if (!unlinked?.length) return;
  const ids = unlinked.map((item) => item.id);
  const { error: updateError } = await supabase.from("consulting_agreements")
    .update({ client_user_id: user.id }).in("id", ids).is("client_user_id", null).is("deleted_at", null);
  if (updateError) throw updateError;
}

async function getClientPortal(user) {
  if (!user?.email_confirmed_at || user.is_anonymous) throw badRequest("A confirmed client email is required.", 403);
  await linkClientAgreements(user);
  const { data, error } = await supabase.from("consulting_agreements")
    .select("*,consulting_invoices(*),consulting_clients(company,billing_address,gstin)")
    .is("deleted_at", null)
    .eq("client_user_id", user.id)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data || []).map(normalizeAgreement).map(({ created_by, ...agreement }) => ({
    ...agreement,
    invoices: agreement.invoices.map(({ last_email_error, last_processing_error, inr_exchange_rate, inr_exchange_rate_date, inr_exchange_rate_source, ...invoice }) => invoice),
  }));
}

async function loadInvoice(id) {
  if (!uuidPattern.test(String(id || ""))) throw Object.assign(new Error("Invalid consulting invoice."), { status: 400 });
  const { data, error } = await supabase.from("consulting_invoices")
    .select("*,consulting_agreements(*)").eq("id", id).single();
  if (error || !data?.consulting_agreements) throw Object.assign(new Error("Consulting invoice not found."), { status: 404 });
  return data;
}

async function createRazorpayInvoice(invoice) {
  const agreement = invoice.consulting_agreements;
  const receipt = `consult_${invoice.id.replace(/-/g, "").slice(0, 24)}`;
  const existing = await razorpay.invoices.all({ receipt });
  const matches = (existing?.items || []).filter(item => item.receipt === receipt);
  if (matches.length > 1) throw new Error("Multiple Razorpay invoices match this receipt. Review in Razorpay before retrying.");
  const provider = matches[0] || await razorpay.invoices.create({
    type: "invoice",
    receipt,
    description: `${agreement.service_description} (${invoice.service_period_start} to ${invoice.service_period_end})`,
    partial_payment: false,
    customer: {
      name: agreement.client_name,
      contact: agreement.client_phone,
      email: agreement.client_email,
    },
    line_items: [{
      name: "Consultancy Services",
      description: invoice.billable_hours != null
        ? `${agreement.service_description} · ${invoice.billable_hours} hours at ${invoice.currency} ${(Number(invoice.hourly_rate_paise) / 100).toFixed(2)}/hour`
        : agreement.service_description,
      amount: Number(invoice.amount_paise),
      currency: invoice.currency,
      quantity: 1,
    }],
    sms_notify: false,
    email_notify: false,
    currency: invoice.currency,
    expire_by: endOfDueDateSeconds(invoice.due_date),
    notes: { agreement_id: agreement.id, consulting_invoice_id: invoice.id, cycle: String(invoice.cycle_number), gst: "not_applicable" },
  });
  if (!provider?.id || provider.status !== "issued" || !provider.short_url ||
      Number(provider.amount) !== Number(invoice.amount_paise) || provider.currency !== invoice.currency ||
      provider.receipt !== receipt || !/^https:\/\//.test(provider.short_url)) {
    throw new Error("Razorpay did not return a matching issued invoice.");
  }
  const { data, error } = await supabase.from("consulting_invoices").update({
    status: "issued",
    razorpay_invoice_id: provider.id,
    razorpay_invoice_number: provider.invoice_number || null,
    razorpay_order_id: provider.order_id || null,
    payment_url: provider.short_url,
    provider_status: provider.status,
    issued_at: provider.issued_at ? new Date(provider.issued_at * 1000).toISOString() : new Date().toISOString(),
    last_processing_error: null,
  }).eq("id", invoice.id).eq("status", "processing").select("*,consulting_agreements(*)").single();
  if (error) throw error;
  return data;
}

async function claimAndIssueInvoice(invoice) {
  if (invoice.status !== "scheduled") return loadInvoice(invoice.id);
  const { data: claimed, error } = await supabase.from("consulting_invoices")
    .update({ status: "processing", last_processing_error: null })
    .eq("id", invoice.id).eq("status", "scheduled").select("*,consulting_agreements(*)").maybeSingle();
  if (error) throw error;
  if (!claimed) return loadInvoice(invoice.id);
  try {
    if (["checkout_live", "checkout_test"].includes(claimed.payment_gateway)) {
      const paymentUrl = portalLink(claimed.id);
      const { data, error: issueError } = await supabase.from("consulting_invoices").update({
        status: "issued",
        razorpay_invoice_number: claimed.razorpay_invoice_number || "CS-" + claimed.id.replace(/-/g, "").toUpperCase(),
        payment_url: paymentUrl,
        provider_status: "awaiting_checkout",
        issued_at: new Date().toISOString(),
        last_processing_error: null,
      }).eq("id", claimed.id).eq("status", "processing").select("*,consulting_agreements(*)").single();
      if (issueError) throw issueError;
      return data;
    }
    return await createRazorpayInvoice(claimed);
  } catch (error) {
    await supabase.from("consulting_invoices").update({ status: "scheduled", last_processing_error: error.message }).eq("id", invoice.id).eq("status", "processing");
    throw error;
  }
}

async function sendReminder(invoiceId, { force = false } = {}) {
  let invoice = await loadInvoice(invoiceId);
  if (["paid", "expired", "cancelled"].includes(invoice.status)) throw Object.assign(new Error("This invoice can no longer receive a payment reminder."), { status: 409 });
  if (invoice.reminder_sent_at && !force) return invoice;
  invoice = await claimAndIssueInvoice(invoice);
  if (!invoice.payment_url || invoice.status !== "issued") throw new Error("The consulting invoice is not ready to send.");
  try {
    await sendConsultingInvoiceReminder({ agreement: invoice.consulting_agreements, invoice: currentInvoiceLink(invoice) });
    const { data, error } = await supabase.from("consulting_invoices").update({
      reminder_sent_at: new Date().toISOString(), last_email_error: null,
    }).eq("id", invoice.id).select("*,consulting_agreements(*)").single();
    if (error) throw error;
    return data;
  } catch (error) {
    await supabase.from("consulting_invoices").update({ last_email_error: error.message }).eq("id", invoice.id);
    throw error;
  }
}

async function processDueReminders(now = new Date()) {
  const today = todayInIndia(now);
  const { data, error } = await supabase.from("consulting_invoices")
    .select("id,status").lte("reminder_date", today).in("status", ["scheduled", "issued"])
    .is("reminder_sent_at", null).order("reminder_date", { ascending: true }).limit(50);
  if (error) throw error;
  const results = [];
  for (const invoice of data || []) {
    try {
      await sendReminder(invoice.id);
      results.push({ id: invoice.id, sent: true });
    } catch (sendError) {
      console.error("Consulting reminder failed:", invoice.id, sendError.code || sendError.message);
      results.push({ id: invoice.id, sent: false });
    }
  }
  return results;
}

function providerInvoiceMatches(local, provider) {
  return provider?.id === local.razorpay_invoice_id && provider.status === "paid" &&
    Number(provider.amount) === Number(local.amount_paise) && provider.currency === local.currency &&
    Number(provider.amount_due) === 0;
}

async function recordWebhookEvent(eventId, eventType) {
  if (!eventId) return true;
  const { error } = await supabase.from("consulting_webhook_events").insert({ event_id: eventId, event_type: eventType });
  if (!error) return true;
  if (error.code === "23505") return false;
  throw error;
}

async function processInvoiceWebhook(event, eventId) {
  if (!["invoice.paid", "invoice.expired", "invoice.cancelled"].includes(event.event)) return false;
  const payload = event.payload?.invoice?.entity;
  if (!payload?.id) return true;
  const { data: local, error } = await supabase.from("consulting_invoices")
    .select("*,consulting_agreements(*)").eq("razorpay_invoice_id", payload.id).maybeSingle();
  if (error) throw error;
  if (!local) return true;
  if (event.event === "invoice.paid") {
    const provider = await razorpay.invoices.fetch(payload.id);
    if (!providerInvoiceMatches(local, provider)) throw Object.assign(new Error("Paid invoice does not match the consulting agreement."), { status: 409 });
    if (!(await recordWebhookEvent(eventId, event.event))) return true;
    const paidAt = provider.paid_at ? new Date(provider.paid_at * 1000).toISOString() : new Date().toISOString();
    const { data: paid, error: updateError } = await supabase.from("consulting_invoices").update({
      status: "paid", provider_status: provider.status, razorpay_payment_id: provider.payment_id || null, paid_at: paidAt,
    }).eq("id", local.id).select("*,consulting_agreements(*)").single();
    if (updateError) throw updateError;
    if (!paid.receipt_sent_at) {
      try {
        await sendConsultingPaymentReceipt({ agreement: paid.consulting_agreements, invoice: paid });
        await supabase.from("consulting_invoices").update({ receipt_sent_at: new Date().toISOString(), last_email_error: null }).eq("id", paid.id);
      } catch (emailError) {
        await supabase.from("consulting_invoices").update({ last_email_error: emailError.message }).eq("id", paid.id);
        console.error("Consulting receipt email failed:", paid.id, emailError.code || emailError.message);
      }
    }
  } else {
    if (!(await recordWebhookEvent(eventId, event.event))) return true;
    const status = event.event === "invoice.expired" ? "expired" : "cancelled";
    await supabase.from("consulting_invoices").update({ status, provider_status: payload.status || status }).eq("id", local.id).neq("status", "paid");
  }
  return true;
}

module.exports = {
  addDays,
  addMonths,
  createAgreement,
  deleteAgreement,
  getClientPortal,
  listAgreements,
  processDueReminders,
  processInvoiceWebhook,
  sendReminder,
  todayInIndia,
  validateAgreement,
  validateEngagement,
  buildReleasedInvoice,
  releaseInvoice,
  provisionClient,
  resetClientPassword,
  getInrExchangeRate,
  validateClient,
  validateAutomation,
  automaticInvoiceFor,
  generateAutomaticInvoices,
  listClients,
  createClient,
  updateClient,
};
