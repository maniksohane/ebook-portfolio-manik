"use client";

import { useRef, useState } from "react";
import { CreditCard } from "lucide-react";
import { createConsultingPaymentOrder, verifyConsultingPayment } from "../lib/api";

const checkoutScript = "https://checkout.razorpay.com/v1/checkout.js";
let loadingScript;

function loadCheckout() {
  if (window.Razorpay) return Promise.resolve();
  if (loadingScript) return loadingScript;
  loadingScript = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    const finish = (error) => {
      clearTimeout(timeout);
      script.onload = null;
      script.onerror = null;
      if (error) {
        script.remove();
        reject(error);
      } else resolve();
    };
    const timeout = setTimeout(() => finish(new Error("Checkout took too long to load. Please try again.")), 15000);
    script.src = checkoutScript;
    script.async = true;
    script.onload = () => finish(window.Razorpay ? null : new Error("Could not load Razorpay Checkout."));
    script.onerror = () => finish(new Error("Could not load Razorpay Checkout."));
    document.body.appendChild(script);
  }).finally(() => { loadingScript = null; });
  return loadingScript;
}

export default function ConsultingCheckout({ invoice, agreement, accessToken, onPaid }) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const opening = useRef(false);
  const verifying = useRef(false);

  async function pay() {
    if (opening.current || verifying.current) return;
    opening.current = true;
    setBusy(true);
    setMessage("");
    const finish = () => { opening.current = false; verifying.current = false; setBusy(false); };
    try {
      await loadCheckout();
      const order = await createConsultingPaymentOrder(accessToken, invoice.id);
      if (order.alreadyPaid) {
        finish();
        onPaid();
        return;
      }
      if (!order.order_id || !/^rzp_(test|live)_[A-Za-z0-9]+$/.test(order.key_id || "")) throw new Error("Checkout configuration is incomplete.");
      const checkout = new window.Razorpay({
        key: order.key_id,
        order_id: order.order_id,
        amount: order.amount,
        currency: order.currency,
        name: "Consultancy Services",
        description: `${order.test ? "TEST — " : ""}Consulting invoice ${invoice.razorpay_invoice_number || ""}`,
        prefill: { name: agreement.client_name, email: agreement.client_email, contact: agreement.client_phone },
        theme: { color: "#df1534" },
        handler: async (response) => {
          verifying.current = true;
          setMessage("Confirming payment securely…");
          try {
            await verifyConsultingPayment(accessToken, {
              invoiceId: invoice.id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });
            onPaid();
          } catch (error) {
            setMessage(error.message + " Refresh the invoice or retry checkout to confirm the same order.");
          } finally { finish(); }
        },
        modal: {
          ondismiss: () => {
            if (!verifying.current) finish();
          },
        },
      });
      checkout.on("payment.failed", () => {
        setMessage("Payment failed. Please try again in Razorpay or close the checkout and retry.");
      });
      checkout.open();
    } catch (error) {
      setMessage(error.message || "Unable to start consulting payment. Please try again.");
      finish();
    }
  }

  return (
    <div className="flex max-w-sm flex-col items-end gap-2">
      <button type="button" disabled={busy} onClick={pay} className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-600 disabled:cursor-wait disabled:opacity-60">
        <CreditCard size={17} aria-hidden="true" /> {busy ? "Please wait…" : invoice.payment_gateway === "checkout_test" ? "Test payment" : "Pay securely"}
      </button>
      {message && <p role="status" className="text-sm text-right text-muted">{message}</p>}
    </div>
  );
}
