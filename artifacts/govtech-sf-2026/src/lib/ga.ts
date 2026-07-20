// Lightweight GA4 (gtag.js) loader + event helper.
// Loads only when VITE_GA_MEASUREMENT_ID is set; no-ops otherwise.

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

const MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;

export function initGA(): void {
  if (!MEASUREMENT_ID || typeof window === "undefined") return;
  if (document.getElementById("ga-gtag")) return;

  const script = document.createElement("script");
  script.id = "ga-gtag";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(MEASUREMENT_ID)}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer.push(args);
  };
  window.gtag("js", new Date());
  // SPA page views are sent manually via trackPageView — disable the automatic one.
  window.gtag("config", MEASUREMENT_ID, { send_page_view: false });
}

export function trackPageView(path: string): void {
  if (!MEASUREMENT_ID || typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", "page_view", { page_path: path });
}

type KeyEvent =
  | "registration_click"
  | "sponsor_inquiry"
  | "newsletter_signup"
  | "contact_submission";

export function trackEvent(name: KeyEvent, params?: Record<string, string>): void {
  if (!MEASUREMENT_ID || typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", name, params ?? {});
}
