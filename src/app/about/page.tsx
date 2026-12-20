import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FocusableScrollers } from "@/components/FocusableScrollers";
import { JsonLd } from "@/components/JsonLd";
import { SiteShell } from "@/components/shell/SiteShell";
import { sourceSerif } from "@/lib/fonts/source-serif";
import { aboutHero, aboutMeta, concept, people, rules } from "@/content/group";
import { index } from "@/content/home";
import { photoSet } from "@/lib/images";
import { breadcrumbLd, graph, organizationLd, webPageLd } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { delay, vars } from "@/lib/style";
import { BRAND, DIVISIONS, DIVISION_LIST, absoluteUrl, telHref } from "@/lib/site";
import adsCredits from "../../../public/images/ads/credits.json";
import airCredits from "../../../public/images/air/credits.json";
import dentalCredits from "../../../public/images/dental/credits.json";
import groupCredits from "../../../public/images/group/credits.json";
import taxCredits from "../../../public/images/tax/credits.json";
import waterCredits from "../../../public/images/water/credits.json";
import styles from "../group.module.css";

const PATH = "/about";
export const metadata = pageMetadata({ ...aboutMeta, path: PATH });

const sets = {
  dental: photoSet(dentalCredits),
  water: photoSet(waterCredits),
  air: photoSet(airCredits),
  ads: photoSet(adsCredits),
  tax: photoSet(taxCredits),
  group: photoSet(groupCredits),
};
const facade = sets.group.get("glass-facade-corner");
const sky = sets.group.get("glass-facade-sky");
const desk = sets.group.get("minimal-desk-interior");
const divisionPhoto = Object.fromEntries(
  index.entries.map((e) => [e.key, { photo: sets[e.image.folder as keyof typeof sets].get(e.image.name), alt: e.image.alt }]),
);
const pageCredits = [facade, sky, desk, ...Object.values(divisionPhoto).map((p) => p.photo)].map((p) => p.credit);

const jsonLd = graph(
  organizationLd(),
  webPageLd({ path: PATH, name: aboutMeta.title, description: aboutMeta.description, about: absoluteUrl("/#organization"), type: "AboutPage" }),
  breadcrumbLd([
    { name: "Home", path: "/" },
    { name: "About", path: PATH },
  ]),
);

export default function AboutPage() {
  return (
    <SiteShell
      theme="group"
      fontClassName={sourceSerif.variable}
      current={PATH}
      action={{ label: "Contact us", href: "/contact" }}
      phone={BRAND.phone}
      actionBar={{ callLabel: "Call", actionLabel: "Contact us", actionHref: "/contact" }}
      credits={pageCredits}
    >
      <JsonLd data={jsonLd} />

      {/* Hero: the statement and one tall picture printed in blue */}
      <section className={styles.darkHero} aria-labelledby="about-title">
        <div className={styles.darkHeroText}>
          <h1 id="about-title" className={styles.bigTitle}>
            {aboutHero.lines.map((l) => (
              <span key={l}>{l} </span>
            ))}
          </h1>
          <p className={styles.heroLead}>{aboutHero.lead}</p>
          <Link href="/contact" className={`btn ${styles.blueBtn}`}>
            Contact the group
          </Link>
        </div>
        <div className={styles.heroPrint}>
          <Image src={facade.src} alt="The glass facade of an office building against a pale sky" fill preload sizes="(min-width: 56rem) 65vw, 100vw" className={styles.inkDeep} />
        </div>
      </section>

      {/* The rules, against each business */}
      <section className={styles.rules} aria-labelledby="about-rules">
        <h2 id="about-rules" className={styles.sectionTitle} data-reveal>
          Four rules, five businesses
        </h2>
        <p className={styles.sectionLead} data-reveal style={delay(60)}>
          Each rule below is a promise made on that business&apos;s own page. Read across to see how it works in a dental chair, a flooded kitchen, a
          business class cabin, an ads account and a tax return.
        </p>
        <p className={styles.swipeHint} aria-hidden="true">
          Swipe each rule to see all five businesses <ArrowRight size={16} />
        </p>
        <div className={styles.tableWrap} data-reveal style={delay(120)}>
          <table className={styles.table}>
            <caption className="sr-only">How each Larkhaven business keeps the four group rules</caption>
            <thead>
              <tr>
                <th scope="col">The rule</th>
                {DIVISION_LIST.map((d) => (
                  <th key={d.key} scope="col" style={vars({ "--folder": d.swatch.bg, "--folder-ink": d.swatch.ink })}>
                    <Link href={d.path} className={styles.tabHead}>
                      {d.short}
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rules.map((r) => (
                <tr key={r.name}>
                  <th scope="row">{r.name}</th>
                  {DIVISION_LIST.map((d) => (
                    <td key={d.key} data-label={d.name} style={vars({ "--folder": d.swatch.bg, "--folder-ink": d.swatch.ink })}>
                      {r.cells[d.key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <FocusableScrollers selector={`.${styles.table} tbody tr`} label="scroll sideways for all five businesses" />
        </div>
      </section>

      {/* The people: only the names and credentials the site already gives */}
      <section className={styles.people} aria-labelledby="about-people">
        <div className={styles.peopleHead}>
          <h2 id="about-people" className={styles.sectionTitle} data-reveal>
            {people.heading}
          </h2>
          <p className={styles.sectionLead} data-reveal style={delay(60)}>
            {people.lead}
          </p>
        </div>
        <ul className={styles.peopleList}>
          {people.list.map((p, i) => {
            const d = p.division ? DIVISIONS[p.division] : undefined;
            return (
              <li
                key={p.name}
                className={styles.person}
                style={{ ...vars({ "--folder": d?.swatch.bg ?? "var(--ink)", "--folder-ink": d?.swatch.ink ?? "#f1f1f0" }), ...delay(i * 70) }}
                data-reveal
              >
                <div className={styles.personHead}>
                  <h3 className={styles.personName}>{p.name}</h3>
                  <p className={styles.personRole}>{p.role}</p>
                </div>
                <div className={styles.personBody}>
                  <p>{p.line}</p>
                  {d ? (
                    <Link href={d.path} className={styles.arrowLink}>
                      {d.name} <ArrowRight aria-hidden size={16} />
                    </Link>
                  ) : (
                    <Link href="/contact" className={styles.arrowLink}>
                      Write to the group <ArrowRight aria-hidden size={16} />
                    </Link>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
        <p className={styles.peopleNote} data-reveal>
          {people.note}
        </p>
      </section>

      {/* The businesses, one band each */}
      <section className={styles.bands} aria-labelledby="about-businesses" data-hide-bar>
        <h2 id="about-businesses" className={styles.sectionTitle} data-reveal>
          The five businesses
        </h2>
        <ul className={styles.bandList}>
          {DIVISION_LIST.map((d, i) => {
            const p = divisionPhoto[d.key];
            return (
              <li
                key={d.key}
                className={styles.band}
                style={vars({ "--folder": d.swatch.bg, "--folder-ink": d.swatch.ink, "--d": `${i * 60}ms` })}
                data-reveal
              >
                <div className={styles.bandPhoto}>
                  <Image src={p.photo.src} alt={p.alt} fill sizes="(min-width: 56rem) 22vw, 100vw" className={styles.cover} />
                </div>
                <div className={styles.bandText}>
                  <h3 className={styles.bandName}>{d.name}</h3>
                  <p>
                    {d.tagline}. {d.area}.
                  </p>
                </div>
                <dl className={styles.bandFacts}>
                  <div>
                    <dt>Hours</dt>
                    <dd>{d.hoursText.join(", ")}</dd>
                  </div>
                  <div>
                    <dt>Phone</dt>
                    <dd>
                      <a href={telHref(d.phone)} data-track="call">
                        {d.phone.display}
                      </a>
                    </dd>
                  </div>
                </dl>
                <Link href={d.path} className={styles.bandLink} aria-label={`Visit ${d.name}`}>
                  Visit <ArrowRight aria-hidden size={18} />
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* The honest note: what this site is */}
      <section className={styles.concept} aria-labelledby="about-concept" data-hide-bar>
        <div className={styles.conceptPhotos}>
          <div className={styles.conceptTall}>
            <Image src={sky.src} alt="A glass building corner reflecting clouds" fill sizes="(min-width: 56rem) 65vw, 130vw" className={styles.ink} />
          </div>
          <div className={styles.conceptSquare}>
            <Image src={desk.src} alt="A white desk and chair in a bright, empty room" fill sizes="(min-width: 56rem) 20vw, 50vw" className={styles.cover} />
          </div>
        </div>
        <div className={styles.conceptText}>
          <h2 id="about-concept" className={styles.sectionTitle} data-reveal>
            {concept.heading}
          </h2>
          {concept.body.map((p, i) => (
            <p key={i} data-reveal style={delay(60 + i * 60)}>
              {p}
            </p>
          ))}
          <p data-reveal style={delay(180)}>
            Start with the <Link href={DIVISIONS.dental.path} className="link">dentist in Carrollton</Link>, the{" "}
            <Link href={DIVISIONS.air.path} className="link">50% off business class desk</Link> or the{" "}
            <Link href={DIVISIONS.digital.path} className="link">Google Ads agency in London</Link>.
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
