"use client";

declare global {
  interface Window {
    gtag?: (
      command: "event" | "config" | "js",
      targetOrName: string | Date,
      params?: Record<string, string | number | boolean>
    ) => void;
    dataLayer?: unknown[];
  }
}

export function trackEvent(
  eventName: "book_appointment_click" | "booking_form_submit" | "phone_call_click",
  params: Record<string, string | number | boolean> = {}
) {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
}
