import type { Faq } from "@/lib/schema";

/*
 * Larkhaven Air: page copy. UK English; the travel desk is in London.
 * Fares are sample airline fares; the page always shows the half fare
 * beside the airline's, so the 50% claim can be checked on every route.
 */

export const airMeta = {
  title: "Business Class Flights at 50% Off | Larkhaven Air",
  description:
    "50% off every business class ticket: the same seat, flight and date as the airline's own fare, at half the price. Quotes within two hours from our London desk.",
};

export const hero = {
  name: "50% off business class",
  offer: "On every business class ticket we sell",
  lead: "The same seats on the same flights the airlines sell, at half the airline's own fare, from London, Dallas and beyond.",
  /** A sample from the fare list below, shown beside the offer on wide screens */
  sample: { kind: "Sample fare", route: "London to New York", rows: [{ label: "Return, 1 adult", value: "LHR · JFK" }, { label: "Airline's fare", value: "£4,860", was: true }], big: { label: "You pay", value: "£2,430" }, link: "See every route" },
};

export type Airport = { code: string; city: string };
export type Route = { to: Airport; duration: string; stops: string; airlineFare: number };
export type Origin = { id: string; label: string; from: Airport; currency: "GBP" | "USD"; routes: Route[] };

export const origins: Origin[] = [
  {
    id: "lon",
    label: "From London",
    from: { code: "LHR", city: "London" },
    currency: "GBP",
    routes: [
      { to: { code: "JFK", city: "New York" }, duration: "7h 50m", stops: "Non-stop", airlineFare: 4860 },
      { to: { code: "DXB", city: "Dubai" }, duration: "6h 55m", stops: "Non-stop", airlineFare: 3640 },
      { to: { code: "SIN", city: "Singapore" }, duration: "13h 05m", stops: "Non-stop", airlineFare: 6280 },
      { to: { code: "HND", city: "Tokyo" }, duration: "14h 00m", stops: "Non-stop", airlineFare: 6940 },
      { to: { code: "SYD", city: "Sydney" }, duration: "22h 40m", stops: "1 stop", airlineFare: 8520 },
      { to: { code: "CPT", city: "Cape Town" }, duration: "11h 40m", stops: "Non-stop", airlineFare: 5180 },
      { to: { code: "CDG", city: "Paris" }, duration: "1h 20m", stops: "Non-stop", airlineFare: 760 },
    ],
  },
  {
    id: "dfw",
    label: "From Dallas",
    from: { code: "DFW", city: "Dallas–Fort Worth" },
    currency: "USD",
    routes: [
      { to: { code: "LHR", city: "London" }, duration: "9h 30m", stops: "Non-stop", airlineFare: 7800 },
      { to: { code: "HND", city: "Tokyo" }, duration: "13h 40m", stops: "Non-stop", airlineFare: 9600 },
      { to: { code: "CDG", city: "Paris" }, duration: "9h 50m", stops: "Non-stop", airlineFare: 7200 },
      { to: { code: "DXB", city: "Dubai" }, duration: "15h 15m", stops: "Non-stop", airlineFare: 8900 },
      { to: { code: "SYD", city: "Sydney" }, duration: "17h 05m", stops: "Non-stop", airlineFare: 11800 },
      { to: { code: "SIN", city: "Singapore" }, duration: "21h 10m", stops: "1 stop", airlineFare: 10400 },
      { to: { code: "JFK", city: "New York" }, duration: "3h 45m", stops: "Non-stop", airlineFare: 1480 },
    ],
  },
];

export const fares = {
  heading: "Same seat, same flight, half the fare",
  note: "Sample return fares per person, taxes included, for illustration. We quote live fares for your dates.",
};

export const showcase = {
  heading: "Destinations at half price",
  panels: [
    { imageKey: "tokyo", title: "Tokyo", alt: "Tokyo at night with Tokyo Tower lit orange among the skyscrapers" },
    { imageKey: "dubai", title: "Dubai", alt: "The Dubai skyline in silhouette at dusk with the Burj Khalifa at its centre" },
    { imageKey: "sydney", title: "Sydney", alt: "Sydney Opera House on the harbour under a clear sky" },
    { imageKey: "capetown", title: "Cape Town", alt: "Lion's Head mountain above the Atlantic coast of Cape Town" },
  ],
  caption: "Tokyo, Dubai, Sydney and Cape Town, all at half the airline fare in business class.",
};

export const included = {
  heading: "What business class includes",
  statements: [
    "A seat that becomes a bed",
    "Lounge access before you fly",
    "Two checked bags, 32kg each",
    "Priority check-in and boarding",
    "Proper meals, served at your seat",
    "Arrive rested, not wrecked",
  ],
};

export type MomentDoc = {
  kind: string;
  rows: { label: string; value: string; was?: boolean }[];
  big?: { label: string; value: string };
};

/* Each step shows the paper it produces: one sample trip, London to New York,
   priced from the route table above (airline fare £4,860, ours £2,430). */
export const howItWorks: { heading: string; steps: { title: string; body: string; doc: MomentDoc }[] } = {
  heading: "How the 50% works",
  steps: [
    {
      title: "You tell us the trip",
      body: "From, to, dates and how many. A minute on the form below, or call the travel desk.",
      doc: {
        kind: "Trip request",
        rows: [
          { label: "From", value: "London Heathrow" },
          { label: "To", value: "New York JFK" },
          { label: "Out", value: "12 March" },
          { label: "Back", value: "19 March" },
          { label: "Travellers", value: "1 adult" },
        ],
      },
    },
    {
      title: "We find the seat",
      body: "We check the business seats we have contracted on full-service airlines for your dates.",
      doc: {
        kind: "Seat held",
        rows: [
          { label: "Departs", value: "08:25 LHR" },
          { label: "Arrives", value: "11:15 JFK" },
          { label: "Flight time", value: "7h 50m, non-stop" },
          { label: "Seat", value: "7A, lie-flat, window" },
        ],
        big: { label: "Held for you", value: "24 hours" },
      },
    },
    {
      title: "You see both fares",
      body: "Your quote shows the airline's own fare for that flight beside ours, so you can check it.",
      doc: {
        kind: "Your quote",
        rows: [
          { label: "Airline's own fare", value: "£4,860", was: true },
          { label: "You save", value: "£2,430" },
        ],
        big: { label: "Your fare, return", value: "£2,430" },
      },
    },
    {
      title: "You pay half",
      body: "Payment is taken only when the seat is confirmed and the ticket is ready to issue.",
      doc: {
        kind: "Payment",
        rows: [
          { label: "Seat", value: "Confirmed" },
          { label: "Ticket", value: "Ready to issue" },
          { label: "Taken", value: "Only now" },
        ],
        big: { label: "Paid", value: "£2,430" },
      },
    },
    {
      title: "A ticket in your name",
      body: "The airline's e-ticket and booking reference arrive by email, like any ticket.",
      doc: {
        kind: "E-ticket",
        rows: [
          { label: "Passenger", value: "As on your passport" },
          { label: "Issued by", value: "The airline" },
          { label: "Manage it", value: "On the airline's app" },
        ],
        big: { label: "Booking reference", value: "K7QF2M" },
      },
    },
    {
      title: "Then you fly",
      body: "Choose seats and meals and check in through the airline's own app.",
      doc: {
        kind: "Check-in",
        rows: [
          { label: "Lounge", value: "Open from 05:30" },
          { label: "Boarding", value: "Group 1, 07:45" },
          { label: "Bags", value: "2 × 32kg" },
        ],
        big: { label: "Seat", value: "7A" },
      },
    },
    {
      title: "We stay on call",
      body: "Delays or changes, the travel desk answers from 7am to 11pm UK time, every day.",
      doc: {
        kind: "Travel desk",
        rows: [
          { label: "Open", value: "Every day" },
          { label: "Changes", value: "Handled for you" },
          { label: "Delays", value: "We rebook with the airline" },
        ],
        big: { label: "Hours, UK time", value: "7am–11pm" },
      },
    },
  ],
};

export const terms = [
  "The 50% is measured against the airline's lowest published business class fare for the same flight, cabin and date, checked when we quote.",
  "Taxes and airport charges are included on both sides of the comparison.",
  "It applies to every business class ticket we sell, one-way and return. Seats at this rate are limited on each flight.",
  "Changes and refunds follow the fare rules, which we show you before you pay.",
];

export const faqs: Faq[] = [
  {
    q: "How can business class be 50% off?",
    a: "Airlines sell some business seats in advance at contract rates to agents who commit to buying them. We buy those seats and pass the saving on, selling each ticket at half the airline's own published fare for the same flight and date. We don't sell business class at any other price.",
  },
  {
    q: "Is it the same seat as booking with the airline?",
    a: "Yes. Same aircraft, same cabin, same lounge and baggage allowance. The ticket is issued by the airline in your name, and you manage it in the airline's app like any other booking.",
  },
  {
    q: "Which airlines do you fly with?",
    a: "Full-service airlines on long-haul routes from London, Dallas–Fort Worth and other major hubs. Your quote names the airline and flight number before you pay anything.",
  },
  {
    q: "Do I still earn air miles?",
    a: "Usually, yes. You earn at the rate of the fare class on your ticket, which can be lower than a fully flexible fare. We tell you the earning rate with your quote.",
  },
  {
    q: "Can I change or cancel my ticket?",
    a: "Changes are allowed on most fares for the airline's change fee plus any difference in fare. Refund rules depend on the fare and are shown before you pay.",
  },
  {
    q: "What does business class include?",
    a: "On long-haul flights: a seat that lies flat, lounge access, two checked bags of up to 32kg each, priority check-in, security and boarding, and full meals. Short-haul business is a better seat, lounge access and priority, but rarely a flat bed.",
  },
  {
    q: "Can you book for a company or a group?",
    a: "Yes. We book for companies and groups of up to nine on one quote. For larger groups, call the travel desk and we'll split the booking across flights if we need to.",
  },
];

export const desk = {
  facts: [
    { label: "Travel desk", value: "7am–11pm UK time, every day" },
    { label: "Quotes", value: "By email within two hours" },
    { label: "Office", value: "London EC2A" },
  ],
};

export const quote = {
  heading: "Get my fare",
  sentence: "Tell us the trip and we'll send both fares, the airline's and ours, within two hours.",
};
