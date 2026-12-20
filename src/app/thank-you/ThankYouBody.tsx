"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, type CSSProperties } from "react";
import { ArrowRight, Phone } from "lucide-react";
import { track } from "@/lib/analytics";
import { FORMS, type FormId } from "@/lib/leads/forms";
import { BRAND, DIVISION_LIST, telHref, type Division, type DivisionKey } from "@/lib/site";
import styles from "../group.module.css";

export type Thumbs = Partial<Record<DivisionKey, { src: string; alt: string }>>;

const NEXT: Record<FormId, string> = {
  "dental-booking": "The front desk at Larkhaven Dental will call to confirm your visit within one business hour.",
  "water-emergency": "A Larkhaven Restoration coordinator will call you back within 10 minutes, any hour. If water is still running, call now.",
  "air-quote": "The travel desk will email both fares, the airline's and ours, within two hours.",
  "ads-audit": "A Larkhaven Digital specialist will review your account, tracking and landing pages and reply within two working days.",
  "tax-consult": "Larkhaven Tax & Accounting will reply within one business day with a time for your free consultation.",
  "contact-general": "We'll pass your message to the right team and reply within one business day.",
};

const KEY_BY_SERVICE: Record<string, Division> = Object.fromEntries(DIVISION_LIST.map((d) => [d.key, d]));

function resolve(formParam: string | null) {
  // Own keys only: "?form=constructor" must not resolve to a form
  const id = (formParam && Object.hasOwn(FORMS, formParam) ? formParam : "contact-general") as FormId;
  const division = KEY_BY_SERVICE[FORMS[id].service] as Division | undefined;
  return { id, division };
}

function Body({ id, division, thumbs }: { id: FormId; division?: Division; thumbs: Thumbs }) {
  const phone = division?.phone ?? BRAND.phone;
  // The four other businesses, or all five after the general contact form
  const others = DIVISION_LIST.filter((d) => d.key !== division?.key);
  return (
    <div className={styles.thanksInner}>
      <h1 id="thanks-title" className={styles.bigTitle}>
        <span className="rise-in">Thank you. </span>
        <span className="rise-in" style={{ "--d": "80ms" } as CSSProperties}>
          It&apos;s with us.
        </span>
      </h1>
      <p className={`${styles.heroLead} rise-in`} style={{ "--d": "160ms" } as CSSProperties}>
        {NEXT[id]}
      </p>
      <p className={styles.thanksActions} data-reveal style={{ "--d": "220ms" } as CSSProperties}>
        <a href={telHref(phone)} className={`btn ${styles.blueBtn}`} data-track="call">
          <Phone aria-hidden size={18} /> Call {phone.display}
        </a>
        <Link href={division?.path ?? "/"} className={styles.arrowLink}>
          Back to {division?.name ?? "the home page"} <ArrowRight aria-hidden size={16} />
        </Link>
      </p>
      <h2 className={styles.thanksMore} data-reveal>While you wait</h2>
      <ul className={styles.thanksList} style={{ "--n": others.length } as CSSProperties}>
        {others.map((d, i) => (
          <li key={d.key} data-reveal style={{ "--d": `${i * 70}ms` } as CSSProperties}>
            <Link href={d.path}>
              {thumbs[d.key] ? (
                <span className={styles.thanksPhoto}>
                  <Image src={thumbs[d.key]!.src} alt={thumbs[d.key]!.alt} fill sizes="(min-width: 64rem) 22vw, 96px" className={styles.ink} />
                </span>
              ) : null}
              <strong>{d.name}</strong>
              <span>{d.tagline}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ThankYouBody({ thumbs }: { thumbs: Thumbs }) {
  const params = useSearchParams();
  const { id, division } = resolve(params.get("form"));
  const ref = params.get("ref");

  useEffect(() => {
    // One conversion per send. The form's redirect carries a fresh ref; a reload
    // or a return to the same page keeps it, and a visit without one is no send.
    if (!ref || !/^[a-f0-9]{8}$/.test(ref)) return;
    const key = `lh-lead:${ref}`;
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
    } catch {
      /* storage blocked: count it */
    }
    track("generate_lead", { form_id: id, service: division?.key ?? "group" });
  }, [id, division, ref]);

  return <Body id={id} division={division} thumbs={thumbs} />;
}

/** Rendered on the server and before the query string is read. */
export function ThankYouFallback({ thumbs }: { thumbs: Thumbs }) {
  return <Body id="contact-general" division={undefined} thumbs={thumbs} />;
}

