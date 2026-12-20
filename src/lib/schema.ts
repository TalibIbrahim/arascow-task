import { BRAND, DIVISION_LIST, absoluteUrl, type Division } from "./site";

/**
 * Schema.org builders. Entities get stable @id URLs so pages reference one
 * another (each business is a department of the Organization, each page is
 * about its business) instead of repeating disconnected blobs.
 *
 * Deliberately absent: aggregateRating / review markup. Google's guidelines
 * disallow self-serving review markup on LocalBusiness/Organization pages, and
 * a concept business has no genuine reviews to mark up.
 */

export const ORG_ID = absoluteUrl("/#organization");
export const SITE_ID = absoluteUrl("/#website");

type Json = Record<string, unknown>;

export function organizationLd(): Json {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: BRAND.name,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/icon.png"),
    description: BRAND.description,
    foundingDate: BRAND.founded,
    // Named on the About page and in the founder's letter on Home
    founder: { "@type": "Person", name: "Daniel Reyes" },
    telephone: BRAND.phone.e164,
    email: BRAND.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: BRAND.locality,
      addressRegion: BRAND.region,
      postalCode: BRAND.postalCode,
      addressCountry: BRAND.country,
    },
    // Each business named and linked here too, so the reference resolves on every page.
    department: DIVISION_LIST.map((d) => ({ "@type": BUSINESS_TYPE[d.key], "@id": businessId(d), name: d.name, url: absoluteUrl(d.path) })),
  };
}

export function websiteLd(): Json {
  return {
    "@type": "WebSite",
    "@id": SITE_ID,
    url: absoluteUrl("/"),
    name: BRAND.name,
    publisher: { "@id": ORG_ID },
    inLanguage: ["en-US", "en-GB"],
  };
}

/** The schema.org type of each business, used wherever it's referenced. */
export const BUSINESS_TYPE: Record<Division["key"], string | string[]> = {
  dental: "Dentist",
  restoration: ["HomeAndConstructionBusiness", "EmergencyService"],
  air: "TravelAgency",
  digital: "ProfessionalService",
  tax: "AccountingService",
};

export function businessId(d: Division) {
  return absoluteUrl(`${d.path}#business`);
}

function hoursLd(d: Division) {
  return d.hours.map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: h.days.map((day) => `https://schema.org/${day}`),
    opens: h.opens,
    closes: h.closes,
    validFrom: h.validFrom,
    validThrough: h.validThrough,
  }));
}

type BusinessExtras = {
  type: string | string[];
  description: string;
  image?: string[];
  priceRange?: string;
  areaServed?: Array<string | Json>;
  services?: Array<{ name: string; description?: string; price?: string; currency?: string }>;
  extra?: Json;
};

/** A division as a LocalBusiness subtype (Dentist, AccountingService…). */
export function businessLd(d: Division, x: BusinessExtras): Json {
  return {
    "@type": x.type,
    "@id": businessId(d),
    name: d.name,
    url: absoluteUrl(d.path),
    description: x.description,
    telephone: d.phone.e164,
    email: d.email,
    image: x.image?.map((src) => absoluteUrl(src)),
    priceRange: x.priceRange,
    address: {
      "@type": "PostalAddress",
      addressLocality: d.locality,
      addressRegion: d.region,
      postalCode: d.postalCode,
      addressCountry: d.country,
    },
    geo: d.geo ? { "@type": "GeoCoordinates", latitude: d.geo.lat, longitude: d.geo.lng } : undefined,
    openingHoursSpecification: hoursLd(d),
    areaServed: x.areaServed?.map((a) => (typeof a === "string" ? { "@type": "City", name: a } : a)),
    parentOrganization: { "@id": ORG_ID },
    hasOfferCatalog: x.services
      ? {
          "@type": "OfferCatalog",
          name: `${d.name} services`,
          itemListElement: x.services.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.name, description: s.description },
            ...(s.price
              ? {
                  priceSpecification: {
                    "@type": "PriceSpecification",
                    price: s.price,
                    priceCurrency: s.currency ?? "USD",
                    valueAddedTaxIncluded: s.currency === "GBP" ? true : undefined,
                  },
                }
              : {}),
          })),
        }
      : undefined,
    ...x.extra,
  };
}

export type Faq = { q: string; a: string };

export function faqLd(faqs: Faq[], pageUrl: string): Json {
  return {
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbLd(items: Array<{ name: string; path: string }>): Json {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function webPageLd(opts: { path: string; name: string; description: string; about?: string; inLanguage?: string; type?: string }): Json {
  const url = absoluteUrl(opts.path);
  return {
    "@type": opts.type ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: opts.name,
    description: opts.description,
    isPartOf: { "@id": SITE_ID },
    about: opts.about ? { "@id": opts.about } : undefined,
    publisher: { "@id": ORG_ID },
    inLanguage: opts.inLanguage ?? "en-US",
  };
}

/** Wraps nodes in one @graph document (one script tag per page). */
/**
 * One @graph per page. The Organization and WebSite nodes are added to every
 * page (Google resolves @id references only within a document), and nodes
 * that share an @id are kept once.
 */
export function graph(...nodes: Json[]): Json {
  const all = nodes.filter(Boolean);
  const ids = new Set(all.map((n) => n["@id"]));
  if (!ids.has(ORG_ID)) all.unshift(organizationLd());
  if (!ids.has(SITE_ID)) all.splice(1, 0, websiteLd());
  const seen = new Set<unknown>();
  return {
    "@context": "https://schema.org",
    "@graph": all.filter((n) => {
      const id = n["@id"];
      if (!id) return true;
      if (seen.has(id)) return false;
      seen.add(id);
      return true;
    }),
  };
}
