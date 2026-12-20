"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import { CONSENT_EVENT, GA_ID, applyConsent, readConsent, saveConsent, track } from "@/lib/analytics";
import styles from "./consent.module.css";

/**
 * Cookie banner + Consent Mode v2 wiring. Rendered once in the root layout.
 * Shown only when analytics is configured: with no GA_ID the site sets no
 * non-essential cookies, so there is nothing to ask consent for.
 */
export function ConsentManager() {
  const [open, setOpen] = useState(false);
  const [custom, setCustom] = useState(false);
  // Nothing is pre-ticked: under PECR and GDPR a ticked box is not consent
  const [analytics, setAnalytics] = useState(false);
  const [ads, setAds] = useState(false);
  const titleId = useId();

  useEffect(() => {
    if (!GA_ID) return;
    const existing = readConsent();
    let stopWaiting = () => {};
    if (existing) {
      applyConsent(existing);
    } else if (location.pathname === "/thank-you") {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- the stored choice only exists in the browser
      setOpen(true);
    } else {
      // Shown at once, the banner would cover a first screen's call or book
      // button on some screens, so it waits for the visitor's first scroll
      // (or Tab key).
      // Nothing is measured before a choice either way: Google's tag only
      // loads once analytics is allowed.
      const show = () => {
        stopWaiting();
        setOpen(true);
      };
      const onScroll = () => {
        if (window.scrollY > 120) show();
      };
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Tab") show();
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("keydown", onKey);
      stopWaiting = () => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("keydown", onKey);
      };
    }
    const reopen = () => {
      const c = readConsent();
      setAnalytics(c?.analytics ?? false);
      setAds(c?.ads ?? false);
      setCustom(true);
      setOpen(true);
    };
    window.addEventListener(CONSENT_EVENT, reopen);
    return () => {
      stopWaiting();
      window.removeEventListener(CONSENT_EVENT, reopen);
    };
  }, []);

  // Click-to-call is the most valuable conversion on a local service site.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="tel:"]');
      if (a) track("click_to_call", { phone: a.getAttribute("href")?.slice(4), page: location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!GA_ID || !open) return null;

  const decide = (choice: { analytics: boolean; ads: boolean }) => {
    applyConsent(saveConsent(choice));
    setOpen(false);
  };

  return (
    <section role="dialog" aria-modal="false" aria-labelledby={titleId} className={styles.banner}>
      <h2 id={titleId} className={styles.title}>
        Cookies, only with your say-so
      </h2>
      <p className={styles.text}>
        <span className={styles.long}>
          We use Google Analytics to see which pages help people, and Google Ads measurement to know which adverts work. Neither
          loads unless you allow it.
        </span>
        <span className={styles.short}>Google Analytics and Ads measurement load only if you allow them.</span>{" "}
        <Link href="/privacy-policy" className="link">Privacy policy</Link>
      </p>

      {custom ? (
        <fieldset className={styles.choices}>
          <legend className="sr-only">Choose cookies</legend>
          <label className={styles.choice}>
            <input type="checkbox" checked disabled />
            <span>
              Essential <small>Keeps the site and forms working. Always on.</small>
            </span>
          </label>
          <label className={styles.choice}>
            <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} />
            <span>
              Analytics <small>Anonymous visit statistics (Google Analytics 4).</small>
            </span>
          </label>
          <label className={styles.choice}>
            <input type="checkbox" checked={ads} onChange={(e) => setAds(e.target.checked)} />
            <span>
              Advertising <small>Measures which Google Ads lead to a call or a form.</small>
            </span>
          </label>
        </fieldset>
      ) : null}

      <div className={styles.buttons}>
        {custom ? (
          <button type="button" className="btn" onClick={() => decide({ analytics, ads })}>
            Save choices
          </button>
        ) : (
          <button type="button" className="btn" onClick={() => decide({ analytics: true, ads: true })}>
            Accept all
          </button>
        )}
        <button type="button" className="btn btn-ghost" onClick={() => decide({ analytics: false, ads: false })}>
          Essential only
        </button>
        {!custom ? (
          <button type="button" className={`link ${styles.textButton}`} onClick={() => setCustom(true)}>
            Choose
          </button>
        ) : null}
      </div>
    </section>
  );
}
