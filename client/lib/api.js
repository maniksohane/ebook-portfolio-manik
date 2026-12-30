import { requestJson } from "./apiTransport.mjs";
import { loadPublishedEbooks } from "./catalogue.mjs";

async function request(path, options = {}) {
  const { supabase } = await import("./supabase");
  const {
    data: { session },
  } = await supabase.auth.getSession();

  return requestJson(path, {
    ...options,
    headers: {
      ...(options.headers || {}),
      ...(session?.access_token
        ? { Authorization: `Bearer ${session.access_token}` }
        : {}),
    },
  });
}

export async function getEbooks(options) {
  const { supabase } = await import("./supabase");
  return loadPublishedEbooks(supabase, options);
}

export async function createRazorpayOrder(payload) {
  // Guest checkout does not require an authentication session.
  return requestJson("/api/payment/create-order", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
}

export async function getPurchases() {
  return request("/api/payment/purchases");
}

export async function getAdminEbooks() {
  return request("/api/admin/ebooks");
}

export async function createEbook(data) {
  return request("/api/admin/ebooks", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
}

export async function updateEbook(id, data) {
  return request(`/api/admin/ebooks/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
}

export async function createUploadUrl(data) {
  return request("/api/admin/uploads/signed-url", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
}

export async function deleteEbook(id) {
  return request(`/api/admin/ebooks/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}

export async function uploadCover(file) {
  return request(`/api/admin/covers?filename=${encodeURIComponent(file.name)}`, {
    method: "POST",
    headers: { "Content-Type": "application/octet-stream" },
    body: file,
  });
}

export async function importCover(path) {
  return request("/api/admin/covers/import", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ path }),
  });
}

export async function getConsultingPortal(accessToken, { signal } = {}) {
  return requestJson("/api/consulting/portal", {
    headers: { Authorization: `Bearer ${accessToken}` },
    signal,
  });
}

export async function getConsultingAgreements() {
  return request("/api/admin/consulting/agreements");
}

export async function getConsultingGatewaySettings() {
  return request("/api/admin/consulting/gateway");
}

export async function createConsultingPaymentOrder(accessToken, invoiceId) {
  return requestJson("/api/consulting/create-order", {
    method: "POST",
    headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
    body: JSON.stringify({ invoiceId }),
  });
}

export async function verifyConsultingPayment(accessToken, payload) {
  return requestJson("/api/consulting/verify-payment", {
    method: "POST",
    headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

export async function createConsultingAgreement(data) {
  return request("/api/admin/consulting/agreements", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export async function deleteConsultingAgreement(agreementId, invoiceIds) {
  return request(`/api/admin/consulting/agreements/${encodeURIComponent(agreementId)}`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ invoiceIds }),
  });
}

export async function createConsultingClient(data) {
  return request("/api/admin/consulting/clients", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export async function getConsultingClients() {
  return request("/api/admin/consulting/clients");
}

export async function updateConsultingClient(clientId, data) {
  return request(`/api/admin/consulting/clients/${encodeURIComponent(clientId)}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export async function resetConsultingClientPassword(data) {
  return request("/api/admin/consulting/clients/reset-password", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export async function releaseConsultingInvoice(agreementId, data) {
  return request(`/api/admin/consulting/agreements/${encodeURIComponent(agreementId)}/invoices`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export async function getConsultingExchangeRate(currency) {
  return request(`/api/admin/consulting/exchange-rate/${encodeURIComponent(currency)}`);
}

export async function resendConsultingReminder(invoiceId) {
  return request(`/api/admin/consulting/invoices/${encodeURIComponent(invoiceId)}/remind`, {
    method: "POST",
  });
}
