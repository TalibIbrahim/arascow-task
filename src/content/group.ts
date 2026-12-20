import type { DivisionKey } from "@/lib/site";

/*
 * Larkhaven Group: About and Contact copy.
 * Every cell in the rules table repeats a promise made on that business's own
 * page, so the two never disagree.
 */

export const aboutMeta = {
  title: "About Larkhaven Group | Five Businesses, One Way of Working",
  description:
    "The four rules shared by Larkhaven's dentist, restoration crew and accountant in Carrollton, TX, and its travel desk and Google Ads agency in London.",
};

export const aboutHero = {
  lines: ["One group,", "five businesses"],
  lead: "Larkhaven Group runs five specialist businesses on two sides of the Atlantic. Each has its own team, hours and phone number. They share four rules, written down and checked from Carrollton.",
};

export const rules: { name: string; cells: Record<DivisionKey, string> }[] = [
  {
    name: "The price is in writing first",
    cells: {
      dental: "Prices for every common visit on the page, and a written plan before treatment.",
      restoration: "A written scope, priced in Xactimate, before repairs begin.",
      air: "Your quote names the airline, the flight number and the fare before you pay.",
      digital: "£450 a month for spend up to £3,750, published on the page.",
      tax: "A fixed quote in writing after a free 20-minute consultation.",
    },
  },
  {
    name: "A person answers",
    cells: {
      dental: "The front desk, with Spanish spoken every day and Korean on weekdays.",
      restoration: "A coordinator, 24 hours a day, who texts you the technician's name.",
      air: "The London travel desk, with a quote within two hours.",
      digital: "A named specialist, with a weekly report and a monthly call.",
      tax: "The same accountant every year, by phone or email.",
    },
  },
  {
    name: "Nothing happens until you approve it",
    cells: {
      dental: "The plan says what insurance should cover and what can wait.",
      restoration: "Nothing beyond the emergency work starts without your signature.",
      air: "Change and refund rules are shown before you pay.",
      digital: "No set-up fee, no minimum term, 30 days' notice.",
      tax: "Nothing is filed until you've approved the draft.",
    },
  },
  {
    name: "The paperwork is yours",
    cells: {
      dental: "You take the written plan home with every price on it.",
      restoration: "A photo and moisture log for your insurance claim.",
      air: "The airline's e-ticket and booking reference, in your name.",
      digital: "The account, the data and the tracking stay in your name.",
      tax: "You keep a copy of every return we file.",
    },
  },
];

/*
 * The people already named on the site, with only what their own pages say:
 * the founder's letter on the home page, Dr. Raman on the dental page and
 * Marcus Ellison on the accounting page.
 */
export const people: {
  heading: string;
  lead: string;
  list: { name: string; role: string; division?: DivisionKey; line: string }[];
  note: string;
} = {
  heading: "The people behind the rules",
  lead: "Founded in Carrollton in 2014. Each business is run by specialists in its own field, and these are the names you'll see on the paperwork.",
  list: [
    {
      name: "Daniel Reyes",
      role: "Founder, Larkhaven Group",
      line: "Reads the group inbox in person. If you're not sure which business you need, write to the group and Daniel will point you to the right team.",
    },
    {
      name: "Dr. Priya Raman",
      role: "Dentist, Larkhaven Dental",
      division: "dental",
      line: "Trained at the Texas A&M School of Dentistry in Dallas, with twelve years in general and cosmetic practice.",
    },
    {
      name: "Marcus Ellison, CPA",
      role: "Larkhaven Tax & Accounting",
      division: "tax",
      line: "Has prepared Texas returns for fourteen years and signs every return the office files.",
    },
  ],
  note: "At Restoration you get the technician's name by text before the crew arrives, and every Digital account has a named specialist.",
};

export const aboutPlaces = {
  heading: "Where each business works",
};

export const concept = {
  heading: "About this site",
  body: [
    "Larkhaven Group is a concept business made for a web development assessment. The businesses, people, phone numbers and offers are fictional, and the phone numbers use ranges reserved for fiction.",
    "What is real is the work: five service pages with their own design, written for the searches people in Carrollton and London actually make, with working forms, structured data, and pages that load fast on a cheap phone.",
  ],
};

export const contactMeta = {
  title: "Contact Larkhaven Group | Call or Message the Right Team",
  description:
    "Phone numbers, emails and hours for all five Larkhaven businesses, or send one message and we'll pass it to the right team within one business day.",
};

export const contactHero = {
  lines: ["Contact", "Larkhaven"],
  lead: "Call the team you need directly, or send one message below and we'll pass it to the right business within one business day.",
};

export const contactNotes = {
  directory: "Call a business directly",
  jump: "Or call a business directly",
  form: "Send us a message",
  formNote: "We reply within one business day. For a water emergency, call Larkhaven Restoration now instead.",
};
