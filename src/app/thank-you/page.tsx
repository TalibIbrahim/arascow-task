import { Suspense } from "react";
import { SiteShell } from "@/components/shell/SiteShell";
import { sourceSerif } from "@/lib/fonts/source-serif";
import { index } from "@/content/home";
import { photoSet } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";
import { BRAND } from "@/lib/site";
import styles from "../group.module.css";
import { ThankYouBody, ThankYouFallback, type Thumbs } from "./ThankYouBody";
import adsCredits from "../../../public/images/ads/credits.json";
import airCredits from "../../../public/images/air/credits.json";
import dentalCredits from "../../../public/images/dental/credits.json";
import taxCredits from "../../../public/images/tax/credits.json";
import waterCredits from "../../../public/images/water/credits.json";

const sets = {
  dental: photoSet(dentalCredits),
  water: photoSet(waterCredits),
  air: photoSet(airCredits),
  ads: photoSet(adsCredits),
  tax: photoSet(taxCredits),
};
const photos = index.entries.map((e) => ({ key: e.key, photo: sets[e.image.folder as keyof typeof sets].get(e.image.name), alt: e.image.alt }));
const thumbs: Thumbs = Object.fromEntries(photos.map((p) => [p.key, { src: p.photo.src, alt: p.alt }]));
const pageCredits = photos.map((p) => p.photo.credit);

export const metadata = pageMetadata({
  title: "Thank you | Larkhaven Group",
  description: "Your message has reached the right Larkhaven team.",
  path: "/thank-you",
  noindex: true,
});

/**
 * Where every form lands after a successful send. Not indexed. The body reads
 * ?form= in the browser, says what happens next for that team and fires the
 * GA4 generate_lead event (only with analytics consent).
 */
export default function ThankYouPage() {
  return (
    <SiteShell theme="group" fontClassName={sourceSerif.variable} current="/thank-you" action={{ label: "Contact us", href: "/contact" }} phone={BRAND.phone} credits={pageCredits}>
      <section className={styles.thanks} aria-labelledby="thanks-title">
        <Suspense fallback={<ThankYouFallback thumbs={thumbs} />}>
          <ThankYouBody thumbs={thumbs} />
        </Suspense>
      </section>
    </SiteShell>
  );
}
