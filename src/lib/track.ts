// Conversion tracking hooks. Pushes to the GTM/GA4 dataLayer when present; no-op otherwise.
type TrackEvent =
  | "lead_form_submit"
  | "whatsapp_click"
  | "phone_click"
  | "email_click"
  | "demo_request"
  | "consultation_booking";

export function track(event: TrackEvent, params: Record<string, string> = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer ?? [];
  w.dataLayer.push({ event, ...params });
}
