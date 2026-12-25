export type ContactChannel = "whatsapp" | "telephone" | "email";

export type AnalyticsEventName =
  | "contact_click"
  | "product_enquiry"
  | "quote_request"
  | "enquiry_submission_success"
  | "email_enquiry_provider_accepted"
  | "email_enquiry_failure"
  | "contextual_whatsapp_handoff"
  | "site_survey_request"
  | "tool_start"
  | "tool_complete"
  | "product_comparison"
  | "tool_landing_visit"
  | "recommendation_engagement"
  | "quote_builder_addition"
  | "quote_builder_completion"
  | "article_to_tool"
  | "article_to_product"
  | "article_to_service";

export type AnalyticsParameters = Record<string, string | number | boolean | undefined>;

/** Push a deliberately non-PII event. Never pass contact details, free text or map pins. */
export function trackEvent(name: AnalyticsEventName, parameters: AnalyticsParameters = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  const cleanParameters = Object.fromEntries(
    Object.entries(parameters).filter(([, value]) => value !== undefined),
  );
  window.dataLayer.push(["event", name, cleanParameters]);
}

export function trackPageView(path: string, title: string) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push([
    "event",
    "page_view",
    { page_path: path, page_title: title, page_location: window.location.href },
  ]);
}

export function contactChannelForHref(href: string): ContactChannel | null {
  const normalized = href.toLowerCase();
  if (normalized.startsWith("tel:")) return "telephone";
  if (normalized.startsWith("mailto:")) return "email";
  if (normalized.includes("wa.me/") || normalized.includes("whatsapp.com/")) return "whatsapp";
  return null;
}
