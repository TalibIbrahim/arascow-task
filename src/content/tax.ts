import type { Faq } from "@/lib/schema";

/*
 * Larkhaven Tax & Accounting: page copy (US English).
 * Deadlines are the 2027 federal and Texas dates, already moved off
 * weekends and holidays; fees feed the quote builder and the FAQ.
 */

export const taxMeta = {
  title: "Accountant in Carrollton, TX | Tax Preparation & Bookkeeping",
  description:
    "Tax preparation, bookkeeping, payroll and Texas franchise tax for families and small businesses in Carrollton, TX. Fixed fees agreed before work starts.",
};

export const hero = {
  lines: ["Your accountant", "in Carrollton, Texas"],
  lead: "Tax returns, bookkeeping and payroll for families and small businesses in Carrollton and North Dallas, at a fixed fee agreed before we start.",
  /** The same facts the About section states, brought up to the first screen */
  trust: { name: "Marcus Ellison, CPA", facts: ["14 years preparing Texas returns", "Signs every return we file"] },
  photoCaption: "Downtown Carrollton, where our office is: South Broadway, a short walk from the square.",
};

/** Deadlines, with weekend dates already moved to the next business day. */
export type Deadline = { date: string; label: string; who: string };

export const deadlines: Deadline[] = [
  { date: "2027-01-15", label: "Fourth-quarter estimated tax", who: "Self-employed and investors" },
  { date: "2027-02-01", label: "W-2 and 1099-NEC forms", who: "Employers and businesses paying contractors" },
  { date: "2027-03-15", label: "S-corporation and partnership returns", who: "Forms 1120-S and 1065" },
  { date: "2027-04-15", label: "Individual and C-corporation returns", who: "Forms 1040 and 1120, plus Q1 estimates" },
  { date: "2027-05-17", label: "Texas franchise tax report", who: "Every LLC and corporation in Texas" },
  { date: "2027-06-15", label: "Second-quarter estimated tax", who: "Self-employed and investors" },
  { date: "2027-09-15", label: "Extended business returns", who: "Forms 1120-S and 1065, plus Q3 estimates" },
  { date: "2027-10-15", label: "Extended individual returns", who: "Form 1040 on extension" },
  { date: "2028-01-18", label: "Fourth-quarter estimated tax", who: "Self-employed and investors" },
];

export type QuoteEntity = { id: string; label: string; form: string; base: number };

export const builder = {
  heading: "Build your quote",
  entities: [
    { id: "individual", label: "Individual", form: "Form 1040 tax return", base: 350 },
    { id: "sole", label: "Sole proprietor", form: "Form 1040 with Schedule C", base: 650 },
    { id: "llc", label: "LLC or partnership", form: "Form 1065 partnership return", base: 1200 },
    { id: "scorp", label: "S-corporation", form: "Form 1120-S return", base: 1500 },
  ] satisfies QuoteEntity[],
  bookkeeping: 250,
  payrollBase: 60,
  payrollPerEmployee: 8,
  franchise: 150,
  blocks: [
    {
      line: "Start with who is filing.",
      body: "A personal return, a sole proprietor's Schedule C or a business return. The fee is fixed by the form, not by the hour.",
    },
    {
      line: "Add monthly bookkeeping.",
      body: "We reconcile your bank and card accounts every month in QuickBooks Online or Xero, so tax time is a short meeting rather than a shoebox.",
    },
    {
      line: "Add payroll if you have staff.",
      body: "Paychecks, federal deposits and quarterly Forms 941, plus Texas Workforce Commission unemployment reports. Texas has no state income tax to withhold.",
    },
    {
      line: "Texas franchise tax, done.",
      body: "Every LLC and corporation in Texas files a franchise tax report or an information report each May, even when no tax is due.",
    },
  ],
  note: "Sample fees for illustration. Your fixed quote follows a free 20-minute consultation.",
};

export const about = {
  paragraph:
    "Larkhaven Tax & Accounting works from an office a short walk from the square in Downtown Carrollton. We prepare returns for families and keep the books for small businesses across Carrollton, Farmers Branch, Addison and Coppell, and you talk to the same accountant every year. Marcus Ellison, CPA, has prepared Texas returns for fourteen years and signs every return we file.",
  facts: [
    { label: "Your accountant", value: "Marcus Ellison, CPA" },
    { label: "Office", value: "Downtown Carrollton, TX 75006" },
    { label: "Hours", value: "Mon–Fri 8:30am–5:30pm" },
    { label: "Tax season", value: "Saturdays 9am–1pm, Jan to Apr" },
  ],
  filesHeading: "What we file",
  files: [
    { name: "Form 1040", when: "Yearly" },
    { name: "Schedule C", when: "Yearly" },
    { name: "Form 1065", when: "Yearly" },
    { name: "Form 1120-S", when: "Yearly" },
    { name: "Form 1120", when: "Yearly" },
    { name: "Form 1040-ES", when: "Quarterly" },
    { name: "Form 941", when: "Quarterly" },
    { name: "Form 940", when: "Yearly" },
    { name: "W-2 and 1099-NEC", when: "January" },
    { name: "Texas franchise tax", when: "May" },
    { name: "Texas sales and use tax", when: "Monthly or quarterly" },
    { name: "TWC unemployment tax", when: "Quarterly" },
  ],
};

export const process = {
  heading: "How a year with us goes",
  steps: [
    {
      run: "To begin,",
      body: "a free 20-minute call or visit. We look at last year's return and your books, then send a fixed quote in writing.",
    },
    {
      run: "Within a week,",
      body: "you upload documents to a secure portal from your phone. No printing, no envelopes.",
    },
    {
      run: "Before each deadline,",
      body: "we send a reminder and a draft to review. Nothing is filed until you have approved it, and you keep a copy of every filing.",
    },
    {
      run: "All year,",
      body: "you can ask a question by email or phone without a meter running. It's in the fee.",
    },
  ],
};

export const services = {
  heading: "Our accounting services",
  items: [
    {
      name: "Tax preparation",
      body: "Federal returns for individuals, sole proprietors, partnerships and S- and C-corporations, filed electronically.",
      price: "From $350",
    },
    {
      name: "Bookkeeping",
      body: "Bank and card accounts reconciled every month in QuickBooks Online or Xero, with a profit and loss statement you can read.",
      price: "From $250 a month",
    },
    {
      name: "Business accounting",
      body: "Year-end accounts, balance sheets and the figures your bank or lender asks for when you apply for credit.",
      price: "Quoted after consultation",
    },
    {
      name: "Tax planning",
      body: "Quarterly estimates worked out for you, an S-corporation analysis when profits grow, and a mid-year check so April holds no surprises.",
      price: "Quoted after consultation",
    },
    {
      name: "Payroll",
      body: "Paychecks, federal deposits, Forms 941 and 940, year-end W-2s and Texas Workforce Commission reports.",
      price: "From $60 a month",
    },
    {
      name: "Texas franchise tax",
      body: "The annual franchise tax report or information report that every Texas LLC and corporation files in May.",
      price: "$150 a year",
    },
    {
      name: "IRS letters and back taxes",
      body: "Late returns prepared, payment plans set up and IRS notices answered on your behalf.",
      price: "Quoted after consultation",
    },
  ],
};

export const faqs: Faq[] = [
  {
    q: "How much does tax preparation cost in Carrollton?",
    a: "Our fees start at $350 for an individual return and $650 with a Schedule C for a sole proprietor. Business returns start at $1,200. You get a fixed quote before we begin.",
  },
  {
    q: "Does Texas have a state income tax?",
    a: "No. Texas has no personal state income tax, so most families file only a federal return. Businesses still face the Texas franchise tax and sales tax.",
  },
  {
    q: "Do I have to file a Texas franchise tax report?",
    a: "Yes, if you have an LLC or corporation in Texas. Most small businesses owe no franchise tax because their revenue is under the threshold, but they still file an information report by May 15 each year, or the next business day when the 15th falls on a weekend.",
  },
  {
    q: "Should my LLC elect S-corporation status?",
    a: "Often, once profits pass roughly $60,000 to $80,000 a year, because it can lower self-employment tax. It also adds payroll and a separate return, so we run the numbers with you first.",
  },
  {
    q: "Can you help if I'm behind on filing?",
    a: "Yes. We prepare late returns, set up payment plans with the IRS and answer IRS letters on your behalf. Most people are further from trouble than they fear.",
  },
  {
    q: "Which bookkeeping software do you use?",
    a: "QuickBooks Online and Xero. If you use something else, we can work with it or move you across at the start of a year.",
  },
  {
    q: "Do I need to come into the office?",
    a: "No. Most clients work with us by phone and secure upload. You're welcome at the office in Downtown Carrollton whenever you prefer to meet.",
  },
];

export const contact = {
  prompt: ["Tax season is easier booked early.", "Tell us what you need."],
  next: "We reply within one business day with a time for your free consultation.",
};
