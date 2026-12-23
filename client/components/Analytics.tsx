import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { contactChannelForHref, trackEvent, trackPageView } from "@/lib/analytics";

const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID;
const GSC_TOKEN = import.meta.env.VITE_GSC_VERIFICATION;
const BING_TOKEN = import.meta.env.VITE_BING_SITE_VERIFICATION;

export default function Analytics() {
  const location = useLocation();

  useEffect(() => {
    if (typeof document === "undefined") return;
    if (GSC_TOKEN) {
      upsertMeta("google-site-verification", GSC_TOKEN);
    }
    if (GA_ID) {
      injectGaTag(GA_ID);
    }
    if (BING_TOKEN) {
      upsertMeta("msvalidate.01", BING_TOKEN);
    }
  }, []);

  useEffect(() => {
    if (!GA_ID) return;
    trackPageView(`${location.pathname}${location.search}`, document.title);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
      if (!target) return;
      const channel = contactChannelForHref(target.href);
      if (!channel) return;
      trackEvent("contact_click", {
        channel,
        placement: target.dataset.analyticsPlacement || window.location.pathname,
        product_id: target.dataset.productId,
      });
      if (target.dataset.productId) {
        trackEvent("product_enquiry", {
          channel,
          product_id: target.dataset.productId,
          placement: target.dataset.analyticsPlacement || window.location.pathname,
        });
      }
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}

function upsertMeta(name: string, content: string) {
  const selector = `meta[name="${name}"]`;
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement("meta");
    tag.name = name;
    document.head.appendChild(tag);
  }
  tag.content = content;
}

function injectGaTag(measurementId: string) {
  if (document.getElementById("ga-measurement")) return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(["js", new Date()]);
  window.dataLayer.push(["config", measurementId, { send_page_view: false }]);

  const script = document.createElement("script");
  script.id = "ga-measurement";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script);

}

declare global {
  interface Window {
    dataLayer: unknown[][];
  }
}
