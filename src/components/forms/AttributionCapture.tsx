"use client";

import { useEffect } from "react";

export const ATTRIBUTION_KEY = "lh-attribution-v1";

/**
 * Remembers where a visitor came from (UTM tags, Google Ads click ID, first page,
 * referrer) for the session, so every lead records its real source, even if the
 * visitor browses several pages before enquiring. First touch wins; a new
 * campaign click (gclid or utm_source) replaces it.
 */
export function AttributionCapture() {
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const incoming: Record<string, string> = {};
      for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid"]) {
        const v = params.get(key);
        if (v) incoming[key] = v.slice(0, 200);
      }
      const stored = sessionStorage.getItem(ATTRIBUTION_KEY);
      const isNewCampaign = Boolean(incoming.gclid || incoming.utm_source);
      if (!stored || isNewCampaign) {
        const ref = document.referrer && !document.referrer.startsWith(window.location.origin) ? document.referrer : "";
        sessionStorage.setItem(
          ATTRIBUTION_KEY,
          JSON.stringify({ ...incoming, landing_page: window.location.pathname, referrer: ref.slice(0, 200) }),
        );
      }
    } catch {
      /* private mode or storage disabled */
    }
  }, []);
  return null;
}
