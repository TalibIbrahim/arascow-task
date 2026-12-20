import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/forms/LeadForm";
import { SiteShell } from "@/components/shell/SiteShell";
import { adsMeta, cta, estimate, faqs, hero, marquee, pricing, process, sectors, services } from "@/content/ads";
import { generalSans } from "@/lib/fonts/general-sans";
import { photoSet } from "@/lib/images";
import { breadcrumbLd, businessLd, faqLd, graph, webPageLd } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { delay } from "@/lib/style";
import { DIVISIONS, absoluteUrl, telHref } from "@/lib/site";
import credits from "../../../public/images/ads/credits.json";
import { BudgetEstimator } from "./_components/BudgetEstimator";
import styles from "./ads.module.css";

const d = DIVISIONS.digital;
const PATH = d.path;

export const metadata = pageMetadata({ ...adsMeta, path: PATH, locale: "en_GB" });

const photos = photoSet(credits);
const img = {
  thames: photos.get("city-of-london-dusk"),
  shoreditch: photos.get("shoreditch-high-street-station"),
  laptop: photos.get("laptop-analytics-dashboard"),
  moreLondon: photos.get("more-london-offices-dusk"),
  canary: photos.get("canary-wharf-towers-dusk"),
};
type ImgKey = keyof typeof img;
const pageCredits = photos.credits();

// The three process tiles grow left to right (heights in ads.module.css), and
// each photo is cropped to cover its tile: the size each needs follows from
// the tile's height times the photo's aspect, not from its width alone
const growSizes = [
  "(min-width: 56rem) 40vw, 100vw",
  "(min-width: 80rem) 45vw, (min-width: 56rem) 60vw, 100vw",
  "(min-width: 80rem) 80vw, (min-width: 56rem) 115vw, 135vw",
];

const alts: Record<ImgKey, string> = {
  thames: "The City of London towers lit up at dusk across the Thames, with a boat passing",
  shoreditch: "A red London bus passing under Shoreditch High Street station",
  laptop: "A laptop on a desk showing a web analytics dashboard",
  moreLondon: "Offices at More London beside the Thames, with The Shard behind, at dusk",
  canary: "The towers of Canary Wharf lit up at dusk",
};

const jsonLd = graph(
  webPageLd({ path: PATH, name: adsMeta.title, description: adsMeta.description, about: absoluteUrl(`${PATH}#business`), inLanguage: "en-GB" }),
  businessLd(d, {
    type: "ProfessionalService",
    description: "Google Ads management agency in Shoreditch, London: Search, Performance Max and Shopping campaigns, conversion tracking and landing pages.",
    image: [img.thames.src, img.laptop.src],
    priceRange: "££",
    areaServed: [{ "@type": "City", name: "London" }, { "@type": "Country", name: "United Kingdom" }],
    services: services.rows.map((r) => ({ name: r.name, description: r.body })),
    extra: {
      knowsAbout: ["Google Ads", "Pay-per-click advertising", "Performance Max", "Google Shopping", "Conversion tracking", "Google Analytics 4"],
      makesOffer: {
        "@type": "Offer",
        name: "Google Ads management",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: 450,
          priceCurrency: "GBP",
          billingDuration: "P1M",
          unitText: "month",
        },
        description: `${pricing.fee} ${pricing.feeNote}`,
      },
    },
  }),
  faqLd(faqs, absoluteUrl(PATH)),
  breadcrumbLd([
    { name: "Home", path: "/" },
    { name: "Google Ads agency in London", path: PATH },
  ]),
);

export default function AdsPage() {
  return (
    <SiteShell
      theme="digital"
      fontClassName={generalSans.variable}
      current={PATH}
      action={{ label: d.cta, href: "#audit" }}
      phone={d.phone}
      division="Digital"
      lang="en-GB"
      actionBar={{ callLabel: "Call", actionLabel: "Free audit", actionHref: "#audit" }}
      credits={pageCredits}
    >
      <JsonLd data={jsonLd} />

      {/* Hero: name band and rails */}
      <section className={styles.board} aria-labelledby="ads-title">
        <div className={styles.nameBand}>
          <h1 id="ads-title" className={styles.name}>
            {hero.name}
          </h1>
        </div>
        <nav className={styles.linkRow} aria-label="On this page">
          {hero.links.map((l) => (
            <a key={l.href} href={l.href} className={styles.linkTile}>
              {l.label}
              <ArrowRight aria-hidden size={16} />
            </a>
          ))}
        </nav>
        <div className={styles.leftRail}>
          <div className={styles.railPhoto}>
            <Image src={img.shoreditch.src} alt={alts.shoreditch} fill sizes="(min-width: 56rem) 40vw, 75vw" className={styles.cover} />
          </div>
          <div className={styles.factTile}>
            <h2 className={styles.factTitle}>Campaigns we run</h2>
            <ul>
              {hero.facts.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className={styles.centre}>
          <Image src={img.thames.src} alt={alts.thames} fill preload fetchPriority="high" sizes="(min-width: 56rem) 66vw, 100vw" className={styles.cover} />
          <p className={styles.statement}>
            {hero.statement}
            {/* The offer in the first sentence a visitor reads, not only in the tiles */}
            <span className={styles.offer}>{hero.offer}</span>
          </p>
        </div>
        <ul className={styles.rail}>
          {hero.rail.map((r, i) => (
            <li key={r.name} className={styles.railTile} data-reveal style={delay(i * 70)}>
              <strong>{r.name}</strong>
              <span>{r.line}</span>
            </li>
          ))}
          <li className={styles.railAction} data-reveal style={delay(280)}>
            <a href="#audit">
              {d.cta}
              <ArrowRight aria-hidden size={20} />
            </a>
          </li>
        </ul>
      </section>

      {/* Services: statement cell and dark rows */}
      <section className={styles.services} id="services" aria-labelledby="ads-services">
        <div className={styles.servicesCell}>
          <div className={styles.servicesInner}>
            <h2 id="ads-services" className={styles.zigzag} data-reveal>
              {services.heading.map((line) => (
                <span key={line}>{line} </span>
              ))}
            </h2>
            <div className={styles.servicesFoot} data-reveal style={delay(90)}>
              <p>{services.body}</p>
              <a href="#audit" className="btn">
                {d.cta}
              </a>
            </div>
          </div>
        </div>
        <div className={styles.rows}>
          {services.rows.map((r, i) => (
            <article key={r.name} className={styles.row} data-reveal style={delay(i * 60)}>
              <h3>{r.name}</h3>
              <p>{r.body}</p>
              <ul>
                {r.terms.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Budget estimator: budget in, enquiries out */}
      <section className={styles.estimate} id="estimate" aria-labelledby="ads-estimate">
        <h2 id="ads-estimate" className={styles.sectionTitle} data-reveal>
          {estimate.heading}
        </h2>
        <BudgetEstimator sectors={estimate.sectors} min={estimate.min} max={estimate.max} step={estimate.step} initial={estimate.initial} />
        <p className={styles.estNote}>{estimate.note}</p>
      </section>

      {/* The marquee: one line that travels */}
      <div className={styles.marquee} aria-hidden="true">
        <div className={styles.marqueeTrack}>
          <span>{marquee}</span>
          <span>{marquee}</span>
        </div>
      </div>

      {/* How it works: tiles that grow */}
      <section className={styles.grow} aria-labelledby="ads-process">
        <h2 id="ads-process" className={styles.growTitle} data-reveal>
          {process.heading}
        </h2>
        <ol className={styles.growRow}>
          {process.stages.map((s, i) => (
            <li key={s.name} className={styles.growStage} data-reveal style={delay(i * 90)}>
              <div className={styles.growTile}>
                <Image src={img[s.imageKey as ImgKey].src} alt={alts[s.imageKey as ImgKey]} fill sizes={growSizes[i]} className={styles.cover} />
              </div>
              <h3>{s.name}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Sectors: names set large on tiles */}
      <section className={styles.sectors} aria-labelledby="ads-sectors">
        <div className={styles.sectorBoard}>
          <h2 id="ads-sectors" className={styles.sectorHead}>
            {sectors.heading}
          </h2>
          {sectors.items.map((s, i) => (
            <div key={s.name} className={styles.sectorTile} data-reveal style={delay((i % 4) * 60)}>
              <h3 className={styles.sectorName}>{s.name}</h3>
              <p className={styles.sectorLine}>{s.line}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing: three tiles of the board */}
      <section className={styles.pricing} id="pricing" aria-labelledby="ads-pricing" data-hide-bar>
        <div className={styles.priceFee} data-reveal>
          <h2 id="ads-pricing" className={styles.priceTitle}>
            {pricing.heading}
          </h2>
          <p className={styles.priceFigure}>
            <span className="tabular">{pricing.fee}</span>
          </p>
          <p className={styles.priceNote}>{pricing.feeNote}</p>
        </div>
        <div className={styles.priceIncluded} data-reveal style={delay(80)}>
          <h3>Included every month</h3>
          <ul>
            {pricing.included.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        <div className={styles.priceTerms} data-reveal style={delay(160)}>
          <h3>Terms</h3>
          <p>{pricing.terms}</p>
          <a href="#audit" className="btn">
            {d.cta}
          </a>
          <Link href="/contact" className="link">
            Questions about pricing? Talk to us
          </Link>
        </div>
      </section>

      {/* FAQ: accordion of filled tiles */}
      <section className={styles.faq} id="faq" aria-labelledby="ads-faq">
        <h2 id="ads-faq" className={styles.faqTitle}>
          Google Ads questions
        </h2>
        <div className={styles.faqList}>
          {faqs.map((f, i) => (
            <details key={f.q} name="ads-faq" className={styles.faqItem} open={i === 0}>
              <summary>
                <h3>{f.q}</h3>
                <span className={styles.plus} aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA: the action tile, cropped from a longer row */}
      <section className={styles.cta} id="audit" aria-labelledby="audit-title" data-hide-bar>
        <div className={styles.ctaTile}>
          <h2 id="audit-title" className={styles.ctaTitle}>
            {cta.heading}
          </h2>
          <p>{cta.body}</p>
          <LeadForm formId="ads-audit" page={PATH} columns={2} className={styles.ctaForm} note="We reply within one working day. No sales calls unless you ask." />
          <p className={styles.ctaSmall}>
            Prefer to talk?{" "}
            <a href={telHref(d.phone)} className="link" data-track="call">
              {d.phone.display}
            </a>
            , Monday to Friday, 9am to 6pm. Running ads for a clinic? See the{" "}
            <Link href="/dentist-carrollton-tx" className="link">
              booking page we built for Larkhaven Dental
            </Link>
            .
          </p>
        </div>
        <aside className={styles.ctaCovers} aria-labelledby="audit-covers">
          <h3 id="audit-covers">{cta.covers.heading}</h3>
          <ol>
            {cta.covers.items.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ol>
          <p>{cta.covers.note}</p>
        </aside>
      </section>
    </SiteShell>
  );
}
