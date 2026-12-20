# Requirements checklist

Every requirement in the task brief, with where it is met. The IDs group the brief by theme: **O** overall, **P** pages, **R** research, **D** design, **M** mobile, **S** SEO and technical, **F** final checks.

Status: ✅ done · 🟡 partly done, see the note · ⏳ waiting on deployment.

## Overall

| ID | Requirement | Status | Evidence |
| --- | --- | --- | --- |
| O1 | Five service pages, each with its own intent, audience, content structure and design | ✅ | Each page has its own copy deck in `src/content/`, its own CSS module and its own interactive tool. See the table in the [README](../README.md#the-pages). |
| O2 | Original, not copied | ✅ | All copy was written for this project. Competitor sites were studied for structure only ([competitor-research.md](competitor-research.md)). Photographs are openly licensed and credited. |

## Pages

| ID | Requirement | Status | Evidence |
| --- | --- | --- | --- |
| P1 | **Dentist, Carrollton TX:** services, treatments, benefits, trust signals, CTAs; About the Practice, Our Services, Why Choose Us, FAQs, Contact | ✅ | `/dentist-carrollton-tx` has these sections: "We explain first, then treat" (about the practice and the dentist), "Our dental services" (six treatments), "Your first visit, step by step", "What will my visit cost?" (visit planner with prices), "Why patients choose us" (insurance, the $29 plan, 0% financing, Saturdays, Spanish and Korean spoken, help for nervous patients), eight FAQs, and "Book your visit" (booking form). |
| P2 | **Water damage, Carrollton TX:** emergency restoration, water extraction, structural drying and related services; emergency contact options, benefits, trust factors, FAQs | ✅ | `/water-damage-restoration-carrollton-tx` has: the hour-by-hour timeline, "First, you call." (the process), five services (extraction, drying, pipes, mold, insurance), "Why Carrollton calls us" (24/7, IICRC S500, written scope, one team), the coverage area, seven FAQs, and the emergency form plus call buttons. |
| P3 | **Business class:** "50% OFF on Every Business Class Ticket" as the main selling point; deals, destinations, booking help, benefits, lead capture, premium design | ✅ | `/business-class-flights`: the 50% claim is the hero, the title, the social image and the schema Offer. The fare picker shows the airline's fare beside the half fare for 14 routes. The page also has a destinations row, "What business class includes", "How the 50% works" (booking help), the terms in full, seven FAQs, and a quote form prefilled from the picker. |
| P4 | **Google Ads, London:** management, PPC campaigns, optimisation, audits, lead generation; benefits, process, results-focused content, FAQs, CTAs | ✅ | `/google-ads-agency-london` has: "PPC management, done for you" (five campaign types), a budget estimator (enquiries and cost per enquiry by sector), "Audit, rebuild, grow", "Lead generation, sector by sector" (how each sector is run), published pricing and terms, seven FAQs, and a free audit form. |
| P5 | **Accounting, Carrollton TX:** tax preparation, bookkeeping, business accounting, tax planning and more; professional, trustworthy feel | ✅ | `/accounting-services-carrollton-tx` has: the live deadline panel, the quote builder, "Our accounting services" (tax preparation, bookkeeping, business accounting, tax planning, payroll, franchise tax, IRS letters, each with a price), a named CPA, the forms filed, "How a year with us goes", seven FAQs, and the consultation form. |
| P6 | Home introduces all five services and links to each | ✅ | `/`: the folder drawer in the hero (five links) and the services index, which shows each business's prices and a link to it. |
| P7 | About: business, purpose, values, credibility | ✅ | `/about`: what the group is, the four rules against each business, the people behind each business and the founding year (2014), the five businesses with their hours and phones, and an honest note that this is a concept. |
| P8 | Contact: contact options and a working form | ✅ | `/contact`: the phone, email and hours for every business, plus a general form routed by team. It redirects to `/thank-you` on success. |

## Research

| ID | Requirement | Status | Evidence |
| --- | --- | --- | --- |
| R1 | Study the 14 competitor sites (structure, layout, colour, content, navigation, UX, lead capture, CTAs, features, mobile) | ✅ | [competitor-research.md](competitor-research.md). Two sites could not be fetched (one has an expired domain); this is recorded in the document. |
| R2 | Use them for reference only | ✅ | The findings shaped what each page includes (for example, published prices, which most competitors hide). No layout, text or image was copied. |

## Design

| ID | Requirement | Status | Evidence |
| --- | --- | --- | --- |
| D1 | Unique layouts | ✅ | No two pages share a hero or a section composition. |
| D2 | Clean typography and professional colours | ✅ | One or two typefaces per page, and one accent colour per business. |
| D3 | Subtle animation and hover effects | ✅ | Scroll reveals, hero entrances and hover feedback. Hover effects apply only on devices that can hover. |
| D4 | Smooth scrolling and transitions | ✅ | Smooth in-page scrolling and CSS transitions on interactive elements. `prefers-reduced-motion` is respected. |
| D5 | Professional icons and good images | ✅ | Lucide icons. Openly licensed photographs (Wikimedia Commons, Openverse) served through `next/image`. |
| D6 | Strong heroes and clear CTAs | ✅ | Every hero states the service and the place and carries one primary action. On phones a call bar takes over once the hero's own buttons have scrolled away. |
| D7 | Easy navigation with consistent spacing and hierarchy | ✅ | A shared header with a Services menu, a skip link, and spacing set by tokens. |
| D8 | Same header and footer everywhere | ✅ | `src/components/shell/`. The structure is shared; each page's colours pass through to it. |
| D9 | Each service page has its own look | ✅ | Its own palette, typefaces and composition. See the README for each page's direction. |

## Mobile

| ID | Requirement | Status | Evidence |
| --- | --- | --- | --- |
| M1 | Works on desktop, laptop, tablet and phone | ✅ | Tested at 320, 360, 390, 768, 1024, 1440 and 1920px (`scripts/qa/`). |
| M2 | Mobile menu, readability, image sizing, buttons, forms, speed | ✅ | A full-screen menu that Escape closes and that returns focus. Body text is at least 16px. Tap targets are at least 44px. Images are served at responsive sizes. Forms are single-column on phones. |

## SEO and technical

| ID | Requirement | Status | Evidence |
| --- | --- | --- | --- |
| S1 | SEO-friendly structure and URLs | ✅ | Keyword-plus-location URLs and a flat architecture. See [seo-strategy.md](seo-strategy.md). |
| S2 | Correct H1/H2/H3 order | ✅ | One `h1` per page, and no skipped levels. Checked in the technical SEO audit. |
| S3 | Optimised images with alt text | ✅ | AVIF or WebP at responsive sizes, with preloaded heroes and descriptive alt text. Decorative images use `alt=""`. |
| S4 | Fast loading and clean code | ✅ | All pages are static, there is no animation library, and the JavaScript is small. Largest paint 1.1–2.0 s on a throttled mobile connection; layout shift 0 on the pages measured. See README › Results. |
| S5 | Mobile-first | ✅ | Styles are written for phones first, with `min-width` media queries. |
| S6 | Internal links between pages | ✅ | Header and footer links to every service, with keyword anchors, plus cross-links between related services in the page copy. |
| S7 | Working forms with success confirmation | ✅ | Server Actions that validate on the server, a honeypot, rate limiting, accessible errors, and the `/thank-you` page. They also work without JavaScript. |
| S8 | Basic technical SEO | ✅ | Titles, descriptions, canonicals, Open Graph images, JSON-LD, `sitemap.xml` with images, `robots.txt`, noindex where it belongs, and a real 404. |
| S9 | Ready for Google Analytics and Search Console | ✅ ⏳ | GA4 with Consent Mode v2, the `generate_lead` and `click_to_call` events, and Search Console and Bing verification by environment variable. The properties are connected after deployment. |

## Final checks

| ID | Requirement | Status | Evidence |
| --- | --- | --- | --- |
| F1 | A complete eight-page site | ✅ | Home, About, Contact and the five service pages, plus the privacy policy, thank-you page and 404. |
| F2 | Distinct designs | ✅ | D1 and D9 |
| F3 | Responsive | ✅ | M1 and M2 |
| F4 | Links, buttons and forms working | ✅ | A dead-link crawl and form submissions in the QA run. |
| F5 | Light animations | ✅ | CSS only, using transform and opacity. |
| F6 | Original content | ✅ | O2 |
| F7 | Final testing | ✅ | Playwright at seven widths (`npm run test:screens`), axe (0 violations), throttled mobile speed runs, a dead-link crawl, a technical SEO audit, and an independent review against this checklist. |
| F8 | Not template-looking | ✅ | Each page is built around an idea from its own trade, such as a boarding pass, the tax calendar or a filing drawer. |
| F9 | Design, UX, lead generation and speed first | ✅ | See the README sections on lead generation and speed. |
