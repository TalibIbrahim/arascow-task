import type { MetadataRoute } from "next";
import adsCredits from "../../public/images/ads/credits.json";
import airCredits from "../../public/images/air/credits.json";
import dentalCredits from "../../public/images/dental/credits.json";
import groupCredits from "../../public/images/group/credits.json";
import taxCredits from "../../public/images/tax/credits.json";
import waterCredits from "../../public/images/water/credits.json";
import { photoSet } from "@/lib/images";
import { DIVISIONS, absoluteUrl } from "@/lib/site";

/**
 * Every indexable page, with the photographs that appear on it (an image
 * sitemap, so Google Images can find them). Dates are the last real content
 * change, not the build time: a lastmod that changes on every deploy teaches
 * Google to ignore it. /thank-you, /admin and the 404 are left out on purpose.
 */

const UPDATED = "2026-12-19";

const sets = {
  dental: photoSet(dentalCredits),
  water: photoSet(waterCredits),
  air: photoSet(airCredits),
  ads: photoSet(adsCredits),
  tax: photoSet(taxCredits),
  group: photoSet(groupCredits),
};
const pics = (set: keyof typeof sets, names: string[]) => names.map((n) => absoluteUrl(sets[set].get(n).src));

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, images: string[] = [], changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: absoluteUrl(path),
    lastModified: UPDATED,
    changeFrequency,
    priority,
    images,
  });

  return [
    page("/", 1, [...pics("group", ["dallas-arts-district-skyline"]), ...pics("dental", ["carrollton-square-gazebo"])]),
    page(DIVISIONS.dental.path, 0.9, pics("dental", ["toothbrush-toothpaste", "dental-handpieces", "dental-workstation-tools", "dental-treatment-room", "panoramic-dental-x-ray", "carrollton-square-gazebo"])),
    page(
      DIVISIONS.restoration.path,
      0.9,
      pics("water", ["houston-flood-harvey", "flooded-house-interior", "drying-equipment-fan-dehumidifier", "winter-storm-uri-north-texas", "leaking-pipe-under-sink"]),
    ),
    page(DIVISIONS.air.path, 0.9, pics("air", ["wing-above-clouds-sunset", "business-class-seat", "airport-terminal-hall", "dubai-skyline-dusk"]), "weekly"),
    page(
      DIVISIONS.digital.path,
      0.9,
      pics("ads", ["thames-city-of-london-dusk", "shoreditch-high-street-station", "more-london-offices-dusk", "canary-wharf-towers-dusk"]),
    ),
    page(
      DIVISIONS.tax.path,
      0.9,
      pics("tax", ["desk-laptop-calculator", "vintage-account-book", "carrollton-broadway-street", "bookkeeper-at-his-desk-lievens"]),
    ),
    page("/about", 0.6, pics("group", ["glass-facade-corner", "glass-facade-sky", "minimal-desk-interior"])),
    page("/contact", 0.6),
    page("/privacy-policy", 0.2, [], "yearly"),
  ];
}
