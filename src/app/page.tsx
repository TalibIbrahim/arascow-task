import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { SiteShell } from "@/components/shell/SiteShell";
import { anton } from "@/lib/fonts/anton";
import { boska } from "@/lib/fonts/boska";
import { chillax } from "@/lib/fonts/chillax";
import { generalSans } from "@/lib/fonts/general-sans";
import { sourceSerif } from "@/lib/fonts/source-serif";
import { workSans } from "@/lib/fonts/work-sans";
import { FileDrawer, type DrawerFile } from "./_components/FileDrawer";
import { drawerFiles, hero, homeMeta, index, letter, office, places } from "@/content/home";
import { photoSet, type Photo } from "@/lib/images";
import { graph, organizationLd, webPageLd, websiteLd } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { delay, vars } from "@/lib/style";
import { BRAND, DIVISIONS, DIVISION_LIST, telHref } from "@/lib/site";
import adsCredits from "../../public/images/ads/credits.json";
import airCredits from "../../public/images/air/credits.json";
import dentalCredits from "../../public/images/dental/credits.json";
import groupCredits from "../../public/images/group/credits.json";
import taxCredits from "../../public/images/tax/credits.json";
import waterCredits from "../../public/images/water/credits.json";
import styles from "./home.module.css";

export const metadata = pageMetadata({ ...homeMeta, path: "/" });

const sets = {
  dental: photoSet(dentalCredits),
  water: photoSet(waterCredits),
  air: photoSet(airCredits),
  ads: photoSet(adsCredits),
  tax: photoSet(taxCredits),
  group: photoSet(groupCredits),
};
const preview: Photo[] = index.entries.map((e) => sets[e.image.folder as keyof typeof sets].get(e.image.name));
const skyline = sets.group.get("dallas-arts-district-skyline");
// The head office is in Carrollton: its square, not a stock lobby
const square = sets.dental.get("carrollton-square-gazebo");
const pageCredits = [...preview, skyline, square].map((p) => p.credit);

const jsonLd = graph(
  organizationLd(),
  websiteLd(),
  webPageLd({ path: "/", name: homeMeta.title, description: homeMeta.description }),
);

/* Folder tabs sit at different points along the top edge, like a real drawer. */
const TAB_X = ["4%", "22%", "41%", "60%", "78%"];

/* Each business's display face on its own page, for the file in its folder */
const FILE_FONT: Record<string, string> = {
  dental: "var(--font-chillax)",
  restoration: "var(--font-anton)",
  air: "var(--font-boska)",
  digital: "var(--font-general-sans)",
  tax: "var(--font-work-sans)",
};

const files: DrawerFile[] = DIVISION_LIST.map((d, i) => {
  const f = drawerFiles[d.key];
  const entry = index.entries.findIndex((e) => e.key === d.key);
  const photo = preview[entry];
  const img = index.entries[entry].image;
  return {
    key: d.key,
    short: d.short,
    tagline: d.tagline,
    path: d.path,
    style: vars({ "--folder": d.swatch.bg, "--folder-ink": d.swatch.ink, "--tab-x": TAB_X[i], "--d": `${120 + i * 70}ms`, "--file-font": FILE_FONT[d.key] }),
    title: f.title,
    offer: f.offer,
    cta: f.cta.tel ? { ...f.cta, href: telHref(d.phone) } : f.cta,
    photo: (
      <Image
        src={photo.src}
        alt={img.alt}
        fill
        loading={i === 0 ? "eager" : "lazy"}
        sizes="(min-width: 64rem) 36rem, 100vw"
        style={{ objectPosition: img.position }}
        className={styles.cover}
      />
    ),
  };
});

export default function Home() {
  return (
    <SiteShell
      theme="group"
      fontClassName={`${sourceSerif.variable} ${chillax.variable} ${anton.variable} ${boska.variable} ${generalSans.variable} ${workSans.variable}`}
      current="/"
      action={{ label: "Contact us", href: "/contact" }}
      phone={BRAND.phone}
      actionBar={{ callLabel: "Call", actionLabel: "Contact us", actionHref: "/contact" }}
      credits={pageCredits}
    >
      <JsonLd data={jsonLd} />

      {/* Hero: the drawer, one folder per business */}
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={styles.heroText}>
          <h1 id="home-title" className={styles.name}>
            {hero.name}
            {/* Read as one sentence; the colon is for screen readers and search snippets */}
            <span className="sr-only">: </span>
            <span className={styles.nameSub}>{hero.sub}</span>
          </h1>
          <p className={styles.lead}>{hero.lead}</p>
        </div>
        <FileDrawer
          files={files}
          front={
            <div className={styles.front} style={vars({ "--d": "520ms" })}>
              <span className={`${styles.tab} ${styles.frontTab}`}>{hero.front.tab}</span>
              <a href="#services" className={`btn ${styles.frontBtn}`}>
                {hero.front.action}
              </a>
            </div>
          }
        />
      </section>

      {/* The index: a giant word, filled bars, one preview frame */}
      <section className={styles.index} id="services" aria-labelledby="home-services">
        <div className={styles.indexColumn}>
          <h2 id="home-services" className={styles.word} data-reveal>
            {index.word}
          </h2>
          <div className={styles.bars}>
            {index.entries.map((e, i) => {
              const d = DIVISIONS[e.key];
              return (
                <details key={e.key} name="home-index" className={styles.bar} open={i === 0} data-reveal style={delay(i * 60)}>
                  <summary>
                    <h3>{e.title}</h3>
                    <span className={styles.plus} aria-hidden="true" />
                  </summary>
                  <div className={styles.panel}>
                    <div className={styles.inlinePhoto}>
                      <Image src={preview[i].src} alt={e.image.alt} fill sizes="100vw" className={styles.ink} style={{ objectPosition: e.image.position }} />
                    </div>
                    <ul>
                      {e.items.map((it) => (
                        <li key={it.name}>
                          <span>{it.name}</span>
                          <span className="tabular">{it.price}</span>
                        </li>
                      ))}
                    </ul>
                    <Link href={d.path} className={styles.panelLink}>
                      Visit {d.name} <ArrowRight aria-hidden size={16} />
                    </Link>
                  </div>
                </details>
              );
            })}
          </div>
        </div>
        <div className={styles.preview} aria-hidden="true">
          {index.entries.map((e, i) => (
            <div key={e.key} className={styles.previewItem}>
              <Image src={preview[i].src} alt="" fill sizes="(min-width: 56rem) 100vw, 1px" className={styles.ink} style={{ objectPosition: e.image.position }} />
            </div>
          ))}
        </div>
      </section>

      {/* About: the founder's letter on a sheet */}
      <section className={styles.letterWrap} aria-labelledby="home-letter">
        <article className={styles.sheet} data-reveal>
          <div className={styles.monogram} aria-hidden="true">
            L
          </div>
          <h2 id="home-letter" className={styles.letterTitle}>
            Why one group runs five businesses
          </h2>
          {letter.paragraphs.map((p, i) => (
            <p key={i}>{i === 1 ? <RulesPara text={p} /> : p}</p>
          ))}
          <p className={styles.signName} data-reveal>{letter.name}</p>
          <p className={styles.signRole}>{letter.role}</p>
        </article>
        <div className={styles.tearOff} data-reveal style={delay(80)}>
          <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
          <Link href="/about" className={styles.tearLink}>
            About the group <ArrowRight aria-hidden size={16} />
          </Link>
        </div>
      </section>

      {/* Proof: the places, printed on a card */}
      <section className={styles.places} aria-labelledby="home-places">
        <div className={styles.card}>
          <h2 id="home-places" className={styles.cardTitle}>
            {places.heading}
          </h2>
          <div className={styles.cardPhoto}>
            <Image src={skyline.src} alt="The Dallas Arts District skyline on a clear evening" fill sizes="(min-width: 56rem) 50vw, 90vw" className={styles.ink} />
          </div>
          {places.lines.map((line, i) => (
            <p key={i} className={styles.cardLine} data-reveal style={delay(i * 70)}>
              {/* A place name never breaks across lines (its spaces don't break); the long closing line may */}
              {line.map((place) => (place.length <= 24 ? place.replaceAll(" ", " ") : place)).join(" · ")}
            </p>
          ))}
        </div>
      </section>

      {/* Contact: the head-office card on a photograph of Carrollton */}
      <section className={styles.visit} aria-labelledby="home-office" data-hide-bar>
        <div className={styles.visitPhoto}>
          <Image src={square.src} alt={office.photoAlt} fill sizes="(min-width: 56rem) 100vw, 230vw" className={styles.cover} />
        </div>
        <div className={styles.visitCard} data-reveal>
          <h2 id="home-office" className={styles.visitTitle}>
            {office.title}
          </h2>
          <p>
            {BRAND.name}
            <br />
            {BRAND.locality}, {BRAND.region} {BRAND.postalCode}
          </p>
          <dl className={styles.hours}>
            {office.hours.map((h) => (
              <div key={h.days}>
                <dt>{h.days}</dt>
                <dd className="tabular">{h.time}</dd>
              </div>
            ))}
          </dl>
          <a href={telHref(BRAND.phone)} className={styles.visitPhone} data-track="call">
            <Phone aria-hidden size={16} /> {BRAND.phone.display}
          </a>
          <Link href="/contact" className={`btn ${styles.visitBtn}`}>
            Contact us
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}

/** The letter's four rules, with the first rule marked like a highlighter. */
function RulesPara({ text }: { text: string }) {
  const mark = "The price is in writing before work starts.";
  const [before, after] = text.split(mark);
  return (
    <>
      {before}
      <mark>{mark}</mark>
      {after}
    </>
  );
}
