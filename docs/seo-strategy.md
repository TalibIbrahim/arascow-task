# SEO strategy

This is how the site is meant to be found, page by page, and what would come next if Larkhaven were a real client. Search volumes are not quoted because none were measured. The keyword choices follow the wording on the pages that rank today, from the competitor research in [competitor-research.md](competitor-research.md), and what people type for local services: *service + city*, *service + "near me"* and the problem in plain words.

## 1. Architecture

- **One page per search intent.** Each service has its own URL, written the way people search and the way Arascow structures its own site: keyword plus location, lowercase, hyphenated, with no folders and no IDs.

  | Page | URL | Primary intent |
  | --- | --- | --- |
  | Dentist | `/dentist-carrollton-tx` | Local: find and book a dentist in Carrollton |
  | Water damage | `/water-damage-restoration-carrollton-tx` | Local and urgent: someone now, tonight |
  | Business class | `/business-class-flights` | Commercial: a cheaper business class fare (not tied to one place) |
  | Google Ads | `/google-ads-agency-london` | Commercial B2B: hire a PPC agency in London |
  | Accounting | `/accounting-services-carrollton-tx` | Local: an accountant or tax preparer in Carrollton |

- **Flat structure.** Every page is one click from the home page and from the header's Services menu, and two clicks from any other page.
- **Internal links that make sense.** Each service page links to a sibling where a real customer would need both:
  - water damage → accounting (repairs and insurance payouts affect your taxes)
  - accounting → water damage (the insurer needs documented repairs)
  - Google Ads → dental (an example of a booking page built for ads)
  - business class → accounting
  
  The home, About and Contact pages link to all five. Anchor text names the destination ("Larkhaven Restoration", "dentist in Carrollton") rather than "click here".
- **Pages left out of the index on purpose.** `/thank-you` is `noindex, follow`. It stays crawlable so Google can read the tag; a Disallow would hide it. `/admin` is blocked in robots.txt, returns 404 when no admin is configured, and sends `X-Robots-Tag: noindex`. The 404 page returns a real 404 status.

## 2. Page by page

Titles are kept to 60 characters or fewer so Google doesn't cut them off, with the keyword and city first. Google shows the site name separately (from the WebSite schema), so a brand suffix would only waste space. Descriptions are kept to about 150 characters and name the offer and the proof.

### Dentist, Carrollton TX
- **Targets:**
  - dentist Carrollton TX; family dentist Carrollton
  - emergency dentist Carrollton, same-day dentist
  - dental cleaning cost without insurance
  - dentist open Saturday Carrollton
- **Title:** "Dentist in Carrollton, TX | Family & Emergency Dental". It covers the two biggest intents in one line.
- **Why it can rank:**
  - It answers the questions competitors hide: prices on the page ($149 new-patient visit, $79 emergency exam), insurance, Saturday hours, and Spanish and Korean spoken.
  - The FAQ is written around the questions people ask Google ("Can I see a dentist today in Carrollton?").
- **Schema:** `Dentist` with opening hours, area served, an `OfferCatalog` of treatments with prices, `FAQPage`, `BreadcrumbList` and `WebPage`.

### Water damage restoration, Carrollton TX
- **Targets:**
  - water damage restoration Carrollton TX
  - emergency water removal; burst pipe repair Carrollton
  - water damage insurance claim Texas
  - how long does it take to dry a house
- **Title:** leads with the service and the city, then "24/7 Emergency". For urgent searches, "24/7" is what earns the click.
- **Why it can rank:**
  - The page explains what happens hour by hour after a leak, which is the question people search while it's happening.
  - It uses local evidence: Winter Storm Uri in 2021, and slab leaks on North Texas clay soil.
  - Its standards can be checked: the IICRC S500 drying standard, and the EPA's 24–48 hour mold guidance.
- **Schema:** `HomeAndConstructionBusiness` with `EmergencyService`, `openingHours` set to 24/7, the services, `FAQPage` and breadcrumbs.

### Business class flights, 50% off
- **Targets:**
  - cheap business class flights; discount business class tickets
  - business class deals from London
  - business class London to New York or Dubai price
- **Title:** "Business Class Flights at 50% Off". The offer the brief asks for is the title.
- **Why it can rank:**
  - It shows real comparisons, the airline's fare against the half fare, per route and from two origins (London in GBP, Dallas in USD).
  - Its FAQ answers the doubt that stops people booking ("How can business class be 50% off?").
- **Language:** UK English, with `lang="en-GB"` on the page content and `og:locale en_GB`.
- **Schema:** `TravelAgency` with a `makesOffer` Offer describing the 50% discount, plus `FAQPage` and breadcrumbs.

### Google Ads agency, London
- **Targets:**
  - Google Ads agency London; PPC agency London
  - Google Ads management; Google Ads audit
  - how much should I spend on Google Ads
- **Title:** "Google Ads Agency London | PPC Management & Free Audit". It uses both names people use for the service, plus the lead magnet.
- **Why it can rank:**
  - It publishes its price (£450 a month), which most London agencies don't.
  - It has a budget estimator that answers "what would my budget buy?" for six sectors.
  - Its terms are short and stated: no set-up fee, 30 days' notice, and the account stays in the client's name.
- **Language:** UK English.
- **Schema:** `ProfessionalService` with a priced Offer, `FAQPage` and breadcrumbs.

### Accounting and tax, Carrollton TX
- **Targets:**
  - accountant Carrollton TX; tax preparation Carrollton
  - bookkeeping services Carrollton; small business accountant
  - Texas franchise tax report; does Texas have state income tax
- **Title:** "Accountant in Carrollton, TX | Tax Preparation & Bookkeeping".
- **Why it can rank:**
  - A live deadline panel shows the next filing dates in Carrollton time, with weekend dates moved to the next business day.
  - A fee builder shows what a return costs.
  - It carries Texas-specific facts: no state income tax, the franchise tax report due each May, and Texas Workforce Commission reports.
- **Schema:** `AccountingService` with eight services, `FAQPage` and breadcrumbs.

### Home, About, Contact
- **Home** targets the brand and links to all five services. Its index lists real prices from each page.
- **About** carries the trust content: four rules mapped against what each business promises on its own page. Its schema is `AboutPage` plus `Organization`.
- **Contact** lists every business's phone, email and hours, and has a general form. Its schema is `ContactPage`.

## 3. Technical foundation (built)

- Server-rendered HTML, and every page is static at build time. FAQ answers are in the HTML, not loaded on click.
- `sitemap.xml` lists every indexable page with real `lastmod` dates (not the build time) and image entries for the main photographs. `robots.txt` allows everything except `/admin` and `/api/`, and points to the sitemap.
- Canonical URLs on every page, plus Open Graph and X cards. Each route has its own 1200×630 social image in the business's colour.
- One `h1` per page, and headings in order with no skipped levels.
- Images go through `next/image` (AVIF or WebP, responsive sizes, lazy loading). Hero images are preloaded. Every image has descriptive alt text, and decorative images use `alt=""`.
- Structured data is one JSON-LD `@graph` per page, with stable `@id`s so the Organization, the business and the page connect.
- `llms.txt` gives AI assistants a plain summary of each business with its most-asked question answered. Google ignores it.
- Security and caching headers, a Content Security Policy, and HSTS.

### What is deliberately not done
- **No review stars.** There are no real reviews. Self-written `AggregateRating` breaks Google's rules and can lead to a manual action, so the pages earn trust with prices, terms and specifics instead.
- **No Google Business Profiles.** The businesses are fictional, and a profile without a real, staffed location breaks Google's guidelines. For a real client, the profile would be the first job (see §5).
- **No street addresses.** Addresses stop at the city and postcode so real Carrollton residents aren't misled.

## 4. Measurement

- **GA4 with Consent Mode v2.** Nothing from Google loads before consent. It is set up by one environment variable (`NEXT_PUBLIC_GA_ID`).
- **Events:**
  - `generate_lead`: fired once per successful form send on `/thank-you`, with `form_id` and `service`. Mark it as a key event in GA4.
  - `click_to_call`: fired on every `tel:` link and phone button.
- **Lead attribution** is stored with every enquiry: landing page, referrer, UTM tags and the Google Ads click ID (`gclid`). The CSV export at `/admin/leads` can therefore answer "which page and which campaign sent this lead?" without GA.
- **Search Console and Bing Webmaster Tools** are verified with meta tags set by environment variables. After deployment, submit the sitemap to both and request indexing for the key pages.
- **IndexNow** pings Bing and Yandex when pages change.

## 5. If Larkhaven were a real client: the next 90 days

1. **Google Business Profile for each local business** (dental, restoration, accounting), with the right primary category for each, real photos, and Q&A seeded from the page FAQs. For a local search, the map pack is worth more than position one in the organic results.
2. **Consistent name, address and phone listings** on the directories that matter for each trade:
   - dentist: Healthgrades, Zocdoc and Yelp
   - restoration: the IICRC locator, Angi and the BBB
   - accounting: the CPA Verify listing and the Texas Society of CPAs
3. **Reviews from real customers**, requested by text after each job. Mark up `Review` schema only when it describes real, first-party reviews.
4. **Content clusters**, each linking back to its service page:
   - **Restoration:** "What to do when a pipe bursts in Texas", "Does homeowner's insurance cover slab leaks?", plus one page each for Farmers Branch, Addison and Coppell (only with genuinely local content, not copies with the city name swapped).
   - **Accounting:** "Texas franchise tax report: who files and when", and "LLC vs S-corporation in Texas".
   - **Air:** a page for each route (London–Dubai, London–New York) with the real fare comparison.
5. **Links:** local sponsorships, the Carrollton Chamber of Commerce, suppliers' "find a contractor" pages, and data-led stories for the local press (such as Uri insurance claims five years on).
6. **Monthly:** check queries and pages in Search Console, test titles where impressions are high but click-through is low, and watch Core Web Vitals from real-user field data.
