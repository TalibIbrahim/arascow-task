import type { Faq } from "@/lib/schema";

/*
 * Larkhaven Restoration — copy deck.
 * Borrowed category: the severe-weather bulletin. Shouted condensed capitals,
 * hi-vis orange on black, blunt facts, times stated exactly.
 * Idea: the 60-minute promise becomes a live bulletin; the clock on the page
 * shows what water is doing to the house right now.
 * Live thing: "How long has the water been there?" timeline.
 */

export const waterMeta = {
  title: "Water Damage Restoration Carrollton, TX | 24/7 Emergency | Larkhaven",
  description:
    "24/7 water damage restoration in Carrollton, TX. Emergency water extraction, structural drying and mold prevention, with a crew at most homes within 60 minutes.",
};

export const hero = {
  lines: ["Water damage", "Carrollton, TX"],
  lead: "Emergency water extraction, structural drying and repairs, 24 hours a day. A crew reaches most Carrollton homes within 60 minutes.",
  fact: "A person answers in three rings, day or night.",
};

export type Stage = {
  id: string;
  label: string;
  title: string;
  happening: string[];
  risk: 1 | 2 | 3 | 4 | 5;
  riskLabel: string;
  doNow: string[];
};

export const stages: Stage[] = [
  {
    id: "now",
    label: "Just now",
    title: "The first hour",
    happening: [
      "Water spreads across the floor and wicks into the bottom of the drywall.",
      "Carpet pad soaks it up like a sponge; furniture legs start to stain.",
    ],
    risk: 1,
    riskLabel: "Still clean water. Fast action saves most materials.",
    doNow: [
      "Shut off the water at the main valve.",
      "Switch off breakers for wet rooms, only if you can reach the panel while staying dry.",
      "Lift rugs, papers and electronics off the floor.",
      "Take photos of everything before it is moved: your insurer will ask.",
    ],
  },
  {
    id: "hours",
    label: "A few hours",
    title: "Hours 1 to 24",
    happening: [
      "Drywall swells and softens; paint bubbles and peels.",
      "Wood floors begin to cup and laminate edges lift.",
      "A musty smell starts as humidity climbs through the house.",
    ],
    risk: 2,
    riskLabel: "Materials can still be dried in place if extraction starts now.",
    doNow: [
      "Call us. Extraction in the first 24 hours is the biggest single saving.",
      "Open interior doors and run the air conditioning to pull moisture out.",
      "Don't use a household vacuum on standing water.",
    ],
  },
  {
    id: "day",
    label: "1 to 2 days",
    title: "Hours 24 to 48",
    happening: [
      "Mold can start growing on damp drywall, wood and carpet. The EPA advises drying within 24 to 48 hours to prevent it.",
      "Doors and window frames swell and stick.",
      "Clean water left standing begins to degrade into contaminated (Category 2) water.",
    ],
    risk: 3,
    riskLabel: "The mold window. Drying now usually avoids remediation.",
    doNow: [
      "Get professional drying equipment running today.",
      "Keep children and pets out of wet rooms.",
      "Call your insurer and note the claim number.",
    ],
  },
  {
    id: "days",
    label: "2 to 7 days",
    title: "Days 2 to 7",
    happening: [
      "Mold colonies spread behind baseboards and under flooring.",
      "Subfloor and framing absorb water and may warp.",
      "Odor sets into fabrics and insulation.",
    ],
    risk: 4,
    riskLabel: "Some materials must now be cut out and replaced.",
    doNow: [
      "Don't wait for it to dry on its own: hidden moisture keeps feeding mold.",
      "Ask for a moisture map so you know which walls are still wet.",
    ],
  },
  {
    id: "week",
    label: "Over a week",
    title: "After a week",
    happening: [
      "Structural wood can weaken and fasteners corrode.",
      "Mold growth over 25 square feet needs a licensed assessment under Texas rules.",
      "Insurers may question a claim that was left to worsen.",
    ],
    risk: 5,
    riskLabel: "Restoration becomes reconstruction.",
    doNow: [
      "Call for an inspection with moisture readings and photos for your claim.",
      "Keep receipts for anything you have already replaced.",
    ],
  },
];

export const steps = [
  { line: "First, you call.", body: "A coordinator answers 24/7, asks six questions and sends the nearest crew. You get the technician's name by text." },
  { line: "Then we stop the water.", body: "Truck-mounted pumps and extraction wands remove standing water from floors, carpet and pad within the first hour on site." },
  { line: "We dry it to the standard.", body: "Air movers and dehumidifiers run until daily moisture readings reach dry standard, following the IICRC S500 guidelines." },
  { line: "And put it back.", body: "Drywall, flooring, baseboards and paint, repaired by the same team, with your insurer billed directly." },
];

export type Sheet = { name: string; body: string; points: string[]; imageKey: string };

export const services: Sheet[] = [
  {
    name: "Emergency water extraction",
    body: "Standing water out fast, from a single kitchen to a whole slab home. We bring the pumps, the power and the hoses.",
    points: ["Truck-mounted extraction", "Carpet and pad removal or drying", "Contents moved and protected"],
    imageKey: "flooded",
  },
  {
    name: "Structural drying",
    body: "The water you can't see does the damage. We meter walls, floors and cabinets, then dry them in place where we can.",
    points: ["Thermal imaging and moisture mapping", "Air movers and low-grain dehumidifiers", "Daily readings logged for your insurer"],
    imageKey: "drying",
  },
  {
    name: "Burst and frozen pipes",
    body: "North Texas freezes rarely but hard. During Winter Storm Uri in February 2021, thousands of DFW homes burst pipes in the same week.",
    points: ["Same-day leak repair partners", "Attic and wall cavity drying", "Slab leak detection"],
    imageKey: "storm",
  },
  {
    name: "Mold prevention and removal",
    body: "Fast drying prevents most mold. Where it has grown, we contain the area and remove it, working with licensed assessors as Texas rules require.",
    points: ["Containment and HEPA air scrubbing", "Antimicrobial treatment", "Clearance testing by an independent assessor"],
    imageKey: "mould",
  },
  {
    name: "Insurance claim help",
    body: "We document everything the adjuster needs and price the job in Xactimate, the estimating software most insurers use.",
    points: ["Photo and moisture log", "Direct billing to your insurer", "Written scope before repairs begin"],
    imageKey: "ceiling",
  },
];

export const coverage = {
  heading: ["Where we", "reach fast"],
  rows: [
    { area: "Carrollton", zips: "75006, 75007, 75010", time: "Under 60 min" },
    { area: "Farmers Branch", zips: "75234, 75244", time: "Under 60 min" },
    { area: "Addison", zips: "75001", time: "Under 60 min" },
    { area: "Coppell", zips: "75019", time: "Under 75 min" },
    { area: "Lewisville", zips: "75057, 75067", time: "Under 75 min" },
    { area: "The Colony", zips: "75056", time: "Under 90 min" },
    { area: "Plano (west)", zips: "75024, 75093", time: "Under 90 min" },
    { area: "North Dallas", zips: "75248, 75252, 75287", time: "Under 90 min" },
  ],
};

export const trust = [
  { name: "24/7/365", body: "Including Christmas Day and the night of the storm." },
  { name: "IICRC S500", body: "Drying to the industry's published standard." },
  { name: "Written scope", body: "Nothing beyond the emergency work starts without your signature." },
  { name: "One team", body: "The crew that dries it is the crew that rebuilds it." },
];

export const faqs: Faq[] = [
  {
    q: "How fast can you get to my home in Carrollton?",
    a: "Within 60 minutes for most of Carrollton (75006, 75007 and 75010), and within 90 minutes across the rest of our North Dallas area. We text you the technician's name and arrival time as soon as the crew is on the way.",
  },
  {
    q: "Will my homeowner's insurance cover water damage?",
    a: "Usually, if the water was sudden and accidental, such as a burst pipe or a failed water heater. Flooding from outside the house normally needs separate flood insurance, and slow leaks are often excluded. We document the damage the way adjusters expect and can bill your insurer directly.",
  },
  {
    q: "How long does it take to dry out a house?",
    a: "Most homes reach dry standard in three to five days. We take moisture readings every day and remove the equipment only when walls, floors and framing read dry, not when they feel dry.",
  },
  {
    q: "What should I do while I wait for you?",
    a: "Turn off the main water valve, switch off breakers for wet rooms if you can do so safely, move valuables off the floor and take photos. Don't use a household vacuum on standing water.",
  },
  {
    q: "Is water damage dangerous to my health?",
    a: "Clean water from a supply line is low risk at first. Water from a toilet backup, sewer or outside flooding (Category 3) can carry bacteria, so keep people and pets away and let a crew in protective equipment handle it.",
  },
  {
    q: "What does water damage restoration cost?",
    a: "A single room of extraction and drying typically runs $1,200 to $3,500 before repairs; a whole-home loss can be far more. Insured jobs are priced in Xactimate, so the estimate matches what your insurer expects to pay.",
  },
  {
    q: "Why are slab leaks common in North Texas?",
    a: "The clay soil here swells when wet and shrinks in drought, which moves slab foundations and stresses the pipes running beneath them. Warm floors, a running-water sound or a sudden jump in your water bill are the signs.",
  },
];

export const close = {
  heading: "Water stops here",
  sentence: "Call, text a photo, or send the form. Whichever is fastest for you.",
  fact: "A person answers in three rings, day or night.",
};
