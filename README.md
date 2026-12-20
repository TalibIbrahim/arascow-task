# Larkhaven Group

**An eight-page lead-generation site for five service businesses, each with its own design, built to rank and to convert.**

Larkhaven Group is a fictional company made for this assessment. It runs a dentist, a water damage restoration crew and an accounting practice in Carrollton, Texas, a business class travel desk, and a Google Ads agency in London. The brief asked for five service pages with their own visual identity, plus Home, About and Contact, under one consistent header and footer.

> Concept project. The businesses, people, phone numbers and offers are fictional. Phone numbers use the ranges reserved for fiction (555-01xx in the US and 020 7946 0xxx in the UK), addresses stop at the city, and there are no reviews, testimonials, client logos or statistics on the site. Nothing on it should be mistaken for a real Carrollton or London business.

**Live site:** [arascow-task.vercel.app](https://arascow-task.vercel.app) · **Stack:** Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS v4 with CSS modules, Neon Postgres, deployed on Vercel.

[![CI](https://github.com/TalibIbrahim/arascow-task/actions/workflows/ci.yml/badge.svg)](https://github.com/TalibIbrahim/arascow-task/actions/workflows/ci.yml)

---

## Quick tour

**Five minutes on the live site:**

1. Open a service page on a phone, or narrow the browser: [dentist](https://arascow-task.vercel.app/dentist-carrollton-tx), [water damage](https://arascow-task.vercel.app/water-damage-restoration-carrollton-tx), [business class](https://arascow-task.vercel.app/business-class-flights), [Google Ads](https://arascow-task.vercel.app/google-ads-agency-london), [accounting](https://arascow-task.vercel.app/accounting-services-carrollton-tx). Each has its own design, and the same header and footer.
2. Use each page's tool, then look at the form below it. The fare picker, the budget estimator and the quote builder fill the form with what you chose, so the lead arrives with its context.
3. Send the [contact form](https://arascow-task.vercel.app/contact) empty, then with a mistake: the errors are named and tied to their fields. A valid send lands on `/thank-you`. That page is `noindex` and records one GA4 `generate_lead` per send.
4. View the source of any page for the title, description, canonical, Open Graph tags and one JSON-LD graph. Then check [`/sitemap.xml`](https://arascow-task.vercel.app/sitemap.xml) and [`/robots.txt`](https://arascow-task.vercel.app/robots.txt).

**What proves it works:** every push runs the [CI workflow](.github/workflows/ci.yml): lint, type check, production build, then a real browser over 11 routes × 7 widths (320–1920px). The run fails on:
- horizontal overflow, or text that is clipped or spills out of its box
- an axe accessibility violation
- a console error or a broken image
- a dead link or anchor
- an open phone menu that lets keyboard focus escape
- a form, with or without JavaScript, that does not reach `/thank-you`

The badge above is that run.

**Where the reasoning is:**
- [docs/REQUIREMENTS-CHECKLIST.md](docs/REQUIREMENTS-CHECKLIST.md): every line of the brief, with where it is met
- [docs/competitor-research.md](docs/competitor-research.md): the 14 competitor sites
- [docs/seo-strategy.md](docs/seo-strategy.md): keywords, intent and a 90-day plan for each page

### The brief, line by line

| The brief asks for | Where it is |
| --- | --- |
| Five service pages, each with its own intent, audience, structure and design | [The pages](#the-pages) below; one CSS module, copy deck and interactive tool per page |
| Dentist: about the practice, services, why choose us, FAQs, contact | `/dentist-carrollton-tx`: visit planner with prices, a named dentist, insurance and a savings plan, FAQs, booking form |
| Water damage: emergency restoration, extraction, structural drying, emergency contact, trust, FAQs | `/water-damage-restoration-carrollton-tx`: 24/7 call and text, arrival times by ZIP, the four-step process, IICRC drying standard, FAQs, emergency form |
| Business class: "50% OFF on Every Business Class Ticket" as the main selling point | `/business-class-flights`: the H1 is "50% off business class", and a fare picker shows the airline fare struck through beside the half fare |
| Google Ads, London: management, PPC, optimisation, audits, results-focused content | `/google-ads-agency-london`: published pricing, a budget estimator (labelled as an estimate), sectors, process, free audit form |
| Accounting: tax prep, bookkeeping, business accounting, tax planning; trustworthy | `/accounting-services-carrollton-tx`: the next three tax deadlines counted in days, priced services, a named CPA, quote builder |
| Home, About and Contact | `/` routes to all five businesses; `/about` covers the group, its four rules, its people and its founding year; `/contact` has a direct line for each business and one routed form |
| Competitor research | [docs/competitor-research.md](docs/competitor-research.md) |
| Unique layouts, clean type, subtle animation, good images, strong heroes | No shared hero or section layout; CSS-only motion that respects reduced motion; openly licensed photos sized to their crops |
| Consistent header and footer | `src/components/shell/`, themed per page |
| Responsive on phone, tablet, laptop and desktop | Tested at 320, 360, 390, 768, 1024, 1440 and 1920px in CI; 44px tap targets; a compact cookie banner and a call bar on phones |
| SEO structure, headings, image alt text, internal links | Keyword-plus-location URLs, one `h1` per page and no skipped levels, alt text on every meaningful image, keyword anchors in the footer and between related services |
| Fast loading | Static pages, no animation library; largest paint 1.2–2.0 s on a throttled phone, at 2× and 3× density ([Results](#results)) |
| Working forms with success handling | Server Actions with server-side validation, honeypot, rate limit, `/thank-you`; they work without JavaScript |
| Technical SEO, GA and Search Console | Canonicals, Open Graph, JSON-LD, sitemap with images, robots, real 404; GA4 behind Consent Mode v2; Search Console verified on the live site |
| Final testing | [Results](#results) and the CI workflow |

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
| [About](src/app/about/page.tsx) | Four rules every business keeps | A table showing each rule against each business, every cell repeating a promise made on that business's own page; then the people who keep them |
| [Contact](src/app/contact/page.tsx) | One directory, one form | Direct lines for all five teams, plus a general form routed by team |

Plus a privacy policy, a `/thank-you` page (not indexed) and a custom 404.

## Technical details

### Search
- **URLs written the way people search:** keyword plus location (`/dentist-carrollton-tx`, `/google-ads-agency-london`).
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
- **A call to action on every first screen,** including a 375×667 phone: each service hero's own call or book button is above the fold.
- **A call bar on phones** with tap-to-call. It steps aside while the hero's own buttons, a form or the footer is on screen, since each has its own call to action, so it never covers one.
- **Attribution on every lead:** landing page, referrer, UTM tags and the Google Ads click ID (`gclid`).
- **Where leads go:** they're stored in Neon Postgres, readable at a password-protected `/admin/leads` page with a CSV export, and optionally emailed (Resend) or posted to a webhook (Zapier, Make or a CRM).
- **Analytics:** GA4 `generate_lead` (once per send) and `click_to_call` events, behind Consent Mode v2.

### Speed
- **Static pages at build time:** every page is static HTML served from Vercel's CDN.
- **Light on JavaScript:** no animation library, no 3D and no carousel script. Motion is CSS transforms and opacity, plus one shared IntersectionObserver.
- **Images:**
  - `next/image` serves AVIF or WebP at responsive sizes
  - hero images are preloaded, everything else is lazy-loaded
  - archive photos are stored at up to 1920px; Unsplash photos are loaded from Unsplash (as its API terms ask) and resized by `next/image`, which is allowed to fetch only those exact photo paths
- **Fonts:** self-hosted through `next/font`, with one or two families per page.

### Security
- **Strict headers:** a Content Security Policy, HSTS, `frame-ancestors 'none'`, `nosniff`, a strict referrer policy and a permissions policy.
- **Forms:**
  - Server Actions with server-side validation (zod)
  - a honeypot field: a bot that fills it sees a normal thank-you page, but nothing is stored or sent and no conversion is counted
  - a minimum fill time: a complete form sent within 2.5 seconds of the page opening is asked to send once more, so a person using autofill is never silently dropped
  - rate limiting per visitor per form, by a salted hash of the IP (Postgres-backed, with an in-memory fallback); only valid sends count, so someone fixing typos is never locked out
  - no raw IPs are stored, and the hash is kept with a lead only when a secret salt is set (a hash with a known salt can be reversed)
- **Admin:**
  - HTTP Basic Auth with a constant-time comparison, checked in the proxy and again in the page and export route
  - closed with a 404 when no credentials are configured
  - locked for 10 minutes after 5 wrong passwords from one address; during the lockout even the right password is refused, so guessing learns nothing
  - the CSV export guards against spreadsheet formula injection
- **Secrets:** read only from environment variables. [`.env.example`](.env.example) lists them all with empty values.

### Accessibility
- **Structure:** a skip link, landmarks, one `h1` per page and headings in order.
- **Interaction:** visible focus, keyboard-operable controls (the sliders, the FAQ lists, the swipe rows and the menu), and tap targets of at least 44px.
- **Forms:** every input has a label; errors are the site's own (not the browser's bubbles), announced, tied to their fields, and focus moves to the first one. Without JavaScript the browser's checks take over.
- **Without JavaScript or motion:** forms work with JavaScript off, and content is never hidden when JavaScript is off or reduced motion is set.

## Results

Measured on the production build (`next build && next start`), 20 December 2026.

**Speed** (a 412 px phone, throttled to a 4× slower CPU, 150 ms latency and 1.6 Mbps; median of 3 warm runs, at 2× and 3× screen density):

| Page | Largest paint, 2× | Largest paint, 3× | Largest element |
| --- | --- | --- | --- |
| Home | 1.2 s | 1.2 s | intro text |
| About | 1.4 s | 1.3 s | hero photo |
| Contact | 1.3 s | 1.3 s | intro text |
| Dentist | 1.5 s | 1.6 s | hero photo |
| Water damage | 1.9 s | 2.0 s | hero photo (rippling floodwater, detail-heavy, served at quality 60) |
| Business class | 1.4 s | 1.5 s | hero photo |
| Google Ads | 1.5 s | 1.6 s | hero photo |
| Accounting | 1.3 s | 1.4 s | hero photo |

Layout shift was 0 on the pages the QA script measures (Home, Dentist, Business class).

Google's "good" threshold is 2.5 s. Two fixes found by QA got us there:
- **Fonts:** only the wordmark face is preloaded. This Next.js build preloads every `next/font` family on every route, which cost about 400 KB per page; each page now fetches only its own type.
- **Animation:** nothing on the first screen waits for the scroll-reveal script.

Lighthouse itself could not run here: Chrome 159 records a trace Lighthouse 12/13 can't read (`NO_NAVSTART`), so these figures come from the browser's own paint timings under the same throttling. Run PageSpeed Insights on the live URL for official scores.

**Accessibility:**
- axe-core: **0 violations** on all 11 routes at 390 and 1440 px.
- Every form works with the keyboard, shows errors linked to their fields, and submits without JavaScript.
- Every link and control is at least a 44 px tap target on touch screens, and no text is under 12 px (the QA run reports none).
- The phone menu moves focus inside it and keeps it there (the page behind is inert), closes with Escape and hands focus back to the menu button.

**Responsive:**
- 11 routes × 7 widths (320, 360, 390, 768, 1024, 1440, 1920): no horizontal overflow, no text cut off or spilling out of its box, no broken images, no console errors.
- Every photo is served at least as large as its crop needs on a 2× phone screen.
- The phone call bar stays hidden while the hero's own buttons, a form or the footer is on screen.
- The cookie banner never covers a first screen's call to action. It appears on the first scroll or Tab key (Google's tag still loads only after a choice), sits above the phone call bar, and is one row on a phone held sideways.

**Links:** 9 internal pages and 33 in-page anchors, none broken.

**Design checks:**
- Every page passes a browser-based design inspector at 390, 768 and 1440 px: headline length, contrast, equal margins, overflow, covered text, motion.
- Two deliberate exceptions: the privacy policy and the 404 page carry no photographs.

Re-run the checks with `npm run test:screens` (needs the production server on port 3100); add `--strict` to fail on any blocking issue, as CI does.

## How it was built

1. **Research.** I studied 14 competitor sites across the five trades, for structure, calls to action, lead capture, mobile behaviour and what they leave out. See [docs/competitor-research.md](docs/competitor-research.md). They were reference only; nothing was copied.
2. **Direction per page.** Each page got its own concept, type system and palette, chosen to suit the trade:
   - Dental: soft serif, white and magenta
   - Restoration: condensed capitals, safety orange
   - Air: wine and paper, a boarding pass
   - Digital: a teal board
   - Accounting: green, quiet, everything on one left edge
3. **Copy first.** Every page was written as a full copy deck before any markup: real prices, terms and FAQ answers, no lorem ipsum, and no filler like "we are passionate about…".
4. **Build, then measure.** Every page was checked in a real browser at 390, 768 and 1440px for heading lengths, contrast, margins, overflow, covered text and motion, and fixed until clean. A separate pass ran Playwright at seven widths (320–1920), plus axe accessibility checks, throttled mobile speed runs and a dead-link crawl. That pass now runs in CI on every push.
5. **Review rounds.** The live site was checked against every line of the brief, using [docs/REQUIREMENTS-CHECKLIST.md](docs/REQUIREMENTS-CHECKLIST.md), and every page was tested at nine widths for layout and design. Each round's findings were fixed, and the QA script was extended to catch that kind of fault next time: text spilling out of a card at tablet width, the 320px phone, focus escaping the menu.

### Deliberate choices

- **No reviews, testimonials, client logos or statistics.** The businesses are fictional, so any of these would be invented. Trust comes from what a real business could publish: prices, named people and their stated credentials, opening hours, guarantees and how the work is done.
- **No street addresses or map embeds.** Addresses stop at the city, so no real Carrollton or London address is implied.
- **The Google Ads estimator is labelled as an estimate.** It uses typical cost-per-click and conversion rates for each sector, shows its sum, and claims no client results.
- **Photographs are openly licensed:** archive and Creative Commons photos plus Unsplash photos, credited on each page and in [docs/image-credits.md](docs/image-credits.md). None shows a person presented as staff. With a real client, these would be replaced by the business's own photography.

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
scripts/                      IndexNow submitter, QA (scripts/qa/screens.mjs), photo-credit generator
.github/workflows/ci.yml      lint, type check, build and browser QA on every push
docs/                         competitor research, SEO strategy, requirements checklist, image credits
```

## Credits

The photographs are openly licensed from Wikimedia Commons, Openverse and Unsplash, and none is presented as a Larkhaven location, person or product. Each page credits its own photographs in its footer, and the full list with licences is in [docs/image-credits.md](docs/image-credits.md). Typefaces are self-hosted: Young Serif, Source Serif 4, Anton and Work Sans from Google Fonts under the SIL Open Font License, and Chillax, Boska and General Sans from Fontshare under the ITF Free Font License (free for commercial use).
