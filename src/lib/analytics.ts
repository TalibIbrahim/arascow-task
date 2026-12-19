/**
 * Google Analytics 4 with Google Consent Mode v2 ("basic" implementation).
 *
 * - Nothing from Google loads until the visitor makes a choice.
 * - The choice is stored locally (no cookie) and can be changed from the footer.
 * - Events are only queued when analytics consent is granted.
 *
 * GA is enabled by setting NEXT_PUBLIC_GA_ID (e.g. G-XXXXXXX) in Vercel.
 */

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "";
export const CONSENT_KEY = "lh-consent-v1";
export const CONSENT_EVENT = "lh:open-consent";

export type ConsentChoice = { analytics: boolean; ads: boolean; at: string };

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

export function readConsent(): ConsentChoice | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    return raw ? (JSON.parse(raw) as ConsentChoice) : null;
  } catch {
    return null;
  }
}

export function saveConsent(choice: Omit<ConsentChoice, "at">): ConsentChoice {
  const full = { ...choice, at: new Date().toISOString() };
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(full));
  } catch {
    /* storage blocked: the choice still applies for this page view */
  }
  return full;
}

function ensureGtag(): Gtag {
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function gtag() {
      // gtag.js expects the arguments object itself
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
  }
  return window.gtag;
}

function consentState(choice: ConsentChoice) {
  return {
    analytics_storage: choice.analytics ? "granted" : "denied",
    ad_storage: choice.ads ? "granted" : "denied",
    ad_user_data: choice.ads ? "granted" : "denied",
    ad_personalization: choice.ads ? "granted" : "denied",
  } as const;
}

let loaded = false;

/** Loads gtag.js once, after consent, with Consent Mode v2 signals set first. */
export function applyConsent(choice: ConsentChoice) {
  if (!GA_ID) return;
  const gtag = ensureGtag();
  if (!loaded) {
    gtag("consent", "default", {
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
  }
  gtag("consent", "update", consentState(choice));

  if (!loaded && (choice.analytics || choice.ads)) {
    loaded = true;
    gtag("js", new Date());
    gtag("config", GA_ID, { anonymize_ip: true });
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
    document.head.appendChild(s);
  }
}

/** Sends a GA4 event if (and only if) analytics consent was given. */
export function track(event: string, params: Record<string, string | number | undefined> = {}) {
  if (typeof window === "undefined" || !GA_ID) return;
  const choice = readConsent();
  if (!choice?.analytics) return;
  ensureGtag()("event", event, params);
}
