import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/forms/LeadForm";
import { SiteShell } from "@/components/shell/SiteShell";
import { about, builder, contact, deadlines, faqs, hero, process, services, taxMeta } from "@/content/tax";
import { workSans } from "@/lib/fonts/work-sans";
import { photoSet } from "@/lib/images";
import { breadcrumbLd, businessLd, faqLd, graph, webPageLd } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { delay } from "@/lib/style";
import { DIVISIONS, absoluteUrl, telHref } from "@/lib/site";
import credits from "../../../public/images/tax/credits.json";
import { DeadlinePanel } from "./_components/DeadlinePanel";
import { FaqIndex } from "./_components/FaqIndex";
import { QuoteBuilder } from "./_components/QuoteBuilder";
import styles from "./tax.module.css";

const d = DIVISIONS.tax;
const PATH = d.path;

export const metadata = pageMetadata({ ...taxMeta, path: PATH });

const photos = photoSet(credits);
const img = {
  desk: photos.get("calculator-laptop-desk"),
  ledger: photos.get("vintage-account-book"),
  receipt: photos.get("water-tax-receipt-1871"),
  bookkeeper: photos.get("bookkeeper-at-his-desk-lievens"),
  carrollton: photos.get("carrollton-broadway-street"),
};
type ImgKey = keyof typeof img;
const pageCredits = photos.credits();

const alts: Record<ImgKey, string> = {
  desk: "A calculator and printed charts on a bright desk beside a laptop",
  ledger: "Handwritten columns of figures in an account book from the 1770s",
  receipt: "A printed receipt for water tax from 1871",
  bookkeeper: "A seventeenth-century painting of a bookkeeper at his desk by Jan Lievens",
  carrollton: "Brick shopfronts on South Broadway Street in Downtown Carrollton, Texas",
};

const jsonLd = graph(
  webPageLd({ path: PATH, name: taxMeta.title, description: taxMeta.description, about: absoluteUrl(`${PATH}#business`) }),
  businessLd(d, {
    type: "AccountingService",
    description: "Tax preparation, bookkeeping, payroll and Texas franchise tax reports for families and small businesses in Carrollton, Texas.",
    image: [img.desk.src, img.carrollton.src],
    priceRange: "$$",
    areaServed: ["Carrollton", "Farmers Branch", "Addison", "Coppell", "Lewisville", "Dallas"],
    services: [
      { name: "Individual tax return preparation", description: "Form 1040 tax returns, from $350." },
      { name: "Small business tax returns", description: "Schedule C, Form 1065, Form 1120-S and Form 1120 returns." },
      { name: "Monthly bookkeeping", description: "Bank and card reconciliation in QuickBooks Online or Xero, from $250 a month." },
      { name: "Payroll", description: "Paychecks, federal deposits, Forms 941 and 940 and Texas Workforce Commission reports." },
      { name: "Texas franchise tax reports", description: "Annual franchise tax and information reports for Texas LLCs and corporations." },
      { name: "Business accounting", description: "Year-end accounts, balance sheets and lender-ready financial statements." },
      { name: "Tax planning", description: "Quarterly estimated tax, S-corporation analysis and mid-year tax reviews." },
      { name: "IRS letters and back taxes", description: "Late returns, IRS payment plans and responses to IRS notices." },
    ],
    extra: { knowsLanguage: ["en", "es"] },
  }),
  faqLd(faqs, absoluteUrl(PATH)),
  breadcrumbLd([
    { name: "Home", path: "/" },
    { name: "Accounting and tax services in Carrollton, TX", path: PATH },
  ]),
);

export default function TaxPage() {
  return (
    <SiteShell
      theme="tax"
      fontClassName={workSans.variable}
      current={PATH}
      action={{ label: d.cta, href: "#consult" }}
      phone={d.phone}
      division="Tax & Accounting"
      actionBar={{ callLabel: "Call", actionLabel: "Free consultation", actionHref: "#consult" }}
      credits={pageCredits}
    >
      <JsonLd data={jsonLd} />

      {/* Hero: everything on one alignment, the street in the gutter */}
      <section className={styles.hero} aria-labelledby="tax-title">
        <div className={styles.heroPhoto}>
          <div className={styles.heroFrame}>
            <Image
              src={img.desk.src}
              alt={alts.desk}
              fill
              preload
              fetchPriority="high"
              sizes="(min-width: 75rem) 32rem, (min-width: 56rem) 40vw, (min-width: 40rem) 40rem, 100vw"
              className={styles.cover}
            />
          </div>
        </div>
        <div className={styles.column}>
          <h1 id="tax-title" className={styles.title}>
            {hero.lines.map((l) => (
              <span key={l}>{l} </span>
            ))}
          </h1>
          <p className={styles.lead}>{hero.lead}</p>
          <div className={styles.actions}>
            <a href="#consult" className={`btn ${styles.darkBtn}`}>
              {d.cta}
            </a>
            <a href="#quote" className={styles.arrowLink}>
              See sample fees <ArrowRight aria-hidden size={16} />
            </a>
          </div>
          <p className={styles.trust}>
            <strong>{hero.trust.name}</strong>
            {hero.trust.facts.map((f) => (
              <span key={f}>{f}</span>
            ))}
          </p>
        </div>
        <div className={styles.heroPanel}>
          <DeadlinePanel deadlines={deadlines} />
        </div>
      </section>

      {/* Quote builder: choices on the right, the running quote on the left */}
      <div id="quote" className={styles.quoteAnchor}>
        <QuoteBuilder {...builder} />
      </div>

      {/* Services: everything the practice does, with what it costs */}
      <section className={styles.services} aria-labelledby="tax-services">
        <h2 id="tax-services" className={styles.servicesTitle} data-reveal>
          {services.heading}
        </h2>
        <ul className={styles.serviceList}>
          {services.items.map((s, i) => (
            <li key={s.name} className={styles.serviceRow} data-reveal style={delay(i * 50)}>
              <h3 className={styles.serviceName}>{s.name}</h3>
              <p>{s.body}</p>
              <span className={`${styles.servicePrice} tabular`}>{s.price}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* About: side facts, wide paragraph, then what we file */}
      <section className={styles.about} aria-labelledby="tax-about">
        <h2 id="tax-about" className="sr-only">
          About Larkhaven Tax &amp; Accounting
        </h2>
        <dl className={styles.aboutFacts} data-reveal>
          {about.facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
        <p className={styles.aboutText} data-reveal style={delay(80)}>
          {about.paragraph}
        </p>
        <h3 className={styles.filesWord} data-reveal>
          {about.filesHeading}
        </h3>
        <ul className={styles.files} data-reveal style={delay(80)}>
          {about.files.map((f) => (
            <li key={f.name}>
              <span>{f.name}</span>
              <span>{f.when}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* How it works: three centuries of records beside the year */}
      <section className={styles.process} aria-labelledby="tax-process">
        <div className={styles.processGrid}>
          <div className={styles.processAside}>
            <h2 id="tax-process" className={styles.processTitle} data-reveal>
              {process.heading}
            </h2>
            <div className={styles.fade}>
              {(["bookkeeper", "ledger", "receipt"] as const).map((k) => (
                <Image key={k} src={img[k].src} alt={alts[k]} fill sizes="(min-width: 64rem) 50vw, (min-width: 48rem) 46rem, 100vw" className={`${styles.cover} ${styles.mono}`} />
              ))}
            </div>
            <p className={styles.fadeCaption}>Three centuries of keeping books: a bookkeeper painted by Jan Lievens around 1650, an account book from the 1770s and a water-tax receipt from 1871.</p>
          </div>
          <div className={styles.stages}>
            {process.steps.map((s, i) => (
              <div key={s.run} className={styles.stage} data-reveal style={delay(i * 40)}>
                <p>
                  <strong>{s.run}</strong> {s.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ: question index, one answer */}
      <FaqIndex heading="Common questions" faqs={faqs} />

      {/* Contact: one prompt, one form, the practice's details beside it */}
      <section className={styles.contact} id="consult" aria-labelledby="consult-title" data-hide-bar>
        <div className={styles.contactColumn}>
          <h2 id="consult-title" className={styles.prompt}>
            <span>{contact.prompt[0]} </span>
            <span>{contact.prompt[1]}</span>
          </h2>
          <LeadForm formId="tax-consult" page={PATH} className={styles.form} note={contact.next} />
        </div>
        <div className={styles.contactAside}>
          {/* The street outside the office, beside the address */}
          <figure className={styles.contactPhoto}>
            <div className={styles.contactFrame}>
              <Image src={img.carrollton.src} alt={alts.carrollton} fill sizes="(min-width: 64rem) 40vw, 1px" className={styles.cover} />
            </div>
            <figcaption>{hero.photoCaption}</figcaption>
          </figure>
          <dl className={styles.contactRows}>
            <div>
              <dt>Phone</dt>
              <dd>
                <a href={telHref(d.phone)} data-track="call">
                  {d.phone.display}
                </a>
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${d.email}`}>{d.email}</a>
              </dd>
            </div>
            <div>
              <dt>Office</dt>
              <dd>Downtown Carrollton, TX {d.postalCode}</dd>
            </div>
          </dl>
          <p className={styles.related}>
            Flood or storm damage this year? Repairs and insurance payouts can affect your return. Our sister business,{" "}
            <Link href="/water-damage-restoration-carrollton-tx" className="link">
              Larkhaven Restoration
            </Link>
            , documents every job for the insurer.
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
