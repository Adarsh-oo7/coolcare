"use client";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export type ConversionAction = "whatsapp_click" | "phone_click" | "booking_submit";

export function trackConversion(
  action: ConversionAction,
  params?: {
    label?: string;
    service?: string;
    location?: string;
  }
) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }

  window.gtag("event", action, {
    event_category: "lead_generation",
    event_label: params?.label || action,
    service_type: params?.service,
    service_location: params?.location,
  });
}
