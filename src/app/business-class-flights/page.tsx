import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/forms/LeadForm";
import { SiteShell } from "@/components/shell/SiteShell";
import { airMeta, desk, faqs, fares, hero, howItWorks, included, origins, quote, showcase, terms } from "@/content/air";
import { boska } from "@/lib/fonts/boska";
import { photoSet } from "@/lib/images";
import { breadcrumbLd, businessLd, faqLd, graph, webPageLd } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { delay, vars } from "@/lib/style";
import { DIVISIONS, absoluteUrl, telHref } from "@/lib/site";
import credits from "../../../public/images/air/credits.json";
import { FarePicker } from "./_components/FarePicker";
import { IncludedScene } from "./_components/IncludedScene";
import { MomentsRow } from "./_components/MomentsRow";
import styles from "./air.module.css";

const d = DIVISIONS.air;
const PATH = d.path;

export const metadata = pageMetadata({ ...airMeta, path: PATH, locale: "en_GB" });

const photos = photoSet(credits);
const img = {
  wing: photos.get("wing-above-clouds-sunset"),
  seat: photos.get("business-class-suite"),
  terminal: photos.get("airport-terminal-hall"),
  tokyo: photos.get("tokyo-tower-night"),
  dubai: photos.get("dubai-skyline-dusk"),
  sydney: photos.get("sydney-opera-house"),
  capetown: photos.get("cape-town-lions-head"),
  newyork: photos.get("new-york-lower-manhattan"),
  singapore: photos.get("singapore-marina-bay-dusk"),
};
type ImgKey = keyof typeof img;
const pageCredits = photos.credits();

const alts: Record<ImgKey, string> = {
  wing: "An aircraft wing above the clouds at sunset",
  seat: "A business class suite by the window, with a leather seat, a cushion and a large screen",
  terminal: "Travellers crossing a bright airport terminal hall under a glass roof",
  tokyo: "Tokyo at night with Tokyo Tower lit orange among the skyscrapers",
  dubai: "The Dubai skyline in silhouette at dusk with the Burj Khalifa at its centre",
  sydney: "Sydney Opera House on the harbour under a clear sky",
  capetown: "Lion's Head mountain above the Atlantic coast of Cape Town",
  newyork: "Lower Manhattan across the Hudson River under a pink evening sky",
  singapore: "Marina Bay in Singapore at dusk with the city lights coming on",
};

const jsonLd = graph(
  webPageLd({ path: PATH, name: airMeta.title, description: airMeta.description, about: absoluteUrl(`${PATH}#business`), inLanguage: "en-GB" }),
  businessLd(d, {
    type: "TravelAgency",
    description: "Business class flights at 50% off the airline's published fare, booked by a London travel desk for international travellers.",
    image: [img.wing.src, img.seat.src],
    priceRange: "££",
    areaServed: [{ "@type": "Country", name: "United Kingdom" }, { "@type": "Country", name: "United States" }],
    services: [
      { name: "Business class flights at 50% off", description: "Half the airline's lowest published business class fare for the same flight, cabin and date." },
      { name: "Corporate and group business class travel", description: "Business class bookings for companies and groups of up to nine on one quote." },
    ],
    extra: {
      makesOffer: {
        "@type": "Offer",
        name: "50% off every business class ticket",
        description: terms[0],
        category: "Business class air travel",
        // The lowest half fare shown on the page, for flights from London
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: Math.min(...(origins.find((o) => o.currency === "GBP")?.routes ?? []).map((r) => r.airlineFare / 2)),
          priceCurrency: "GBP",
        },
      },
    },
  }),
  faqLd(faqs, absoluteUrl(PATH)),
  breadcrumbLd([
    { name: "Home", path: "/" },
    { name: "Business class flights at 50% off", path: PATH },
  ]),
);

export default function AirPage() {
  return (
    <SiteShell
      theme="air"
      fontClassName={boska.variable}
      current={PATH}
      action={{ label: d.cta, href: "#quote" }}
      phone={d.phone}
      division="Air"
      lang="en-GB"
      actionBar={{ callLabel: "Call", actionLabel: d.cta, actionHref: "#quote" }}
      credits={pageCredits}
    >
      <JsonLd data={jsonLd} />

      {/* Hero: the name under a photograph */}
      <section className={styles.hero} aria-labelledby="air-title">
        <div className={styles.heroPhoto}>
          <Image src={img.wing.src} alt={alts.wing} fill preload fetchPriority="high" sizes="(max-width: 56rem) 165vw, 100vw" className={styles.cover} />
        </div>
        <div className={styles.heroBand}>
          <h1 id="air-title" className={styles.heroName}>
            {hero.name}
          </h1>
          <div className={styles.heroRow}>
            <div className={styles.heroCopy}>
              <p className={styles.heroOffer}>{hero.offer}</p>
              <p>{hero.lead}</p>
              <a href="#quote" className={`btn ${styles.heroCta}`}>
                {d.cta}
              </a>
            </div>
            <div className={`${styles.momentDoc} ${styles.heroDoc}`}>
              <p className={styles.docKind}>
                {hero.sample.kind}: {hero.sample.route}
              </p>
              <dl className={styles.docRows}>
                {hero.sample.rows.map((r) => (
                  <div key={r.label}>
                    <dt>{r.label}</dt>
                    <dd className="tabular">{"was" in r && r.was ? <s>{r.value}</s> : r.value}</dd>
                  </div>
                ))}
              </dl>
              <p className={styles.docBig}>
                <span>{hero.sample.big.label}</span>
                <strong className="tabular">{hero.sample.big.value}</strong>
              </p>
              <a href="#fares" className="link">
                {hero.sample.link}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Fare picker: both fares on a boarding pass */}
      <section id="fares" className={`frame ${styles.fares}`} aria-labelledby="air-fares">
        <h2 id="air-fares" className={styles.faresTitle} data-reveal>
          {fares.heading}
        </h2>
        <FarePicker origins={origins} note={fares.note} />
      </section>

      {/* Showcase: a band of unequal panels */}
      <section className={styles.showcase} aria-labelledby="air-places">
        <h2 id="air-places" className={`frame ${styles.showcaseTitle}`} data-reveal>
          {showcase.heading}
        </h2>
        <ul className={styles.band}>
          {showcase.panels.map((p, i) => (
            <li key={p.title} className={styles.panel} style={vars({ "--g": [5, 2, 3, 2][i], "--d": `${i * 80}ms` })} data-reveal>
              <Image src={img[p.imageKey as ImgKey].src} alt={p.alt} fill sizes="(min-width: 56rem) 70vw, 150vw" className={styles.cover} />
              <span className={styles.panelName}>{p.title}</span>
            </li>
          ))}
        </ul>
        <p className={`frame ${styles.bandCaption}`} data-reveal>{showcase.caption}</p>
      </section>

      {/* One scene, stepping statements */}
      <IncludedScene
        heading={included.heading}
        statements={included.statements}
        photo={<Image src={img.seat.src} alt={alts.seat} fill sizes="(max-width: 56rem) 300vw, 150vw" className={styles.cover} />}
      />

      {/* How it works: a drag row of moments */}
      <section className={styles.how} aria-labelledby="air-how">
        <MomentsRow
          heading={
            <h2 id="air-how" className={styles.howTitle}>
              {howItWorks.heading}
            </h2>
          }
        >
          {howItWorks.steps.map((s, i) => (
            <li
              key={s.title}
              className={styles.moment}
              style={vars({ "--gap": `${[96, 40, 128, 64, 112, 48, 88][i]}px`, "--d": `${Math.min(i, 4) * 70}ms` })}
              data-reveal
            >
              <h3>{s.title}</h3>
              <p>{s.body}</p>
              <div className={styles.momentDoc} data-ui>
                <p className={styles.docKind}>{s.doc.kind}</p>
                <dl className={styles.docRows}>
                  {s.doc.rows.map((r) => (
                    <div key={r.label}>
                      <dt>{r.label}</dt>
                      <dd className="tabular">{r.was ? <s>{r.value}</s> : r.value}</dd>
                    </div>
                  ))}
                </dl>
                {s.doc.big ? (
                  <p className={styles.docBig}>
                    <span>{s.doc.big.label}</span>
                    <strong className="tabular">{s.doc.big.value}</strong>
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </MomentsRow>
        <div className={`frame ${styles.terms}`} data-reveal>
          <h3>The terms, in full</h3>
          <ul>
            {terms.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ: questions beside a tall photograph */}
      <section className={styles.faq} aria-labelledby="air-faq">
        <div className={styles.faqText}>
          <h2 id="air-faq" className={styles.faqTitle} data-reveal>
            Before you book
          </h2>
          <dl className={styles.facts} data-reveal style={delay(70)}>
            {desk.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
            <div>
              <dt>Phone</dt>
              <dd>
                <a href={telHref(d.phone)} className="link" data-track="call">
                  {d.phone.display}
                </a>
              </dd>
            </div>
          </dl>
          <div className={styles.faqList} data-reveal style={delay(140)}>
            {faqs.map((f, i) => (
              <details key={f.q} name="air-faq" className={styles.faqItem} open={i === 0}>
                <summary>
                  <h3>{f.q}</h3>
                  <span className={styles.chevron} aria-hidden="true" />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
          <div className={styles.faqActions}>
            <a href="#quote" className="btn">
              {d.cta}
            </a>
            <Link href="/accounting-services-carrollton-tx" className="link">
              Flying for work? Ask our accountants what you can claim
            </Link>
          </div>
        </div>
        <div className={styles.faqPhotos} aria-hidden="true">
          <div className={styles.faqTall} data-reveal>
            <Image src={img.newyork.src} alt={alts.newyork} fill sizes="(min-width: 56rem) 200vw, 230vw" className={styles.cover} />
          </div>
          <div className={styles.faqSquare} data-reveal style={delay(120)}>
            <Image src={img.terminal.src} alt={alts.terminal} fill sizes="(min-width: 56rem) 22vw, 55vw" className={styles.cover} />
          </div>
        </div>
      </section>

      {/* Contact: the quote card on a photograph */}
      <section className={styles.contact} id="quote" aria-labelledby="quote-title" data-hide-bar>
        <div className={styles.contactPhoto}>
          <Image src={img.singapore.src} alt={alts.singapore} fill sizes="(max-width: 56rem) 230vw, 140vw" className={styles.cover} />
        </div>
        <div className={styles.card} data-reveal style={delay(0)}>
          <h2 id="quote-title" className={styles.cardTitle}>
            {quote.heading}
          </h2>
          <p>{quote.sentence}</p>
          <LeadForm formId="air-quote" page={PATH} columns={2} className={styles.cardForm} note="No payment until you accept a quote." />
          <dl className={styles.cardHours}>
            <div>
              <dt>Every day</dt>
              <dd className="tabular">7am–11pm UK</dd>
            </div>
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
          </dl>
        </div>
      </section>
    </SiteShell>
  );
}
