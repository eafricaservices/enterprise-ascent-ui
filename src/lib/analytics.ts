/**
 * Thin wrapper around the Meta Pixel (`fbq`, defined in index.html).
 * Calls are safe even if the pixel is blocked or hasn't finished loading:
 * the queue created in index.html holds them until the library arrives.
 */
type Fbq = (command: "track" | "trackCustom", event: string, params?: Record<string, unknown>) => void;

function fbq(): Fbq | undefined {
  return (window as unknown as { fbq?: Fbq }).fbq;
}

/** Send a standard Meta event, e.g. "InitiateCheckout" or "Purchase". */
export function trackEvent(event: string, params?: Record<string, unknown>) {
  fbq()?.("track", event, params);
}

/** Send a custom (non-standard) Meta event, e.g. "PaymentFailed". */
export function trackCustomEvent(event: string, params?: Record<string, unknown>) {
  fbq()?.("trackCustom", event, params);
}

/** A visitor became a lead (sent the contact form, applied to the talent pool, etc.). */
export function trackLead(source: "contact_form" | "talent_application") {
  fbq()?.("track", "Lead", { content_name: source });
}
