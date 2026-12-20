import type { Faq } from "@/lib/schema";

/*
 * Larkhaven Digital: page copy. UK English (organisation, optimise, £).
 * Prices, terms and FAQ answers here are the single source for the page,
 * its JSON-LD and the budget estimator.
 */

export const adsMeta = {
  title: "Google Ads Agency London | PPC Management & Free Audit",
  description:
    "Google Ads agency in London: Search, Performance Max and Shopping campaigns run by specialists in Shoreditch. Free account audit, 30-day rolling terms.",
};

export const hero = {
  name: "Google Ads agency, London",
  statement: "Google Ads built to bring in enquiries, run from Shoreditch.",
  offer: "From £450 a month on 30-day terms, with a free audit of your account in two working days.",
  links: [
    { label: "Services", href: "#services" },
    { label: "Budget calculator", href: "#estimate" },
    { label: "Pricing", href: "#pricing" },
    { label: "Questions", href: "#faq" },
  ],
  // Every campaign type named here has its own row under Services
  facts: ["Search", "Performance Max", "Shopping", "YouTube"],
  // Each promise with the term behind it, as the pricing section states it
  rail: [
    { name: "Free account audit", line: "Findings in two working days, yours to keep" },
    { name: "30-day rolling contract", line: "No set-up fee and no minimum term" },
    { name: "You own the account", line: "Ad spend goes from you straight to Google" },
    { name: "Weekly report in plain English", line: "And a call with your specialist each month" },
  ],
};

export const services = {
  heading: ["PPC management,", "done for you"],
  body: "We build and manage Google Ads accounts for London businesses that need enquiries and sales, not impressions. One specialist runs your account from start to finish.",
  rows: [
    {
      name: "Search campaigns",
      body: "Ads on the searches your customers type, written around the exact words they use and the pages they land on.",
      terms: ["Keyword research", "Responsive search ads", "Negative keyword lists"],
    },
    {
      name: "Performance Max",
      body: "Google's all-channel campaigns, fed with your best audience signals and assets so the machine learns from good data.",
      terms: ["Asset groups", "Audience signals", "Brand exclusions"],
    },
    {
      name: "Shopping",
      body: "Product ads built from a clean Merchant Center feed, with titles and prices that win the click.",
      terms: ["Feed optimisation", "Product groups", "Return on ad spend targets"],
    },
    {
      name: "YouTube ads",
      body: "Short video ads shown to people in your market before they search, judged on the enquiries they lead to, not on views.",
      terms: ["Video ad scripts", "Audience targeting", "Demand Gen campaigns"],
    },
    {
      name: "Conversion tracking",
      body: "Calls, forms and sales measured properly in Google Analytics 4 and Google Ads, so bids follow real results.",
      terms: ["Google Tag Manager", "Enhanced conversions", "Offline imports"],
    },
    {
      name: "Landing pages",
      body: "Pages written and tested for the ad that sends people there. Better pages lower the cost of every click.",
      terms: ["Message match", "A/B tests", "Page speed"],
    },
  ],
};

export type Sector = { id: string; label: string; cpc: number; cvr: number };

export const estimate = {
  heading: "What could your budget buy?",
  note: "An illustration using typical UK cost per click and conversion rates for each sector. Your audit gives figures for your own account.",
  sectors: [
    { id: "legal", label: "Legal services", cpc: 6.4, cvr: 0.05 },
    { id: "home", label: "Home services and trades", cpc: 3.2, cvr: 0.09 },
    { id: "health", label: "Dental and private health", cpc: 3.6, cvr: 0.07 },
    { id: "b2b", label: "B2B services and software", cpc: 5.1, cvr: 0.03 },
    { id: "property", label: "Property and lettings", cpc: 2.2, cvr: 0.04 },
    { id: "retail", label: "Online retail", cpc: 0.9, cvr: 0.025 },
  ] satisfies Sector[],
  min: 500,
  max: 20000,
  step: 250,
  initial: 3000,
};

export const process = {
  heading: "Audit, rebuild, grow",
  stages: [
    { name: "Audit first", body: "A free review of your account, tracking and landing pages. You keep the findings either way.", imageKey: "laptop" },
    // Canary Wharf, cranes and all, for the rebuild; the sharper More London photo takes the largest tile
    { name: "Then rebuild", body: "We fix tracking, restructure campaigns and cut wasted spend, usually in the first two weeks.", imageKey: "canary" },
    { name: "And grow", body: "Once enquiries cost what they should, we raise budget on what works and test the rest.", imageKey: "moreLondon" },
  ],
};

export const sectors = {
  heading: "Lead generation, sector by sector",
  items: [
    { name: "Legal services", line: "Clicks cost the most here, so each one lands on a page for that case type." },
    { name: "Dental and health", line: "Campaigns by treatment, with bookings tracked to the appointment." },
    { name: "Home services", line: "Call ads in opening hours, targeted around where your vans go." },
    { name: "B2B software", line: "Long buying cycles, so we optimise for qualified demos, not form fills." },
    { name: "Property", line: "Separate campaigns for buyers, sellers and landlords, each with its own page." },
    { name: "Online retail", line: "Shopping and Performance Max, fed from a clean product feed." },
    { name: "Hospitality", line: "Bookings tracked to the table or room, with ads timed to when people book." },
  ],
};

export const pricing = {
  heading: "Pricing",
  fee: "£450",
  feeNote: "a month for accounts spending up to £3,750 a month on ads, then 12% of ad spend.",
  included: ["A named specialist", "Campaign build or rebuild", "Conversion tracking set-up", "Weekly report and a monthly call"],
  terms: "No set-up fee. 30 days' notice, no minimum term. Ad spend is paid by you, directly to Google.",
};

export const faqs: Faq[] = [
  {
    q: "How much should I spend on Google Ads?",
    a: "Enough to get at least 30 to 50 conversions a month, so Google's bidding has data to learn from. For many London service businesses that means £1,500 to £5,000 a month. The calculator above gives a first idea for your sector.",
  },
  {
    q: "How soon will I see results?",
    a: "Clicks start the day campaigns go live. Expect two to four weeks for smart bidding to settle, and around three months before you can judge cost per enquiry fairly.",
  },
  {
    q: "Do I own my Google Ads account?",
    a: "Yes, always. The account, the data and the tracking stay in your name. We work as a manager with access you can remove at any time.",
  },
  {
    q: "What's in the free audit?",
    a: "A look at your account structure, search terms, tracking, wasted spend and landing pages, with a written list of what to fix first. It takes us about two working days.",
  },
  {
    q: "Do you tie me into a contract?",
    a: "No. There's no minimum term: the service rolls monthly and you can stop with 30 days' notice.",
  },
  {
    q: "Can you work with businesses outside London?",
    a: "Yes. Most of our accounts are in London, but we run campaigns anywhere in the UK and for UK businesses selling abroad.",
  },
  {
    q: "What's the difference between Google Ads and SEO?",
    a: "Google Ads buys a place at the top of the results straight away and stops when you stop paying. SEO earns places in the unpaid results over months. Most businesses do best with both, and ads show you which searches are worth ranking for.",
  },
];

export const marquee = "Google Ads management in London. Free audit. No long contracts. You own the account.";

export const cta = {
  heading: "Get your free audit",
  body: "Send your website and we'll review your Google Ads account, tracking and landing pages within two working days.",
  // The same scope as the FAQ answer "What's in the free audit?"
  covers: {
    heading: "What the audit covers",
    items: ["Account structure and settings", "Search terms and wasted spend", "Conversion tracking", "Landing pages", "A written list of what to fix first"],
    note: "About two working days. You keep the findings either way.",
  },
};
