# Larkhaven Group

**An eight-page lead-generation site for five service businesses, each with its own design, built to rank and to convert.**

Larkhaven Group is a fictional company made for this assessment. It runs a dentist, a water damage restoration crew and an accounting practice in Carrollton, Texas, a business class travel desk, and a Google Ads agency in London. The brief asked for five service pages with their own visual identity, plus Home, About and Contact, under one consistent header and footer.

> Concept project. The businesses, people, phone numbers and offers are fictional. Phone numbers use the ranges reserved for fiction (555-01xx in the US and 020 7946 0xxx in the UK), addresses stop at the city, and there are no reviews, testimonials, client logos or statistics on the site. Nothing on it should be mistaken for a real Carrollton or London business.

**Live site:** [arascow-task.vercel.app](https://arascow-task.vercel.app) · **Stack:** Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS v4 with CSS modules, Neon Postgres, deployed on Vercel.

---

## The pages

Each service page started from the same question: what does a person searching for this need to see first, and what one thing can the page let them *do*? Each one answers with an idea taken from its own trade, not a shared template with the colours swapped.

| Page | Idea | The live thing |
| --- | --- | --- |
| [Dentist, Carrollton TX](src/app/dentist-carrollton-tx/page.tsx) | Calm and specific: the first visit explained step by step, with prices on the page | A visit planner that shows the time, cost and steps for the reason you're coming in |
| [Water damage, Carrollton TX](src/app/water-damage-restoration-carrollton-tx/page.tsx) | Urgency in hours: what the water is doing right now, and what to do in the next ten minutes | A timeline slider from "the first hour" to "after a week", with what to do at each stage |
| [Business class, 50% off](src/app/business-class-flights/page.tsx) | The boarding pass: the offer is a ticket you can read | A fare picker: choose London or Dallas and a route, and the pass shows the airline's fare struck through beside the half fare, then prefills the quote form |
| [Google Ads agency, London](src/app/google-ads-agency-london/page.tsx) | A results board: published price, sectors and process | A budget estimator: choose a sector and a monthly spend to see the expected enquiries and cost per enquiry, then send those figures with the audit request |
| [Accounting, Carrollton TX](src/app/accounting-services-carrollton-tx/page.tsx) | A quiet instrument built around the tax calendar | The next three tax deadlines counted in days (Carrollton time), plus a quote builder whose total becomes the consultation request |
| [Home](src/app/page.tsx) | A filing drawer: one folder per business | A services index: point at a business to print its photograph in the group's blue |
| [About](src/app/about/page.tsx) | Four rules every business keeps | A table showing each rule against each business, every cell repeating a promise made on that business's own page |
| [Contact](src/app/contact/page.tsx) | One directory, one form | Direct lines for all five teams, plus a general form routed by team |

Plus a privacy policy, a `/thank-you` page (not indexed) and a custom 404.

## What a reviewer at an SEO agency will look for

### Search
- **URLs written the way people search:** keyword plus location (`/dentist-carrollton-tx`, `/google-ads-agency-london`), the same pattern Arascow uses.
- **Titles and descriptions:**
  - titles of 60 characters or fewer with the service and city first
  - descriptions of about 150 characters that name the offer
  - a canonical URL on every page
  - per-page Open Graph images, rendered at build time in the brand's serif
- **Structured data:**
  - one JSON-LD graph per page
  - `Organization`, `WebSite`, then a specific business type per page: `Dentist`, `HomeAndConstructionBusiness` + `EmergencyService`, `TravelAgency` with the 50% `Offer`, `ProfessionalService` with a priced `Offer`, and `AccountingService`
  - `FAQPage`, `BreadcrumbList` and `WebPage`/`AboutPage`/`ContactPage`
  - **No review stars:** there are no real reviews, and self-written ratings break Google's rules
- **Crawling and indexing:**
  - `sitemap.xml` with image entries and real `lastmod` dates
  - `robots.txt`; `/thank-you` is `noindex`, but crawlable so the tag can be read
  - the admin is blocked and `noindex`
  - the 404 returns a real 404
  - `llms.txt` for AI assistants, and `security.txt`
  - an IndexNow script to request recrawls after a deploy
- **Content:**
  - every page answers the questions people actually search ("Can I see a dentist today in Carrollton?", "How can business class be 50% off?")
  - local facts that can be checked: Winter Storm Uri, Texas has no state income tax, the franchise tax report each May, the IICRC S500 drying standard, the EPA's 24–48 hour mold window
  - UK English on the London and travel pages (`lang="en-GB"` on their content and `og:locale en_GB`; the document itself is a generic `en`, since one root layout serves both), US English on the Texas pages

The keyword and intent choices for each page are explained in [docs/seo-strategy.md](docs/seo-strategy.md), with a 90-day plan for a real client.

### Lead generation
- **Every service page has its own form,** asking what that team needs:
  - booking reason and time for the dentist
  - what's wet and since when for the restoration crew
  - route and dates for the travel desk
  - website and spend for the ads agency
  - entity type and services for the accountant
- **The live tools feed the forms.** The fare picker, budget estimator and quote builder prefill the form with the visitor's choices, so a lead arrives with its context.
- **A call bar on phones** with tap-to-call. It stays out of the way while the hero, a form or the footer is on screen, since each has its own call to action, so it never covers one.
- **Attribution on every lead:** landing page, referrer, UTM tags and the Google Ads click ID (`gclid`).
- **Where leads go:** they're stored in Neon Postgres, readable at a password-protected `/admin/leads` page with a CSV export, and optionally emailed (Resend) or posted to a webhook (Zapier, Make or a CRM).
- **Analytics:** GA4 `generate_lead` (once per send) and `click_to_call` events, behind Consent Mode v2.

### Speed
- **Static pages at build time:** every page is static HTML served from Vercel's CDN.
- **Light on JavaScript:** no animation library, no 3D and no carousel script. Motion is CSS transforms and opacity, plus one shared IntersectionObserver.
- **Images:**
  - `next/image` serves AVIF or WebP at responsive sizes
  - hero images are preloaded, everything else is lazy-loaded
  - photos are capped at 1920px
- **Fonts:** self-hosted through `next/font`, with one or two families per page.

### Security
- **Strict headers:** a Content Security Policy, HSTS, `frame-ancestors 'none'`, `nosniff`, a strict referrer policy and a permissions policy.
- **Forms:**
  - Server Actions with server-side validation (zod)
  - a honeypot field and a minimum fill time
  - rate limiting per visitor per form, by a salted hash of the IP (Postgres-backed, with an in-memory fallback)
  - no raw IPs are stored, and the hash is kept with a lead only when a secret salt is set (a hash with a known salt can be reversed)
- **Admin:**
  - HTTP Basic Auth with a constant-time comparison, checked in the proxy and again in the page and export route
  - closed with a 404 when no credentials are configured
  - locked for 10 minutes after 5 wrong passwords from one address; during the lockout even the right password is refused, so guessing learns nothing
  - the CSV export guards against spreadsheet formula injection
- **Secrets:** read only from environment variables. [`.env.example`](.env.example) lists them all with empty values.

### Accessibility
- **Structure:** a skip link, landmarks, one `h1` per page and headings in order.
- **Interaction:** visible focus, keyboard-operable controls (the sliders, the FAQ index and the menu), and tap targets of at least 44px.
- **Forms:** every input has a label, and errors are announced and tied to their fields.
- **Without JavaScript or motion:** forms work with JavaScript off, and content is never hidden when JavaScript is off or reduced motion is set.

## Results

Measured on the production build (`next build && next start`), 19 December 2026.

**Speed** (mobile, throttled to a 4× slower CPU, 150 ms latency and 1.6 Mbps; median of 3 runs for the first three pages):

| Page | Largest paint | Layout shift |
| --- | --- | --- |
| Home | 1.0 s | 0 |
| Dentist | 1.4 s | 0.002 |
| Water damage | 1.6 s | 0 |
| Business class | 1.2 s | 0 |
| Google Ads | 1.3 s | 0 |
| Accounting | 1.1 s | 0 |
| About | 1.2 s | 0 |
| Contact | 1.1 s | 0 |

Google's "good" threshold is 2.5 s. Two fixes found by QA got us there:
- **Fonts:** only the wordmark face is preloaded. This Next.js build preloads every `next/font` family on every route, which cost about 400 KB per page; each page now fetches only its own type.
- **Animation:** nothing on the first screen waits for the scroll-reveal script.

Lighthouse itself could not run here: Chrome 159 records a trace Lighthouse 12/13 can't read (`NO_NAVSTART`), so these figures come from the browser's own paint timings under the same throttling. Run PageSpeed Insights on the live URL for official scores.

**Accessibility:**
- axe-core: **0 violations** on all 11 routes at 390 and 1440 px.
- Every form works with the keyboard, shows errors linked to their fields, and submits without JavaScript.
- Phone, email and footer links are 44 px tap targets. Every other control is at least 24 px (WCAG 2.2 AA).

**Responsive:**
- 11 routes × 6 widths (360, 390, 768, 1024, 1440, 1920): no horizontal overflow, no text cut off, no broken images, no console errors.
- The mobile menu opens, closes with Escape and returns focus.
- The phone call bar stays hidden while the hero, a form or the footer is on screen.

**Links:** 9 internal pages and 33 in-page anchors, none broken.

**Design checks:**
- Every page passes a browser-based design inspector at 390, 768 and 1440 px: headline length, contrast, equal margins, overflow, covered text, motion.
- Two deliberate exceptions: the privacy policy and the 404 page carry no photographs.

Re-run the checks with `npm run test:screens` (needs the production server on port 3100).

## How it was built

1. **Research.** I studied 14 competitor sites across the five trades, for structure, calls to action, lead capture, mobile behaviour and what they leave out. See [docs/competitor-research.md](docs/competitor-research.md). They were reference only; nothing was copied.
2. **Direction per page.** Each page got its own concept, type system and palette, chosen to suit the trade:
   - Dental: soft serif, white and magenta
   - Restoration: condensed capitals, safety orange
   - Air: wine and paper, a boarding pass
   - Digital: a teal board
   - Accounting: green, quiet, on one vertical line
3. **Copy first.** Every page was written as a full copy deck before any markup: real prices, terms and FAQ answers, no lorem ipsum, and no filler like "we are passionate about…".
4. **Build, then measure.** Every page was checked in a real browser at 390, 768 and 1440px for heading lengths, contrast, margins, overflow, covered text and motion, and fixed until clean. A separate pass ran Playwright at six widths (360–1920), plus axe accessibility checks, throttled mobile speed runs and a dead-link crawl.
5. **Independent review.** A reviewer playing an Arascow lead developer marked the site against every line of the brief, using [docs/REQUIREMENTS-CHECKLIST.md](docs/REQUIREMENTS-CHECKLIST.md).

## Run it locally

```bash
npm install
cp .env.example .env.local   # everything is optional locally
npm run dev                  # http://localhost:3000
npm run build && npm start   # the production build
```

Without `DATABASE_URL`, forms still validate, rate-limit and redirect; leads are only logged. To open `/admin/leads`, set `ADMIN_USER` and `ADMIN_PASSWORD`.

## Deploy

1. Import the repository into Vercel.
2. Add Neon from the Vercel Marketplace. It sets `DATABASE_URL`, and the tables are created on first use.
3. Set `ADMIN_USER`, `ADMIN_PASSWORD` and `LEAD_IP_SALT`. Optionally set `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_GSC_VERIFICATION`, `NEXT_PUBLIC_BING_VERIFICATION`, `RESEND_API_KEY` and `LEAD_NOTIFY_TO`.
4. After the first production deploy: submit `/sitemap.xml` in Search Console and Bing Webmaster Tools, then run `node scripts/indexnow.mjs https://<your-domain>`.

What was checked on the live deployment:

- All 8 pages return 200, unknown paths return the 404 page, and `/admin/leads` asks for credentials.
- Canonicals, Open Graph URLs, `robots.txt` and `sitemap.xml` all use the production domain; `/thank-you` is `noindex`.
- Security headers (CSP, HSTS, frame, referrer and permissions policies) are present on every response.
- A test lead sent through the live contact form reached `/thank-you` and was stored in Neon, visible in `/admin/leads`.
- GA4 loads only after consent: no Google request or cookie before "Accept", then page views for both full loads and in-app navigation.
- The site is verified in Google Search Console, and IndexNow accepted all 9 sitemap URLs (HTTP 202).

## Project layout

```
src/app/<route>/page.tsx      one folder per page; each service page has its own CSS module and _components/
src/content/*.ts              the copy deck for each page (all words live here, not in markup)
src/lib/site.ts               the businesses: names, phones, hours, colours
src/lib/schema.ts, seo.ts     JSON-LD builders and the metadata helper
src/lib/leads/, actions/      form definitions, validation, storage, notifications
src/components/shell/         the shared header, footer and phone action bar
src/proxy.ts                  the admin gate
scripts/                      IndexNow submitter and QA scripts
docs/                         competitor research, SEO strategy, requirements checklist, image credits
```

## Credits

The photographs are openly licensed from Wikimedia Commons and Openverse, and none is presented as a Larkhaven location, person or product. Each page credits its own photographs in its footer, and the full list with licences is in [docs/image-credits.md](docs/image-credits.md). Typefaces are self-hosted: Young Serif, Source Serif 4, Anton and Work Sans from Google Fonts under the SIL Open Font License, and Chillax, Boska and General Sans from Fontshare under the ITF Free Font License (free for commercial use).
