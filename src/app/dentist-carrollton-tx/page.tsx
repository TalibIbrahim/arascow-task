import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Phone } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/forms/LeadForm";
import { SiteShell } from "@/components/shell/SiteShell";
import { about, areaServed, booking, dentalMeta, faqs, firstVisit, hero, reasons, treatments, visitOptions } from "@/content/dental";
import { chillax } from "@/lib/fonts/chillax";
import { photoSet } from "@/lib/images";
import { breadcrumbLd, businessLd, faqLd, graph, webPageLd } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { delay } from "@/lib/style";
import { DIVISIONS, absoluteUrl, telHref } from "@/lib/site";
import credits from "../../../public/images/dental/credits.json";
import { FirstVisitDiagram } from "./_components/FirstVisitDiagram";
import { VisitPlanner } from "./_components/VisitPlanner";
import styles from "./dental.module.css";

const d = DIVISIONS.dental;
const PATH = d.path;

export const metadata = pageMetadata({ ...dentalMeta, path: PATH });

const photos = photoSet(credits);
const img = {
  room: photos.get("dental-treatment-room"),
  handpieces: photos.get("dental-handpieces"),
  toothbrushes: photos.get("toothbrush-toothpaste"),
  instruments: photos.get("dental-instrument-tray"),
  aligners: photos.get("clear-aligner"),
  light: photos.get("dental-operating-light"),
  xray: photos.get("panoramic-dental-x-ray"),
  tools: photos.get("dental-workstation-tools"),
  waiting: photos.get("dental-waiting-room"),
};
/* One photo per service, keyed by the service's imageKey; none repeats on the page */
const tileImage: Record<string, (typeof img)[keyof typeof img]> = {
  checkup: img.light,
  emergency: img.instruments,
  aligners: img.aligners,
  whitening: img.room,
  implants: img.xray,
  children: img.tools,
};
const tileAlt: Record<string, string> = {
  checkup: "The examination light above a dental chair",
  emergency: "A tray of sterilised dental instruments laid out ready",
  aligners: "A clear plastic aligner for straightening teeth",
  whitening: "A dental treatment room with the patient chair ready",
  implants: "A panoramic dental X-ray showing a full set of adult teeth",
  children: "Dental mirrors and probes standing in a glass at the clinic workstation",
};
const pageCredits = photos.credits();

/* Each photo is cropped into a tall tooth mask, so it is requested wider than the tile */
const tileSizes: Record<string, string> = {
  emergency: "(min-width: 56rem) 36vw, 70vw",
  implants: "(min-width: 56rem) 42vw, (min-width: 30rem) 80vw, 60vw",
  aligners: "(min-width: 56rem) 24vw, (min-width: 30rem) 46vw, 30vw",
};
const TILE_SIZES = "(min-width: 56rem) 30vw, (min-width: 30rem) 60vw, 44vw";

const alt = {
  hero: "Striped toothpaste being squeezed onto a toothbrush",
  handpieces: "Dental handpieces hanging ready at the treatment unit, beside a tray of instruments",
};

const jsonLd = graph(
  webPageLd({ path: PATH, name: dentalMeta.title, description: dentalMeta.description, about: absoluteUrl(`${PATH}#business`) }),
  businessLd(d, {
    type: "Dentist",
    description: "Family, cosmetic and emergency dentist in Carrollton, Texas, open Saturdays.",
    image: [img.toothbrushes.src, img.room.src],
    priceRange: "$$",
    areaServed,
    services: treatments.map((t) => ({ name: t.name, description: t.detail, price: t.price })),
    extra: {
      medicalSpecialty: "https://schema.org/Dentistry",
      isAcceptingNewPatients: true,
      knowsLanguage: ["en", "es", "ko"],
      paymentAccepted: "Cash, Credit Card, Dental insurance (PPO), Financing",
    },
  }),
  faqLd(faqs, absoluteUrl(PATH)),
  breadcrumbLd([
    { name: "Home", path: "/" },
    { name: "Dentist in Carrollton, TX", path: PATH },
  ]),
);

function ToothRow({ className = "" }: { className?: string }) {
  return (
    <div className={`${styles.teeth} ${className}`} aria-hidden="true">
      {Array.from({ length: 24 }, (_, i) => (
        <span key={i} />
      ))}
    </div>
  );
}

export default function DentalPage() {
  return (
    <SiteShell
      theme="dental"
      fontClassName={chillax.variable}
      current={PATH}
      action={{ label: d.cta, href: "#book" }}
      phone={d.phone}
      division="Dental"
      actionBar={{ callLabel: "Call", actionLabel: "Book a visit", actionHref: "#book" }}
      credits={pageCredits}
    >
      <JsonLd data={jsonLd} />

      {/* Hero: the printed card beside the room */}
      <section className={styles.hero} aria-labelledby="dental-title">
        <div className={styles.heroCard}>
          <ToothRow />
          <div className={styles.heroBody}>
            <h1 id="dental-title" className={styles.heroTitle}>
              {hero.h1}
            </h1>
            <p className={styles.heroLead}>{hero.lead}</p>
            <div className={styles.heroActions}>
              <a href="#book" className="btn">
                Book a visit
              </a>
              <a href={telHref(d.phone)} className={`link ${styles.heroCall}`}>
                <Phone aria-hidden size={18} /> {d.phone.display}
              </a>
            </div>
          </div>
          <ul className={styles.heroLinks}>
            {hero.links.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="link">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.heroPhoto}>
          <Image
            src={img.toothbrushes.src}
            alt={alt.hero}
            fill
            preload
            fetchPriority="high"
            /* Full-height half of the screen, cropped from a landscape photo: its width follows the height */
            sizes="(min-width: 56rem) 125vh, 140vw"
            quality={75}
            className={styles.cover}
          />
        </div>
      </section>

      {/* About the practice */}
      <section className={styles.aboutWrap} aria-labelledby="about-practice">
        <div className={styles.about}>
          <div className={styles.aboutLeft}>
            <h2 id="about-practice" className={styles.aboutTitle} data-reveal>
              {about.heading}
            </h2>
            <div className={styles.aboutPhoto} data-reveal style={delay(120)}>
              <Image src={img.handpieces.src} alt={alt.handpieces} fill sizes="(min-width: 56rem) 40vw, 90vw" className={styles.cover} />
            </div>
          </div>
          <div className={styles.aboutRight}>
            {about.blocks.map((b, i) => (
              <div key={b.title} className={styles.aboutBlock} data-reveal style={delay(80 + i * 90)}>
                <h3>{b.title}</h3>
                <p>{b.body}</p>
              </div>
            ))}
            <a href="#book" className="btn" data-reveal>
              Book with Dr. Raman
            </a>
          </div>
        </div>
      </section>

      {/* Our services */}
      <section className={`frame ${styles.services}`} aria-labelledby="our-services" id="services">
        <div className={styles.servicesHead}>
          <h2 id="our-services" data-reveal>
            Our dental services
          </h2>
          <p data-reveal style={delay(80)}>
            Everything a family needs in one Carrollton practice, from a six-month clean to a new tooth.
          </p>
        </div>
        <ul className={styles.tiles}>
          {treatments.map((t, i) => {
            const photo = tileImage[t.imageKey];
            return (
              <li
                key={t.name}
                className={`${styles.tileItem} ${i === 1 ? styles.tileWide : ""}`}
                data-reveal
                style={delay((i % 3) * 70)}
              >
                <div className={styles.tile} style={{ background: `var(--field-${t.field})` }}>
                  <div className={`${styles.tilePhoto} ${t.imageKey === "aligners" ? styles.multiply : ""}`}>
                    <Image src={photo.src} alt={tileAlt[t.imageKey] ?? ""} fill sizes={tileSizes[t.imageKey] ?? TILE_SIZES} className={styles.cover} />
                  </div>
                </div>
                <h3 className={styles.tileName}>{t.name}</h3>
                <p className={styles.tileFact}>
                  {t.fact}
                  {t.price ? ` · from $${t.price}` : ""}
                </p>
                <p className={styles.tileDetail}>{t.detail}</p>
              </li>
            );
          })}
          <li className={`${styles.tileItem} ${styles.tileCta}`} data-reveal>
            <a href="#plan" className={styles.tileCtaLink}>
              <span>Not sure what you need?</span>
              {/* The planner's own prices, so this card can never disagree with it */}
              <span className={styles.tileCtaList}>
                {visitOptions.map((o) => (
                  <span key={o.id} className={styles.tileCtaRow}>
                    <span>{o.label}</span>
                    <span>{o.price}</span>
                  </span>
                ))}
              </span>
              <span className={styles.tileCtaAction}>
                See times and prices <ArrowRight aria-hidden size={22} />
              </span>
            </a>
          </li>
        </ul>
      </section>

      {/* First visit */}
      <section className={`frame ${styles.visit}`} aria-labelledby="first-visit" id="first-visit">
        <div className={styles.visitHead}>
          <h2 id="first-visit" data-reveal>
            {firstVisit.heading}
          </h2>
          <p data-reveal style={delay(80)}>
            {firstVisit.lead}
          </p>
        </div>
        <FirstVisitDiagram />
        <ol className={styles.visitSteps}>
          {firstVisit.steps.map((s, i) => (
            <li key={s.name} data-reveal style={delay(i * 80)}>
              <h3>{s.name}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Visit planner: time, steps and price for each reason to visit */}
      <section className={`frame ${styles.plan}`} aria-labelledby="plan-title" id="plan">
        <div className={styles.planHead}>
          <h2 id="plan-title" data-reveal>
            What will my visit cost?
          </h2>
          <p data-reveal style={delay(80)}>
            Choose what you&apos;re coming in for. You&apos;ll see how long it takes, what happens and the price without insurance.
          </p>
        </div>
        <VisitPlanner options={visitOptions} />
      </section>

      {/* Why choose us */}
      <section className={`frame ${styles.reasons}`} aria-labelledby="why-us">
        <ul className={styles.board}>
          <li className={styles.boardHead}>
            <h2 id="why-us">{reasons.heading}</h2>
          </li>
          <li className={styles.boardPhoto}>
            <Image
              src={img.waiting.src}
              alt="A calm dental waiting room with armchairs, a sofa and soft daylight"
              fill
              sizes="(min-width: 75rem) 50vw, 100vw"
              className={styles.cover}
            />
          </li>
          {reasons.items.map((r, i) => (
            <li key={r.name} className={styles.boardTile} data-reveal style={delay((i % 4) * 60)}>
              <h3>{r.name}</h3>
              <p>{r.body}</p>
              {r.phrases ? (
                <p className={styles.phrases}>
                  {r.phrases.map((ph) => (
                    <span key={ph.lang} lang={ph.lang}>
                      {ph.text}
                    </span>
                  ))}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      </section>

      {/* FAQ */}
      <section className={`frame ${styles.faq}`} aria-labelledby="dental-faq" data-hide-bar>
        <h2 id="dental-faq" className={styles.faqTitle}>
          Common questions
        </h2>
        <div className={styles.faqList}>
          {faqs.map((f, i) => (
            <details key={f.q} name="dental-faq" className={styles.faqItem} open={i === 0}>
              <summary>
                <h3>{f.q}</h3>
                <span className={styles.plus} aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
        {/* Sister businesses, linked here rather than beside the booking form */}
        <p className={styles.faqMore}>
          Need water damage help or a tax return instead? See{" "}
          <Link href="/water-damage-restoration-carrollton-tx" className="link">
            water damage restoration in Carrollton
          </Link>{" "}
          and{" "}
          <Link href="/accounting-services-carrollton-tx" className="link">
            tax preparation and bookkeeping in Carrollton
          </Link>
          , from the same group.
        </p>
      </section>

      {/* Contact: the clip-out coupon */}
      <section className={`frame ${styles.book}`} aria-labelledby="book-title" id="book" data-hide-bar>
        <div className={styles.coupon}>
          <div className={styles.couponLeft}>
            <h2 id="book-title">{booking.heading}</h2>
            <p>{booking.sentence}</p>
            <ul className={styles.couponFacts}>
              <li>
                <Phone aria-hidden size={18} />
                <a href={telHref(d.phone)} className="link">
                  {d.phone.display}
                </a>
              </li>
              {d.hoursText.map((h) => (
                <li key={h}>
                  <Clock aria-hidden size={18} />
                  {h}
                </li>
              ))}
            </ul>
            <p className={styles.couponSmall}>Serving {areaServed.slice(0, -1).join(", ")} and North Dallas.</p>
          </div>
          <div className={styles.couponRight}>
            <LeadForm formId="dental-booking" page={PATH} columns={2} className={styles.couponForm} note="We never share your details. Reply within one business hour." />
          </div>
        </div>
      </section>
      <ToothRow className={styles.teethFooter} />
    </SiteShell>
  );
}
