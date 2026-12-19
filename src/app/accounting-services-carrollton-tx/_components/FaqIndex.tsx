"use client";

import { useId, useState, type CSSProperties } from "react";
import type { Faq } from "@/lib/schema";
import styles from "../tax.module.css";

/**
 * Questions on the left, one answer large on the right. Selection follows
 * hover, click and focus. On a phone each answer opens under its question.
 * Every answer is in the HTML for search engines and the FAQ schema.
 */
export function FaqIndex({ heading, faqs }: { heading: string; faqs: Faq[] }) {
  const id = useId();
  const [active, setActive] = useState(0);

  return (
    <section className={styles.faq} aria-labelledby={`${id}-faq`} style={{ "--rows": faqs.length + 1 } as CSSProperties}>
      <h2 id={`${id}-faq`} className={styles.faqHeading}>
        {heading}
      </h2>
      {faqs.map((f, i) => (
        <div key={f.q} className={styles.faqPair}>
          <h3 className={styles.faqQ}>
            <button
              type="button"
              id={`${id}-q${i}`}
              aria-expanded={i === active}
              aria-controls={`${id}-a${i}`}
              className={i === active ? styles.faqOn : undefined}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
            >
              <span className={styles.dot} aria-hidden="true" />
              {f.q}
            </button>
          </h3>
          <div
            id={`${id}-a${i}`}
            role="region"
            aria-labelledby={`${id}-q${i}`}
            className={`${styles.faqA} ${i === active ? styles.faqAOn : ""}`}
          >
            <p>{f.a}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
