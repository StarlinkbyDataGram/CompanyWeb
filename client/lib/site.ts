/** Central site identity for SEO, schema, NAP, and llms.txt alignment. Override with VITE_SITE_URL in env. */
export const SITE_URL = (import.meta.env.VITE_SITE_URL ?? "https://www.datagram.ng").replace(/\/$/, "");

export const BRAND_NAME = "DataGram";
export const LEGAL_BUSINESS_NAME = "Starlink Sales & Installation Activation by DataGram";
// JPEG is the safest common denominator for Facebook, LinkedIn, X and WhatsApp preview fetchers.
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/hero-enterprise-marine-hub.jpg`;

export const DEFAULT_DESCRIPTION =
  "DataGram is a professional Starlink installer in Nigeria providing hardware sales, enterprise WiFi, field installation, and technical support. Request a site survey.";

export const BUSINESS_PHONE_E164 = "+2349060976424";
export const BUSINESS_PHONE_DISPLAY = "+234 906 097 6424";
export const BUSINESS_EMAIL = "info@datagram.ng";
export const WHATSAPP_URL = "https://wa.me/2349060976424";

export function whatsappUrl(message: string) {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}

/** Country-only for schema — no published street address */
export const BUSINESS_ADDRESS_COUNTRY = "NG" as const;

export const SAME_AS = ["https://www.instagram.com/starlink_by_datagram/"] as const;

export const BUSINESS_ADDRESS = {
  streetAddress: "1 SARS Rd, opposite Beverly Plaza",
  addressLocality: "Port Harcourt",
  addressRegion: "Rivers",
  postalCode: "500272",
  addressCountry: "NG",
} as const;
