import type { DivisionKey } from "@/lib/site";

/*
 * Larkhaven Group home: page copy.
 * Prices in the services index repeat each service page's own figures.
 */

export const homeMeta = {
  title: "Larkhaven Group | Five Specialist Service Businesses",
  description:
    "A dentist, water damage restoration and an accountant in Carrollton, TX, plus a business class travel desk and a Google Ads agency in London.",
};

export const hero = {
  name: "Larkhaven Group",
  /** Part of the H1: the group's name and what it is, under the wordmark */
  sub: "Five specialist service businesses",
  lead: "A dentist, a water damage crew and an accountant in Carrollton, Texas, plus a business class travel desk and a Google Ads agency in London, all working to the same four rules.",
  front: { tab: "Larkhaven Group", action: "Find the right business" },
};

/**
 * What each folder's file shows on the home page: the business's own headline
 * and offer, in its own type, with its main action. The figures repeat each
 * service page's own.
 */
export const drawerFiles: Record<DivisionKey, { title: string; offer: string; cta: { label: string; href: string; tel?: boolean } }> = {
  dental: {
    title: "Your dentist in Carrollton",
    offer: "Same-day emergencies from $79, Saturday hours, and every price in writing before treatment.",
    cta: { label: "Book a visit", href: "/dentist-carrollton-tx#book" },
  },
  restoration: {
    title: "Water coming in?",
    offer: "A crew reaches most Carrollton homes within 60 minutes, day or night. A person answers in three rings.",
    cta: { label: "Call 24/7", href: "tel", tel: true },
  },
  air: {
    title: "50% off business class",
    offer: "On every business class ticket we sell: the same seat, flight and date as the airline's own fare.",
    cta: { label: "Get my fare", href: "/business-class-flights#quote" },
  },
  digital: {
    title: "Google Ads, run from Shoreditch",
    offer: "From £450 a month on 30-day terms, with a free audit of your account in two working days.",
    cta: { label: "Get a free audit", href: "/google-ads-agency-london#audit" },
  },
  tax: {
    title: "Your accountant in Carrollton",
    offer: "Tax returns from $350, bookkeeping from $250 a month, at a fixed fee agreed before we start.",
    cta: { label: "Book a consultation", href: "/accounting-services-carrollton-tx#consult" },
  },
};

export type IndexEntry = {
  key: DivisionKey;
  title: string;
  image: { folder: string; name: string; alt: string; /** CSS object-position for the crop */ position?: string };
  items: { name: string; price: string }[];
};

export const index: { word: string; entries: IndexEntry[] } = {
  word: "Services",
  entries: [
    {
      key: "dental",
      title: "Dentist in Carrollton, TX",
      image: { folder: "dental", name: "toothbrush-toothpaste", alt: "Striped toothpaste being squeezed onto a toothbrush" },
      items: [
        { name: "New-patient check-up and cleaning", price: "$149" },
        { name: "Same-day emergency visit", price: "from $79" },
        { name: "In-chair teeth whitening", price: "$399" },
        { name: "Clear aligner consultation", price: "Free" },
      ],
    },
    {
      key: "restoration",
      title: "Water damage restoration, Carrollton, TX",
      image: { folder: "water", name: "houston-flood-harvey", alt: "Floodwater filling the walkway between brick apartment buildings" },
      items: [
        { name: "Emergency water extraction", price: "24/7" },
        { name: "Crew at most Carrollton homes", price: "within 60 min" },
        { name: "Structural drying", price: "IICRC S500" },
        { name: "Insurance claim help", price: "Included" },
      ],
    },
    {
      key: "air",
      title: "Business class flights at 50% off",
      // Cropped towards the window, leaving out a bag on the next seat
      image: { folder: "air", name: "business-class-seat", alt: "A lie-flat business class seat by the window", position: "64% 0%" },
      items: [
        { name: "London to New York, return", price: "from £2,430" },
        { name: "London to Dubai, return", price: "from £1,820" },
        { name: "Dallas to London, return", price: "from $3,900" },
        { name: "Every business class ticket", price: "50% off" },
      ],
    },
    {
      key: "digital",
      title: "Google Ads agency, London",
      image: { folder: "ads", name: "thames-city-of-london-dusk", alt: "The City of London skyline over the Thames at dusk" },
      items: [
        { name: "Google Ads account audit", price: "Free" },
        { name: "Campaign management", price: "from £450/mo" },
        { name: "Conversion tracking set-up", price: "Included" },
        { name: "Contract", price: "30 days' notice" },
      ],
    },
    {
      key: "tax",
      title: "Accounting and tax, Carrollton, TX",
      image: { folder: "tax", name: "desk-laptop-calculator", alt: "A calculator, a notebook and a laptop on a desk" },
      items: [
        { name: "Individual tax return", price: "from $350" },
        { name: "Sole proprietor return (Schedule C)", price: "from $650" },
        { name: "Monthly bookkeeping", price: "from $250/mo" },
        { name: "Texas franchise tax report", price: "$150" },
      ],
    },
  ],
};

export const letter = {
  paragraphs: [
    "People ask why one company runs a dental practice, a restoration crew, a travel desk, an ads agency and an accounting office. The honest answer is that they share the same customer problem: you can't easily tell, before you pay, whether you're being treated fairly.",
    "So every Larkhaven business works to the same four rules. The price is in writing before work starts. A person answers the phone. Nothing happens until you've approved it. And the paperwork is yours to keep. If we can't help, we say so and point you to someone who can.",
    "Each business is run by specialists in its own field, with its own team, hours and phone number. What they share is the rules, the paperwork standards and the people in Carrollton who check that both are kept.",
    "If you're not sure which of us you need, write to me. I read the group inbox myself.",
  ],
  name: "Daniel Reyes",
  role: "Founder, Larkhaven Group",
};

export const places = {
  heading: "Where we work",
  lines: [
    ["Carrollton", "Farmers Branch", "Addison"],
    ["Coppell", "Lewisville", "The Colony"],
    ["Plano", "North Dallas"],
    ["Shoreditch", "the City of London", "Canary Wharf"],
    ["and business class flights from London and Dallas–Fort Worth"],
  ],
};

export const office = {
  title: "Talk to the group",
  photoAlt: "The white gazebo and flagpole on the lawn of Carrollton Square, Texas, on a clear summer day",
  hours: [
    { days: "Monday–Friday", time: "9am–5pm" },
    { days: "Saturday", time: "Closed" },
    { days: "Emergencies", time: "24/7 via Restoration" },
  ],
};
