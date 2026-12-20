/**
 * Single source of truth for the brand, its divisions and contact details.
 * Every page, the JSON-LD, the sitemap and the footer read from here, so the
 * name/address/phone (NAP) data stays identical everywhere — a local-SEO basic.
 *
 * Everything here is fictional. Phone numbers use ranges reserved for fiction:
 * 555-0100–0199 (North American Numbering Plan) and 020 7946 0000–0999 (Ofcom drama range).
 * Emails use the reserved `.example` TLD so no message can reach a real inbox.
 */

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelProd) return `https://${vercelProd}`;
  return "http://localhost:3000";
}

export const SITE_URL = resolveSiteUrl();

export type DivisionKey = "dental" | "restoration" | "air" | "digital" | "tax";

export type Phone = {
  /** Display form, e.g. (972) 555-0142 */
  display: string;
  /** E.164 form for tel: links and schema, e.g. +19725550142 */
  e164: string;
};

export type OpeningHours = {
  days: Array<"Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday">;
  opens: string; // "08:00"
  closes: string; // "18:00"
  /** Seasonal hours: the dates they apply between (ISO) */
  validFrom?: string;
  validThrough?: string;
};

export type Division = {
  key: DivisionKey;
  name: string;
  short: string;
  path: `/${string}`;
  /** What it is, in a few words, for menus and cards */
  tagline: string;
  /** Keyword anchor text for site-wide links (the phrase the page ranks for) */
  linkLabel: string;
  /** Who it serves and where */
  area: string;
  phone: Phone;
  email: string;
  locality: string;
  region: string;
  postalCode: string;
  country: "US" | "GB";
  geo?: { lat: number; lng: number };
  hours: OpeningHours[];
  hoursText: string[];
  /** Primary call to action label for this division */
  cta: string;
  /** Accent colour, used on the home page and in menus to preview the division */
  swatch: { bg: string; ink: string };
};

const weekdays: OpeningHours["days"] = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const everyDay: OpeningHours["days"] = [...weekdays, "Saturday", "Sunday"];

export const DIVISIONS: Record<DivisionKey, Division> = {
  dental: {
    key: "dental",
    name: "Larkhaven Dental",
    short: "Dental",
    path: "/dentist-carrollton-tx",
    linkLabel: "Dentist in Carrollton, TX",
    tagline: "Family, cosmetic and emergency dentistry",
    area: "Carrollton, Texas",
    phone: { display: "(972) 555-0142", e164: "+19725550142" },
    email: "smile@larkhaven.example",
    locality: "Carrollton",
    region: "TX",
    postalCode: "75007",
    country: "US",
    geo: { lat: 32.9908, lng: -96.8889 },
    hours: [
      { days: ["Monday", "Tuesday", "Wednesday", "Thursday"], opens: "07:30", closes: "18:00" },
      { days: ["Friday"], opens: "07:30", closes: "14:00" },
      { days: ["Saturday"], opens: "08:00", closes: "13:00" },
    ],
    hoursText: ["Mon–Thu 7:30am–6pm", "Fri 7:30am–2pm", "Sat 8am–1pm"],
    cta: "Book a visit",
    swatch: { bg: "#d0106f", ink: "#ffffff" },
  },
  restoration: {
    key: "restoration",
    name: "Larkhaven Restoration",
    short: "Water damage",
    path: "/water-damage-restoration-carrollton-tx",
    linkLabel: "Water damage restoration, Carrollton",
    tagline: "24/7 water damage restoration",
    area: "Carrollton and North Dallas, Texas",
    phone: { display: "(972) 555-0187", e164: "+19725550187" },
    email: "dispatch@larkhaven.example",
    locality: "Carrollton",
    region: "TX",
    postalCode: "75006",
    country: "US",
    geo: { lat: 32.9537, lng: -96.8903 },
    hours: [{ days: everyDay, opens: "00:00", closes: "23:59" }],
    hoursText: ["Open 24 hours, 7 days a week", "including holidays"],
    cta: "Call 24/7",
    swatch: { bg: "#ff5a1f", ink: "#111111" },
  },
  air: {
    key: "air",
    name: "Larkhaven Air",
    short: "Business class",
    path: "/business-class-flights",
    linkLabel: "Business class flights at 50% off",
    tagline: "Business class flights at half the fare",
    area: "Flights from London, Dallas and beyond",
    phone: { display: "020 7946 0321", e164: "+442079460321" },
    email: "travel@larkhaven.example",
    locality: "London",
    region: "England",
    postalCode: "EC2A",
    country: "GB",
    hours: [{ days: everyDay, opens: "07:00", closes: "23:00" }],
    hoursText: ["Travel desk 7 days a week", "7am–11pm UK time"],
    cta: "Get my fare",
    swatch: { bg: "#7a1f2b", ink: "#ffffff" },
  },
  digital: {
    key: "digital",
    name: "Larkhaven Digital",
    short: "Google Ads",
    path: "/google-ads-agency-london",
    linkLabel: "Google Ads agency, London",
    tagline: "Google Ads management for London businesses",
    area: "London, United Kingdom",
    phone: { display: "020 7946 0958", e164: "+442079460958" },
    email: "ads@larkhaven.example",
    locality: "London",
    region: "England",
    postalCode: "EC2A",
    country: "GB",
    geo: { lat: 51.5246, lng: -0.0794 },
    hours: [{ days: weekdays, opens: "09:00", closes: "18:00" }],
    hoursText: ["Mon–Fri 9am–6pm"],
    cta: "Get a free audit",
    swatch: { bg: "#0d7480", ink: "#ffffff" },
  },
  tax: {
    key: "tax",
    name: "Larkhaven Tax & Accounting",
    short: "Accounting",
    path: "/accounting-services-carrollton-tx",
    linkLabel: "Accountant in Carrollton, TX",
    tagline: "Tax preparation, bookkeeping and planning",
    area: "Carrollton, Texas",
    phone: { display: "(972) 555-0163", e164: "+19725550163" },
    email: "tax@larkhaven.example",
    locality: "Carrollton",
    region: "TX",
    postalCode: "75006",
    country: "US",
    geo: { lat: 32.9756, lng: -96.8899 },
    hours: [
      { days: weekdays, opens: "08:30", closes: "17:30" },
      { days: ["Saturday"], opens: "09:00", closes: "13:00", validFrom: "2027-01-02", validThrough: "2027-04-17" },
    ],
    hoursText: ["Mon–Fri 8:30am–5:30pm", "Sat 9am–1pm, January to April"],
    cta: "Book a consultation",
    swatch: { bg: "#0f7d45", ink: "#ffffff" },
  },
};

export const DIVISION_LIST: Division[] = [
  DIVISIONS.dental,
  DIVISIONS.restoration,
  DIVISIONS.air,
  DIVISIONS.digital,
  DIVISIONS.tax,
];

export const BRAND = {
  name: "Larkhaven Group",
  shortName: "Larkhaven",
  legalName: "Larkhaven Group (concept)",
  founded: "2014",
  description:
    "Larkhaven Group runs five specialist service businesses: dentistry and water damage restoration in Carrollton, Texas, accounting in Carrollton, business class travel for international travellers, and Google Ads management in London.",
  phone: { display: "(972) 555-0100", e164: "+19725550100" } satisfies Phone,
  email: "hello@larkhaven.example",
  locality: "Carrollton",
  region: "TX",
  postalCode: "75006",
  country: "US",
  /** Shown site-wide: this is a concept site built for an assessment. */
  disclaimer:
    "Larkhaven Group is a concept business created for a web development assessment. Names, people, phone numbers and offers on this site are fictional.",
} as const;

export const NAV_PRIMARY = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const LEGAL_LINKS = [{ label: "Privacy policy", href: "/privacy-policy" }] as const;

export function absoluteUrl(path = "/"): string {
  if (/^https?:\/\//.test(path)) return path; // already absolute, such as a photo on Unsplash
  return path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}

export function telHref(phone: Phone): string {
  return `tel:${phone.e164}`;
}
