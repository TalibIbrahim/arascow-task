import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { SiteShell } from "@/components/shell/SiteShell";
import { sourceSerif } from "@/lib/fonts/source-serif";
import { BRAND, DIVISION_LIST } from "@/lib/site";
import styles from "./group.module.css";

export const metadata = {
  title: { absolute: "Page not found | Larkhaven Group" },
  description: "This page isn't on file. Every Larkhaven business is one tap away from here.",
  // No robots entry: Next.js already marks a not-found response noindex, and a
  // second tag here would duplicate it
};

/** The drawer again: one folder per business, so a lost visitor is one tap from the right page. */
export default function NotFound() {
  return (
    <SiteShell theme="group" fontClassName={sourceSerif.variable} current="/404" action={{ label: "Contact us", href: "/contact" }} phone={BRAND.phone}>
      <section className={styles.lost} aria-labelledby="lost-title">
        <div className={styles.lostText}>
          <h1 id="lost-title" className={styles.bigTitle}>
            <span className="rise-in">This page </span>
            <span className="rise-in" style={{ "--d": "80ms" } as CSSProperties}>
              isn&apos;t on file
            </span>
          </h1>
          <p className={`${styles.heroLead} rise-in`} style={{ "--d": "160ms" } as CSSProperties}>The link may be old or mistyped. Every Larkhaven business is one tap away below, or go back to the home page.</p>
          <Link href="/" className={styles.arrowLink}>
            Larkhaven home page <ArrowRight aria-hidden size={16} />
          </Link>
        </div>
        <ul className={styles.lostDrawer}>
          {DIVISION_LIST.map((d, i) => (
            <li key={d.key} style={{ "--folder": d.swatch.bg, "--folder-ink": d.swatch.ink, "--d": `${100 + i * 70}ms` } as CSSProperties}>
              <Link href={d.path}>
                <span>{d.name}</span>
                <span>{d.tagline}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </SiteShell>
  );
}
