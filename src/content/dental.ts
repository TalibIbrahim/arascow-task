import type { Faq } from "@/lib/schema";

/*
 * Larkhaven Dental: page copy (US English).
 * Prices here feed the visit planner, the cost section and the JSON-LD.
 */

export const dentalMeta = {
  title: "Dentist in Carrollton, TX | Family & Emergency Dental",
  description:
    "Family, cosmetic and same-day emergency dentistry in Carrollton, Texas. Saturday hours, prices shown before treatment and a $29/month savings plan. Book online.",
};

export const hero = {
  h1: "Your dentist in Carrollton, Texas",
  lead: "Family, cosmetic and same-day emergency care, with Saturday mornings and a price in writing before any treatment starts.",
  links: [
    { label: "New patients", href: "#first-visit" },
    { label: "Toothache today?", href: "#plan" },
    { label: "Prices", href: "#plan" },
  ],
};

export const about = {
  heading: "We explain first, then treat",
  blocks: [
    {
      title: "Meet Dr. Priya Raman",
      body: "Dr. Raman trained at the Texas A&M School of Dentistry in Dallas and has spent twelve years in general and cosmetic practice. She shows you every X-ray on the screen beside the chair, so you see what she sees before you decide anything.",
    },
    {
      title: "A practice built around your week",
      body: "Appointments start at 7:30am, run to 6pm Monday to Thursday, and we open Saturday mornings. If you're in pain, call before 11am and we'll see you the same day.",
    },
    {
      title: "A price before any treatment",
      body: "Your plan is written down with each price, what your insurance should cover and what can safely wait. Nothing starts until you've agreed to it.",
    },
  ],
};

export type Treatment = {
  name: string;
  fact: string;
  detail: string;
  imageKey: string;
  field: 1 | 2 | 3 | 4;
  price?: string;
};

export const treatments: Treatment[] = [
  {
    name: "Check-ups and cleanings",
    fact: "An hour the first time, then 45 minutes twice a year",
    detail: "A hygienist cleans and polishes, the dentist checks every tooth and your gums, and you leave knowing exactly what (if anything) needs attention.",
    imageKey: "checkup",
    field: 2,
    price: "149",
  },
  {
    name: "Same-day emergencies",
    fact: "Call before 11am, seen today",
    detail: "Toothache, a cracked tooth or a lost filling. We keep two chairs free every day for patients in pain.",
    imageKey: "emergency",
    field: 3,
    price: "79",
  },
  {
    name: "Clear aligners",
    fact: "Most cases 6 to 18 months",
    detail: "Removable aligners to straighten crowded or gapped teeth. A 3D scan shows your finished smile before you commit.",
    imageKey: "aligners",
    field: 1,
  },
  {
    name: "Teeth whitening",
    fact: "Up to eight shades in one visit",
    detail: "In-chair whitening in about 90 minutes, or custom trays to use at home over two weeks.",
    imageKey: "whitening",
    field: 4,
  },
  {
    name: "Implants and crowns",
    fact: "A gap filled, permanently",
    detail: "A titanium implant and porcelain crown that looks, feels and cleans like your own tooth. Crowns on existing teeth are fitted in two visits.",
    imageKey: "implants",
    field: 2,
  },
  {
    name: "Children's dentistry",
    fact: "From the first tooth",
    detail: "Gentle first visits, sealants and fluoride. Bring them along to your own check-up first so the room feels familiar.",
    imageKey: "children",
    field: 3,
  },
];

export const firstVisit = {
  heading: "Your first visit, step by step",
  lead: "Most people dread the unknown more than the chair. This is exactly what happens, in this order.",
  steps: [
    { name: "Listen", body: "Twenty minutes about you: what hurts, what you want, what worries you. No instruments yet." },
    { name: "Look", body: "Digital X-rays at a fraction of film's radiation, a full exam and photos you see on the screen." },
    { name: "Plan", body: "A written plan with each price, what insurance should cover and what can wait. You take it home." },
  ],
};

/* The visit planner */
export type VisitOption = {
  id: string;
  label: string;
  formReason: string;
  time: string;
  steps: string[];
  price: string;
  priceNote: string;
};

export const visitOptions: VisitOption[] = [
  {
    id: "checkup",
    label: "Check-up and cleaning",
    formReason: "Check-up and cleaning",
    time: "60 minutes for new patients",
    steps: ["Health history and a chat", "Digital X-rays", "Cleaning and polish", "Exam with Dr. Raman"],
    price: "$149",
    priceNote: "New-patient visit without insurance. Usually $0 with a PPO plan.",
  },
  {
    id: "pain",
    label: "Toothache or emergency",
    formReason: "Toothache or emergency",
    time: "30 to 60 minutes, same day",
    steps: ["Pain relief first", "One focused X-ray", "Diagnosis and options", "Treatment today if possible"],
    price: "$79",
    priceNote: "Emergency exam and X-ray. Treatment is quoted before it starts.",
  },
  {
    id: "whitening",
    label: "Whiter teeth",
    formReason: "Teeth whitening",
    time: "90 minutes in the chair",
    steps: ["Shade check", "Gum protection", "Three whitening cycles", "Aftercare kit to take home"],
    price: "$399",
    priceNote: "In-chair whitening. Take-home trays $249.",
  },
  {
    id: "aligners",
    label: "Straighter teeth",
    formReason: "Clear aligners",
    time: "45-minute consultation",
    steps: ["3D scan, no putty", "Preview of your result", "Time and cost estimate", "Payment plan options"],
    price: "Free",
    priceNote: "Consultation. Full treatment typically $3,200–$5,400.",
  },
  {
    id: "child",
    label: "My child's visit",
    formReason: "Child's first visit",
    time: "30 minutes",
    steps: ["Meet the room and the chair", "Count-the-teeth exam", "Gentle clean", "Sticker, and tips for you"],
    price: "$95",
    priceNote: "Without insurance. Most plans cover two visits a year in full.",
  },
];

export type Reason = { name: string; body: string; phrases?: { lang: string; text: string }[] };

export const reasons: { heading: string; items: Reason[] } = {
  heading: "Why patients choose us",
  items: [
    { name: "Most PPO plans", body: "We file the claim for you." },
    { name: "$29 a month", body: "Savings plan: two cleanings, X-rays and 20% off treatment, no insurance needed." },
    { name: "0% financing", body: "Spread treatment over 12 months on approved credit." },
    { name: "Saturday mornings", body: "8am to 1pm, every week." },
    {
      name: "Spanish and Korean spoken",
      body: "Spanish-speaking team every day, Korean-speaking front desk on weekdays.",
      phrases: [
        { lang: "es", text: "Se habla español" },
        { lang: "ko", text: "한국어 가능" },
      ],
    },
    { name: "Anxious? Say so", body: "Nitrous oxide, breaks on request, headphones in every room." },
  ],
};

export const faqs: Faq[] = [
  {
    q: "Do you take my dental insurance?",
    a: "We're in network with most PPO dental plans and file claims for you. Send us your plan name with your booking and we'll check your benefits before the visit, so there are no surprises on the day.",
  },
  {
    q: "How much is a check-up without insurance?",
    a: "A new-patient visit (exam, digital X-rays and cleaning) is $149. Or join the Larkhaven savings plan for $29 a month, which covers two cleanings and X-rays a year and takes 20% off other treatment.",
  },
  {
    q: "Can I see a dentist today in Carrollton?",
    a: "Yes, for pain or a dental emergency. Call (972) 555-0142 before 11am on a weekday and we'll see you the same day. Saturday emergencies are seen between 8am and 1pm.",
  },
  {
    q: "What happens at my first appointment?",
    a: "We talk first, take digital X-rays, clean your teeth and do a full exam. You leave with a written plan that lists each treatment, its price and what can wait. It takes about an hour.",
  },
  {
    q: "Do you see children?",
    a: "Yes, from their first tooth. We recommend a first visit by age one. Short, gentle appointments help children feel at home in the chair.",
  },
  {
    q: "Are you open on Saturdays?",
    a: "Every Saturday from 8am to 1pm, and until 6pm Monday to Thursday. Friday appointments run from 7:30am to 2pm.",
  },
  {
    q: "I'm nervous about the dentist. Can you help?",
    a: "Tell us when you book. We offer nitrous oxide, agree a stop signal before we start, and explain each step before it happens. Many of our patients hadn't been in years.",
  },
  {
    q: "Which areas do you serve?",
    a: "Patients come from across Carrollton and nearby Farmers Branch, Addison, Coppell, Lewisville and North Dallas. The practice is a short drive from the George Bush Turnpike.",
  },
];

export const booking = {
  heading: "Book your visit",
  sentence: "Tell us what you need and when suits you. We confirm by phone within one business hour.",
};

export const areaServed = ["Carrollton", "Farmers Branch", "Addison", "Coppell", "Lewisville", "Dallas"];
