import Link from "next/link";
import { BRAND, DIVISION_LIST, LEGAL_LINKS, NAV_PRIMARY, telHref } from "@/lib/site";
import { CookieSettingsButton } from "@/components/consent/CookieSettingsButton";
import { FooterYear } from "./FooterYear";
import styles from "./shell.module.css";

export type Credit = { title: string; creator: string; license: string; licenseUrl?: string; sourceUrl?: string };

export function Footer({ credits = [] }: { credits?: Credit[] }) {
  return (
    <footer className={styles.footer}>
      <div className="frame">
        <div className={styles.footGrid}>
          <div role="group" aria-labelledby="foot-divisions">
            <h2 id="foot-divisions" className={styles.footHead}>
              Our businesses
            </h2>
            <ul className={styles.footList}>
              {DIVISION_LIST.map((d) => (
                <li key={d.key}>
                  <Link href={d.path} className="link">
                    {d.linkLabel}
                  </Link>
                  <span className={styles.footMeta}>
                    {d.name} ·{" "}
                    <a href={telHref(d.phone)} className="link" data-track="call">
                      {d.phone.display}
                    </a>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div role="group" aria-labelledby="foot-company">
            <h2 id="foot-company" className={styles.footHead}>
              Company
            </h2>
            <ul className={`${styles.footList} ${styles.footListPair}`}>
              <li>
                <Link href="/" className="link">
                  Home
                </Link>
              </li>
              {NAV_PRIMARY.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link">
                    {l.label}
                  </Link>
                </li>
              ))}
              {LEGAL_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <CookieSettingsButton className={`link ${styles.footButton}`} />
              </li>
            </ul>
          </div>

          <div role="group" aria-labelledby="foot-contact">
            <h2 id="foot-contact" className={styles.footHead}>
              Head office
            </h2>
            <address className={styles.footAddress}>
              {BRAND.name}
              <br />
              {BRAND.locality}, {BRAND.region} {BRAND.postalCode}
              <br />
              <a href={telHref(BRAND.phone)} className="link" data-track="call">
                {BRAND.phone.display}
              </a>
              <br />
              <a href={`mailto:${BRAND.email}`} className="link">
                {BRAND.email}
              </a>
            </address>
          </div>
        </div>

        <p className={styles.disclaimer}>{BRAND.disclaimer}</p>

        {credits.length > 0 ? (
          <details className={styles.credits}>
            <summary>Photo credits</summary>
            <ul>
              {credits.map((c) => (
                <li key={`${c.title}-${c.creator}`}>
                  {c.sourceUrl ? (
                    <a href={c.sourceUrl} className="link" rel="noopener nofollow" target="_blank">
                      {c.title}
                    </a>
                  ) : (
                    c.title
                  )}{" "}
                  by {c.creator},{" "}
                  {c.licenseUrl ? (
                    <a href={c.licenseUrl} className="link" rel="noopener nofollow license" target="_blank">
                      {c.license}
                    </a>
                  ) : (
                    c.license
                  )}
                </li>
              ))}
            </ul>
          </details>
        ) : null}
      </div>

      <p className={styles.footName} aria-hidden="true">
        Larkhaven
      </p>
      <div className={`frame ${styles.footBase}`}>
        <span>
          © <FooterYear /> {BRAND.name}. Concept site.
        </span>
        <span>Built with Next.js · Hosted on Vercel</span>
      </div>
    </footer>
  );
}
