import Link from "next/link";
import type { ReactNode } from "react";
import { SiteShell } from "@/components/shell/SiteShell";
import { sourceSerif } from "@/lib/fonts/source-serif";
import { pageMetadata } from "@/lib/seo";
import { BRAND } from "@/lib/site";
import styles from "../group.module.css";

const PATH = "/privacy-policy";
export const metadata = pageMetadata({
  title: "Privacy Policy | Larkhaven Group",
  description: "What Larkhaven Group collects when you send a form or visit the site, why, where it is stored, how long we keep it and how to have it deleted.",
  path: PATH,
});

const updated = { iso: "2026-12-19", text: "19 December 2026" };

const sections: { id: string; title: string; body: ReactNode }[] = [
  {
    id: "summary",
    title: "The short version",
    body: (
      <>
        <p>
          We collect what you type into a form so the right team can reply. We don&apos;t sell it, we don&apos;t add you to a mailing list, and
          analytics only runs if you say yes. {BRAND.disclaimer}
        </p>
      </>
    ),
  },
  {
    id: "forms",
    title: "When you send a form",
    body: (
      <>
        <p>Each form asks only for what that team needs to reply. Depending on the form, that is:</p>
        <ul>
          <li>your name, email address and phone number;</li>
          <li>details of the request, such as a preferred visit time, a route and dates, a website address or a tax question;</li>
          <li>any message you write.</li>
        </ul>
        <p>With it we store:</p>
        <ul>
          <li>the page you sent it from, and how you found the site (the referring site, campaign tags such as utm_source, and a Google Ads click ID if there was one), so we know which pages and ads bring enquiries;</li>
          <li>your browser&apos;s user agent;</li>
          <li>a one-way, salted hash of your IP address, used only to stop the same visitor sending a form too many times. We can&apos;t turn it back into your IP address.</li>
        </ul>
        <p>Our lawful basis is your request: you asked us to contact you (and, for the UK businesses, our legitimate interest in replying to enquiries).</p>
      </>
    ),
  },
  {
    id: "storage",
    title: "Where it is stored",
    body: (
      <>
        <p>
          Form submissions are stored in a Postgres database run by Neon, connected through Vercel, which hosts this site. If notifications are
          switched on, a copy of the enquiry is sent to the team by email through Resend, or to the team&apos;s own lead tracker. These providers process data on our behalf and may store it in the
          United States.
        </p>
        <p>Only Larkhaven staff can see submissions, through a password-protected page that is not linked from the site and is blocked from search engines.</p>
      </>
    ),
  },
  {
    id: "analytics",
    title: "Analytics and cookies",
    body: (
      <>
        <p>
          The site sets no advertising or analytics cookies until you choose. Your choice is saved in your browser&apos;s local storage, not in a
          cookie. If you allow analytics, Google Analytics 4 measures page views and a few events, such as a form being sent or a phone number being
          tapped. We use Google Consent Mode, so nothing from Google loads before you decide.
        </p>
        <p>You can change your choice at any time with the cookie settings link at the foot of every page.</p>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    body: (
      <p>
        We keep an enquiry for up to 24 months after our last contact with you, then delete it. Rate-limit records hold only the hashed IP and a
        counter, and are overwritten within the hour. If you become a client, that business keeps records for as long as its own rules require (for
        example, dental and tax records).
      </p>
    ),
  },
  {
    id: "rights",
    title: "Your rights",
    body: (
      <>
        <p>
          You can ask to see the data we hold about you, correct it, or have it deleted. If you are in the UK, you also have the right to complain to
          the Information Commissioner&apos;s Office (ico.org.uk).
        </p>
        <p>
          Write to <a href={`mailto:${BRAND.email}`} className="link">{BRAND.email}</a> and we&apos;ll reply within 30 days.
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: <p>The forms are for adults. A parent or guardian should book a child&apos;s dental visit.</p>,
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: <p>If we change what we collect, we&apos;ll update this page and the date at the top.</p>,
  },
];

export default function PrivacyPage() {
  return (
    <SiteShell theme="group" fontClassName={sourceSerif.variable} current={PATH} action={{ label: "Contact us", href: "/contact" }} phone={BRAND.phone}>
      <article className={styles.legal}>
        <header className={styles.legalHead}>
          <h1 className={styles.legalTitle}>Privacy policy</h1>
          <p>
            Last updated <time dateTime={updated.iso}>{updated.text}</time>. Applies to every page on this site and to all five Larkhaven businesses.
          </p>
        </header>
        <nav className={styles.legalToc} aria-label="On this page">
          <h2 className={styles.legalTocTitle}>On this page</h2>
          <ul>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.title}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.legalBody}>
          {sections.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
              <h2 id={`${s.id}-h`}>{s.title}</h2>
              {s.body}
            </section>
          ))}
          <p className={styles.legalBack}>
            Questions? <Link href="/contact" className="link">Contact us</Link>.
          </p>
        </div>
      </article>
    </SiteShell>
  );
}
