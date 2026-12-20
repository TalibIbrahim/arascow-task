import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Mail, Phone } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/forms/LeadForm";
import { SiteShell } from "@/components/shell/SiteShell";
import { sourceSerif } from "@/lib/fonts/source-serif";
import { contactHero, contactMeta, contactNotes } from "@/content/group";
import { index } from "@/content/home";
import { photoSet } from "@/lib/images";
import { breadcrumbLd, graph, organizationLd, webPageLd } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { vars } from "@/lib/style";
import { BRAND, DIVISIONS, absoluteUrl, telHref } from "@/lib/site";
import adsCredits from "../../../public/images/ads/credits.json";
import airCredits from "../../../public/images/air/credits.json";
import dentalCredits from "../../../public/images/dental/credits.json";
import taxCredits from "../../../public/images/tax/credits.json";
import waterCredits from "../../../public/images/water/credits.json";
import styles from "../group.module.css";

const PATH = "/contact";
export const metadata = pageMetadata({ ...contactMeta, path: PATH });

const sets = {
  dental: photoSet(dentalCredits),
  water: photoSet(waterCredits),
  air: photoSet(airCredits),
  ads: photoSet(adsCredits),
  tax: photoSet(taxCredits),
};
const rows = index.entries.map((e) => ({
  d: DIVISIONS[e.key],
  photo: sets[e.image.folder as keyof typeof sets].get(e.image.name),
  alt: e.image.alt,
}));
const pageCredits = rows.map((r) => r.photo.credit);

const jsonLd = graph(
  organizationLd(),
  webPageLd({ path: PATH, name: contactMeta.title, description: contactMeta.description, about: absoluteUrl("/#organization"), type: "ContactPage" }),
  breadcrumbLd([
    { name: "Home", path: "/" },
    { name: "Contact", path: PATH },
  ]),
);

export default function ContactPage() {
  return (
    <SiteShell
      theme="group"
      fontClassName={sourceSerif.variable}
      current={PATH}
      action={{ label: "Send a message", href: "#message" }}
      phone={BRAND.phone}
      actionBar={{ callLabel: "Call", actionLabel: "Send a message", actionHref: "#message" }}
      credits={pageCredits}
    >
      <JsonLd data={jsonLd} />

      <section className={styles.contactHero} aria-labelledby="contact-title">
        <h1 id="contact-title" className={styles.bigTitle}>
          {contactHero.lines.map((l) => (
            <span key={l}>{l} </span>
          ))}
        </h1>
        {/* No reveal on the first screen: it would hold back the largest paint */}
        <div className={styles.contactHeroSide}>
          <p className={styles.heroLead}>{contactHero.lead}</p>
          {/* Phones see the form first; this jumps past it to the five direct lines */}
          <a href="#contact-directory" className={styles.contactJump}>
            {contactNotes.jump} <ArrowDown aria-hidden size={16} />
          </a>
        </div>
      </section>

      <div className={styles.contactSplit}>
        <section className={styles.directory} aria-labelledby="contact-directory">
          <h2 id="contact-directory" className={styles.sectionTitle} data-reveal>
            {contactNotes.directory}
          </h2>
          <ul className={styles.dirList}>
            {rows.map(({ d, photo, alt }, i) => (
              <li
                key={d.key}
                className={styles.dirRow}
                style={vars({ "--folder": d.swatch.bg, "--folder-ink": d.swatch.ink, "--d": `${i * 60}ms` })}
                data-reveal
              >
                <span className={styles.dirTab}>{d.short}</span>
                <div className={styles.dirBody}>
                  <div className={styles.dirPhoto}>
                    <Image src={photo.src} alt={alt} fill sizes="(min-width: 56rem) 200px, 120px" className={styles.ink} />
                  </div>
                  <div className={styles.dirText}>
                    <h3 className={styles.dirName}>
                      <Link href={d.path}>{d.name}</Link>
                    </h3>
                    <p className={styles.dirMeta}>
                      {d.area} · {d.hoursText.join(", ")}
                    </p>
                    <p className={styles.dirLinks}>
                      <a href={telHref(d.phone)} data-track="call">
                        <Phone aria-hidden size={16} /> {d.phone.display}
                      </a>
                      <a href={`mailto:${d.email}`}>
                        <Mail aria-hidden size={16} />{" "}
                        {/* If the address must wrap, it wraps after the @, never mid-word */}
                        <span>
                          {d.email.split("@")[0]}@<wbr />
                          {d.email.split("@")[1]}
                        </span>
                      </a>
                    </p>
                    <Link href={`${d.path}`} className={styles.dirCta}>
                      Go to {d.name} <ArrowRight aria-hidden size={16} />
                    </Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.messageCol} id="message" aria-labelledby="contact-form" data-hide-bar>
          <div className={styles.messageInner}>
            <h2 id="contact-form" className={styles.sectionTitle} data-reveal>
              {contactNotes.form}
            </h2>
            <LeadForm formId="contact-general" page={PATH} className={styles.form} note={contactNotes.formNote} />
            <dl className={styles.officeRows} data-reveal>
              <div>
                <dt>Head office</dt>
                <dd>
                  {BRAND.name}, {BRAND.locality}, {BRAND.region} {BRAND.postalCode}
                </dd>
              </div>
              <div>
                <dt>Group phone</dt>
                <dd>
                  <a href={telHref(BRAND.phone)} data-track="call">
                    {BRAND.phone.display}
                  </a>
                </dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
