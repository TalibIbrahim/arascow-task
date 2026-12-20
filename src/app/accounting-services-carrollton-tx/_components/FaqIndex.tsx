import type { Faq } from "@/lib/schema";
import styles from "../tax.module.css";

/**
 * The heading on the left, the questions as a ruled list on the right, each
 * opening in place. Native <details>, so it works without JavaScript, and
 * every answer is in the HTML for search engines and the FAQ schema.
 */
export function FaqIndex({ heading, faqs }: { heading: string; faqs: Faq[] }) {
  return (
    <section className={styles.faq} aria-labelledby="tax-faq">
      <h2 id="tax-faq" className={styles.faqHeading}>
        {heading}
      </h2>
      <div className={styles.faqList}>
        {faqs.map((f, i) => (
          <details key={f.q} name="tax-faq" className={styles.faqItem} open={i === 0}>
            <summary>
              <h3>{f.q}</h3>
              <span className={styles.faqSign} aria-hidden="true" />
            </summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
