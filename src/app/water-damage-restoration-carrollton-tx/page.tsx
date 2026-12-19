import Image from "next/image";
import Link from "next/link";
import { MessageSquare, Phone } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/forms/LeadForm";
import { SiteShell } from "@/components/shell/SiteShell";
import { close, coverage, faqs, hero, services, stages, steps, trust, waterMeta } from "@/content/water";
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
  flooded: photos.get("flooded-house-interior"),
  drying: photos.get("drying-equipment-fan-dehumidifier"),
  storm: photos.get("winter-storm-uri-north-texas"),
  mould: photos.get("mould-on-ceiling-wall"),
  ceiling: photos.get("water-stained-ceiling-tile"),
  pipe: photos.get("leaking-pipe-under-sink"),
};
const pageCredits = photos.credits();

const alts: Record<string, string> = {
  flooded: "Dining chairs standing in brown floodwater inside a house",
  drying: "An air mover fan and a dehumidifier drying a wet wooden floor in a hallway",
  storm: "Snow covering front yards and pickup trucks on a North Texas street during Winter Storm Uri in February 2021",
  mould: "Dark mold spreading along the top of a damp wall below a ceiling",
  ceiling: "A ceiling tile with a large brown water stain from a leak above",
  pipe: "A white drain pipe under a sink with a drip of water falling from the joint",
};

const jsonLd = graph(
  webPageLd({ path: PATH, name: waterMeta.title, description: waterMeta.description, about: absoluteUrl(`${PATH}#business`) }),
  businessLd(d, {
    type: ["HomeAndConstructionBusiness", "EmergencyService"],
    description: "24/7 emergency water damage restoration, water extraction, structural drying and mold remediation in Carrollton, Texas.",
    image: [img.flooded.src, img.drying.src],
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

      {/* Hero: shouted headline, rising photograph */}
      <section className={styles.hero} aria-labelledby="water-title">
        <h1 id="water-title" className={styles.heroTitle}>
          {hero.lines.map((line, i) => (
            <span key={line} className={styles.mask}>
              <span className={styles.maskLine} style={delay(i * 110)}>
                {line}
                {i === 0 ? <span className="sr-only"> restoration</span> : " "}
              </span>
            </span>
          ))}
        </h1>
        <div className={styles.heroPhoto}>
          <Image
            src={img.flooded.src}
            alt={alts.flooded}
            fill
            preload
            fetchPriority="high"
            sizes="(min-width: 56rem) 30vw, 64vw"
            className={styles.cover}
          />
        </div>
        <div className={styles.heroFlankLeft}>
          <p>{hero.lead}</p>
          <div className={styles.heroButtons}>
            <a href={telHref(d.phone)} className="btn" data-track="call">
              <Phone aria-hidden size={18} /> Call {d.phone.display}
            </a>
            <a href="#dispatch" className="btn btn-ghost">
              Request a callback
            </a>
          </div>
        </div>
        <p className={styles.heroFlankRight}>
          <span className={styles.alertDot} aria-hidden="true" />
          Crews on call now. {hero.fact}
        </p>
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
        <ol className={styles.stairList}>
          {steps.map((s, i) => (
            <li key={s.line} className={styles.stair} style={vars({ "--step": i })} data-reveal>
              {i === 0 ? (
                <h2 id="water-steps" className={styles.stairLine}>
                  {s.line}
                </h2>
              ) : (
                <p className={`${styles.stairLine} ${i === steps.length - 1 ? styles.stairAccent : ""}`}>{s.line}</p>
              )}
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
                  <Image src={photo.src} alt={alts[s.imageKey]} fill sizes="(min-width: 56rem) 50vw, 100vw" className={styles.cover} />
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
      </section>

      {/* Close: the object returns, with the dispatch form */}
      <section className={styles.close} aria-labelledby="dispatch-title" id="dispatch" data-hide-bar>
        <div className={styles.closePhoto} aria-hidden="true">
          <Image src={img.drying.src} alt={alts.drying} fill sizes="(min-width: 56rem) 55vw, 130vw" className={styles.cover} />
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
              <MessageSquare aria-hidden size={18} /> Text us a photo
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
          <p className={styles.closeSmall}>
            Water damage often means a claim and an unexpected bill.{" "}
            <Link href="/accounting-services-carrollton-tx" className="link">
              Larkhaven Tax &amp; Accounting
            </Link>{" "}
            can help you keep the paperwork straight.
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
