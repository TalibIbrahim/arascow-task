import type { DivisionKey } from "@/lib/site";

/*
 * Larkhaven Group home — copy deck.
 * Direction: the page is the object. The group is a filing cabinet of five
 * businesses; the hero is the drawer pulled open, one folder per business.
 * Live thing: point at a business in the index and its photograph prints in
 * the group's blue in one fixed frame.
 */

export const homeMeta = {
  title: "Larkhaven Group | Dental, Restoration, Travel, Google Ads and Accounting",
  description:
    "Larkhaven Group runs five specialist businesses: a dentist, water damage restoration and an accountant in Carrollton, Texas, a business class travel desk and a Google Ads agency in London.",
};

export const hero = {
  name: "Larkhaven",
  lead: "Five businesses, one way of working: a dentist, a water damage crew and an accountant in Carrollton, Texas, plus a business class travel desk and a Google Ads agency in London.",
  front: { tab: "Larkhaven Group", action: "Find the right business" },
};

export type IndexEntry = {
  key: DivisionKey;
  title: string;
  image: { folder: string; name: string; alt: string };
  items: { name: string; price: string }[];
};

export const index: { word: string; entries: IndexEntry[] } = {
  word: "Services",
  entries: [
    {
      key: "dental",
      title: "Dentist in Carrollton, TX",
      image: { folder: "dental", name: "dental-treatment-room", alt: "A dental treatment room with the chair ready for a patient" },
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
      image: { folder: "water", name: "flooded-house-interior", alt: "Dining chairs standing in floodwater inside a house" },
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
      image: { folder: "air", name: "wing-above-clouds-sunset", alt: "An aircraft wing above the clouds at sunset" },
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
        { name: "Small business return", price: "from $650" },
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
    ["and travellers flying from London and Dallas–Fort Worth"],
  ],
};

export const office = {
  title: "Head office",
  hours: [
    { days: "Monday–Friday", time: "9am–5pm" },
    { days: "Saturday", time: "Closed" },
    { days: "Emergencies", time: "24/7 via Restoration" },
  ],
};
