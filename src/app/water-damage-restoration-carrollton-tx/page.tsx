import Image from "next/image";
import Link from "next/link";
import { MessageSquare, Phone } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/forms/LeadForm";
import { SiteShell } from "@/components/shell/SiteShell";
import { close, coverage, faqs, hero, services, stages, steps, stepsHeading, trust, waterMeta } from "@/content/water";
import { anton } from "@/lib/fonts/anton";
import { workSans } from "@/lib/fonts/work-sans";
import { photoSet } from "@/lib/images";
import { breadcrumbLd, businessLd, faqLd, graph, webPageLd } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { delay, vars } from "@/lib/style";
import { DIVISIONS, absoluteUrl, telHref } from "@/lib/site";
import credits from "../../../public/images/water/credits.json";
import { WaterTimeline } from "./_components/WaterTimeline";
import styles from "./water.module.css";

const d = DIVISIONS.restoration;
const PATH = d.path;
const SMS = `sms:${d.phone.e164}`;

export const metadata = pageMetadata({ ...waterMeta, path: PATH });

const photos = photoSet(credits);
const img = {
  hero: photos.get("chair-in-floodwater"),
  flooded: photos.get("flooded-house-interior"),
  drying: photos.get("drying-equipment-fan-dehumidifier"),
  storm: photos.get("winter-storm-uri-north-texas"),
  mold: photos.get("mold-on-ceiling-wall"),
  ceiling: photos.get("water-stained-ceiling-tile"),
  pipe: photos.get("leaking-pipe-under-sink"),
};
const pageCredits = photos.credits();

const alts: Record<string, string> = {
  hero: "A wooden chair standing in shallow floodwater, the water lit orange by lights nearby",
  flooded: "Dining chairs standing in brown floodwater inside a house",
  drying: "An air mover fan and a dehumidifier drying a wet wooden floor in a hallway",
  storm: "Snow covering front yards and pickup trucks on a North Texas street during Winter Storm Uri in February 2021",
  mold: "Dark mold spreading along the top of a damp wall below a ceiling",
  ceiling: "A ceiling tile with a large brown water stain from a leak above",
  pipe: "A white drain pipe under a sink with a drip of water falling from the joint",
};

const jsonLd = graph(
  webPageLd({ path: PATH, name: waterMeta.title, description: waterMeta.description, about: absoluteUrl(`${PATH}#business`) }),
  businessLd(d, {
    type: ["HomeAndConstructionBusiness", "EmergencyService"],
    description: "24/7 emergency water damage restoration, water extraction, structural drying and mold remediation in Carrollton, Texas.",
    image: [img.hero.src, img.flooded.src, img.drying.src],
    priceRange: "$$",
    areaServed: coverage.rows.map((r) => r.area.replace(/ \(west\)$/, "")),
    services: services.map((s) => ({ name: s.name, description: s.body })),
    extra: { knowsAbout: ["IICRC S500 water damage restoration", "Structural drying", "Mold remediation", "Slab leak detection"] },
  }),
  faqLd(faqs, absoluteUrl(PATH)),
  breadcrumbLd([
    { name: "Home", path: "/" },
    { name: "Water damage restoration in Carrollton, TX", path: PATH },
  ]),
);

export default function WaterPage() {
  return (
    <SiteShell
      theme="restoration"
      fontClassName={`${anton.variable} ${workSans.variable}`}
      current={PATH}
      action={{ label: "Call 24/7", href: telHref(d.phone) }}
      phone={d.phone}
      division="Restoration"
      actionBar={{ callLabel: "Call 24/7", actionLabel: "Send a crew", actionHref: "#dispatch" }}
      credits={pageCredits}
    >
      <JsonLd data={jsonLd} />

      {/* Hero: shouted headline, then the photograph beside one column that
          answers an emergency visitor's three questions in reading order: is
          this my problem, is someone available now, how do I call */}
      <section className={styles.hero} aria-labelledby="water-title">
        <h1 id="water-title" className={styles.heroTitle}>
          {/* The service, then the place: two lines on desktop, three on a phone */}
          <span className={styles.maskRow}>
            {hero.lines.slice(0, 2).map((line, i) => (
              <span key={line} className={styles.mask}>
                <span className={styles.maskLine} style={delay(i * 110)}>
                  {line}{" "}
                </span>
              </span>
            ))}
          </span>
          {hero.lines.slice(2).map((line, i) => (
            <span key={line} className={styles.mask}>
              <span className={styles.maskLine} style={delay((i + 2) * 110)}>
                {line}
              </span>
            </span>
          ))}
        </h1>
        <div className={styles.heroPhoto}>
          <Image
            src={img.hero.src}
            alt={alts.hero}
            fill
            preload
            fetchPriority="high"
            sizes="(min-width: 56rem) 56vw, 100vw"
            /* Rippling water is detail-heavy: 60 keeps it sharp and about a third lighter */
            quality={60}
            className={styles.cover}
          />
        </div>
        <div className={styles.heroCopy}>
          <p className={styles.heroLead}>{hero.lead}</p>
          <p className={styles.heroStatus}>
            <span className={styles.alertDot} aria-hidden="true" />
            Crews on call now. {hero.fact}
          </p>
          <div className={styles.heroButtons}>
            <a href={telHref(d.phone)} className="btn" data-track="call">
              <Phone aria-hidden size={18} /> Call {d.phone.display}
            </a>
            <a href="#dispatch" className="btn btn-ghost">
              Request a callback
            </a>
          </div>
        </div>
      </section>

      {/* Timeline: what the water is doing right now */}
      <section className={`frame ${styles.now}`} aria-labelledby="water-now">
        <h2 id="water-now" className={styles.sectionTitle} data-reveal>
          What the water is doing right now
        </h2>
        <WaterTimeline stages={stages} phoneHref={telHref(d.phone)} phoneDisplay={d.phone.display} />
      </section>

      {/* How it works: lines that step across */}
      <section className={`frame ${styles.stairs}`} aria-labelledby="water-steps">
        <h2 id="water-steps" className={styles.sectionTitle} data-reveal>
          {stepsHeading}
        </h2>
        <ol className={styles.stairList}>
          {steps.map((s, i) => (
            <li key={s.line} className={styles.stair} style={vars({ "--step": i })} data-reveal>
              <h3 className={`${styles.stairLine} ${i === steps.length - 1 ? styles.stairAccent : ""}`}>{s.line}</h3>
              <p className={styles.stairBody}>{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Services: stacking colour sheets */}
      <section className={styles.sheetsWrap} aria-labelledby="water-services">
        <div className="frame">
          <h2 id="water-services" className={styles.sectionTitle} data-reveal>
            Restoration services
          </h2>
        </div>
        <div className={styles.sheets}>
          {services.map((s, i) => {
            const photo = img[s.imageKey as keyof typeof img];
            return (
              <article key={s.name} className={styles.sheet} style={vars({ "--i": i })}>
                <div className={styles.sheetText}>
                  <h3 className={styles.sheetName}>{s.name}</h3>
                  <div className={styles.sheetBody}>
                    <p>{s.body}</p>
                    <ul>
                      {s.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className={styles.sheetPhoto}>
                  <Image src={photo.src} alt={alts[s.imageKey]} fill sizes="(min-width: 56rem) 80vw, 135vw" className={styles.cover} />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Trust: the bulletin facts */}
      <section className={styles.trust} aria-labelledby="water-trust">
        <div className="frame">
          <h2 id="water-trust" className={styles.trustTitle} data-reveal>
            Why Carrollton calls us
          </h2>
          <ul className={styles.trustList}>
            {trust.map((t, i) => (
              <li key={t.name} data-reveal style={delay(i * 70)}>
                <h3>{t.name}</h3>
                <p>{t.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Proof: coverage as a table */}
      <section className={`frame ${styles.coverage}`} aria-labelledby="water-coverage">
        <h2 id="water-coverage" className={styles.coverageTitle} data-reveal>
          <span>{coverage.heading[0]} </span>
          <span className={styles.indent}>{coverage.heading[1]}</span>
        </h2>
        <table className={styles.table}>
          <caption className="sr-only">Service areas, ZIP codes and typical arrival times</caption>
          <thead>
            <tr>
              <th scope="col">Area</th>
              <th scope="col">ZIP codes</th>
              <th scope="col">Crew on site</th>
            </tr>
          </thead>
          <tbody>
            {coverage.rows.map((r) => (
              <tr key={r.area}>
                <th scope="row">{r.area}</th>
                <td className="tabular">{r.zips}</td>
                <td>{r.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* FAQ: a band per question */}
      <section className={styles.faq} aria-labelledby="water-faq">
        <div className={styles.faqHead}>
          <h2 id="water-faq" className="frame">
            Straight answers
          </h2>
        </div>
        {faqs.map((f) => (
          <div key={f.q} className={styles.faqBand}>
            <div className={`frame ${styles.faqGrid}`}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          </div>
        ))}
        {/* A sister business, linked here rather than under the dispatch form */}
        <p className={`frame ${styles.faqMore}`}>
          Water damage often means a claim and an unexpected bill.{" "}
          <Link href="/accounting-services-carrollton-tx" className="link">
            Larkhaven Tax &amp; Accounting
          </Link>{" "}
          can help you keep the paperwork straight.
        </p>
      </section>

      {/* Close: the object returns, with the dispatch form */}
      <section className={styles.close} aria-labelledby="dispatch-title" id="dispatch" data-hide-bar>
        <div className={styles.closePhoto} aria-hidden="true">
          <Image src={img.pipe.src} alt={alts.pipe} fill sizes="(min-width: 56rem) 190vh, 1px" className={styles.cover} />
        </div>
        <div className={styles.closePanel}>
          <h2 id="dispatch-title" className={styles.closeTitle}>
            {close.heading}
          </h2>
          <p>{close.sentence}</p>
          <div className={styles.closeOptions}>
            <a href={telHref(d.phone)} className="btn" data-track="call">
              <Phone aria-hidden size={18} /> Call {d.phone.display}
            </a>
            <a href={SMS} className="btn btn-ghost">
              <MessageSquare aria-hidden size={18} /> Text a photo to {d.phone.display}
            </a>
          </div>
          <p className={styles.closeFact}>{close.fact}</p>
          <LeadForm
            formId="water-emergency"
            page={PATH}
            columns={2}
            className={styles.dispatchForm}
            note="We call back within 10 minutes, any hour."
          />
        </div>
      </section>
    </SiteShell>
  );
}
