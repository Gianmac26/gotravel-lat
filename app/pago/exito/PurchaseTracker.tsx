"use client";

import { useEffect } from "react";

/** `purchase` con el número de orden real. Se dispara una sola vez por orden (aunque recarguen). */
export default function PurchaseTracker({ orderId, plan, total }: { orderId: string; plan: string; total: number }) {
  useEffect(() => {
    const key = `purchase_${orderId}`;
    try {
      if (localStorage.getItem(key)) return;
      localStorage.setItem(key, "1");
    } catch {
      /* sin storage: se dispara igual */
    }
    const payload = {
      transaction_id: orderId,
      currency: "PEN",
      value: total,
      items: [{ item_id: plan, item_name: plan, price: total, quantity: 1 }],
    };
    try {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: "purchase_complete", plan, value: total, transaction_id: orderId });
      window.gtag?.("event", "purchase", payload);
      window.fbq?.("track", "Purchase", { currency: "PEN", value: total, content_name: plan }, { eventID: orderId });
    } catch {
      /* la analítica nunca debe romper la página */
    }
  }, [orderId, plan, total]);
  return null;
}
