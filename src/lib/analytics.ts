/**
 * GA4 events. GA4 loads only after cookie consent (ConsentAndAnalytics), so before consent
 * window.gtag does not exist and these calls do nothing. Never send personal data
 * (names, emails, phone numbers, message text) as event parameters.
 */
type Gtag = (command: "event", name: string, params?: Record<string, string | number>) => void;

export function trackEvent(name: string, params?: Record<string, string | number>) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof gtag === "function") gtag("event", name, params);
}

/** A completed lead form. form_name: quote | project | contact. Mark generate_lead as a key event in GA4. */
export function trackLead(formName: "quote" | "project" | "contact") {
  trackEvent("generate_lead", { form_name: formName, page_path: window.location.pathname });
}
