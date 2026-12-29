export const ANALYTICS_EVENTS = [
  "page_view",
  "hero_view",
  "hero_cta_click",
  "category_view",
  "category_click",
  "product_list_view",
  "product_card_click",
  "product_view",
  "product_image_change",
  "product_color_select",
  "product_size_select",
  "filter_apply",
  "filter_clear",
  "sort_change",
  "search_open",
  "search_query",
  "search_result_click",
  "wishlist_add",
  "wishlist_remove",
  "find_store_click",
  "notify_interest",
  "campaign_view",
  "campaign_click",
  "newsletter_submit",
  "web-vital",
] as const;

export type AnalyticsEvent = (typeof ANALYTICS_EVENTS)[number];

const CONSENT_KEY = "savera-consent";

export function getConsent(): "granted" | "denied" | null {
  if (typeof window === "undefined") return null;
  const v = window.localStorage.getItem(CONSENT_KEY);
  if (v === "granted" || v === "denied") return v;
  return null;
}

export function setConsent(value: "granted" | "denied") {
  window.localStorage.setItem(CONSENT_KEY, value);
  if (value === "granted") loadGa();
}

function gaId() {
  return process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
}

function loadGa() {
  const id = gaId();
  if (!id || typeof window === "undefined") return;
  if (document.getElementById("ga-gtag")) return;
  const s = document.createElement("script");
  s.id = "ga-gtag";
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = (...args: unknown[]) => {
    window.dataLayer.push(args);
  };
  window.gtag("js", new Date());
  window.gtag("config", id, { anonymize_ip: true });
}

export function track(event: AnalyticsEvent | string, props?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  if (getConsent() !== "granted") return;
  const id = gaId();
  if (id && window.gtag) {
    window.gtag("event", event, props);
  }
}

export function initAnalytics() {
  if (getConsent() === "granted") loadGa();
}

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}
