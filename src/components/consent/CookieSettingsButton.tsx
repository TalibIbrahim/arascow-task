"use client";

import { CONSENT_EVENT, GA_ID } from "@/lib/analytics";

/** Lets a visitor change their cookie choice at any time (a UK GDPR / PECR expectation). */
export function CookieSettingsButton({ className }: { className?: string }) {
  if (!GA_ID) return null;
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(CONSENT_EVENT))}>
      Cookie settings
    </button>
  );
}
