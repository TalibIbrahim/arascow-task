import type { DivisionKey } from "@/lib/site";

/**
 * Every lead form on the site is described here once. The client renders it
 * (labels, HTML validation attributes) and the server validates against the
 * same definition, so the two can never drift apart.
 */

export type FieldType = "text" | "email" | "tel" | "url" | "date" | "number" | "select" | "textarea" | "radio" | "checkbox";

export type FieldDef = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  options?: string[];
  placeholder?: string;
  hint?: string;
  autoComplete?: string;
  inputMode?: "text" | "email" | "tel" | "url" | "numeric" | "decimal";
  min?: number;
  max?: number;
  maxLength?: number;
  pattern?: string;
  patternMessage?: string;
  /** The message when a required field is left empty, where the automatic one would read badly */
  requiredMessage?: string;
  /** Lay the field across the full row of a two-column form */
  wide?: boolean;
  defaultValue?: string;
};

export type FormId = "dental-booking" | "water-emergency" | "air-quote" | "ads-audit" | "tax-consult" | "contact-general";

export type FormDef = {
  id: FormId;
  service: DivisionKey | "group";
  submitLabel: string;
  fields: FieldDef[];
};

const name: FieldDef = { name: "name", label: "Full name", type: "text", required: true, autoComplete: "name", maxLength: 80 };
const email: FieldDef = {
  name: "email",
  label: "Email",
  type: "email",
  required: true,
  autoComplete: "email",
  inputMode: "email",
  maxLength: 120,
};
const phoneUS: FieldDef = {
  name: "phone",
  label: "Phone",
  type: "tel",
  required: true,
  autoComplete: "tel",
  inputMode: "tel",
  maxLength: 20,
  placeholder: "(972) 555-0123",
};
const message: FieldDef = {
  name: "message",
  label: "Anything we should know?",
  type: "textarea",
  maxLength: 1500,
  wide: true,
};

export const FORMS: Record<FormId, FormDef> = {
  "dental-booking": {
    id: "dental-booking",
    service: "dental",
    submitLabel: "Request my appointment",
    fields: [
      name,
      phoneUS,
      // The practice confirms by phone, so email is a nice-to-have
      { ...email, required: false, label: "Email (optional)" },
      {
        name: "reason",
        requiredMessage: "Choose a reason for your visit",
        label: "Reason for visit",
        type: "select",
        required: true,
        options: [
          "Check-up and cleaning",
          "Toothache or emergency",
          "Teeth whitening",
          "Clear aligners",
          "Dental implant consultation",
          "Child's first visit",
          "Something else",
        ],
      },
      {
        name: "patient",
        requiredMessage: "Tell us whether you've visited before",
        label: "Have you visited us before?",
        type: "radio",
        required: true,
        options: ["I'm a new patient", "I've been before"],
        wide: true,
      },
      {
        name: "preferred",
        requiredMessage: "Choose the best time for you",
        label: "Best time for you",
        type: "select",
        required: true,
        options: ["Weekday morning", "Weekday afternoon", "Saturday morning", "First available"],
      },
      { name: "insurance", label: "Dental insurance (optional)", type: "text", maxLength: 80, placeholder: "Plan name, or none" },
    ],
  },
  "water-emergency": {
    id: "water-emergency",
    service: "restoration",
    submitLabel: "Send a crew",
    fields: [
      name,
      { ...phoneUS, label: "Phone we can call back", requiredMessage: "Please enter a phone number we can call you back on" },
      {
        name: "zip",
        label: "ZIP code",
        requiredMessage: "Please enter your ZIP code",
        type: "text",
        required: true,
        inputMode: "numeric",
        autoComplete: "postal-code",
        pattern: "\\d{5}",
        patternMessage: "Enter a 5-digit ZIP code",
        maxLength: 5,
        placeholder: "75006",
      },
      {
        name: "situation",
        requiredMessage: "Tell us what happened",
        label: "What happened?",
        type: "select",
        required: true,
        options: [
          "Burst or frozen pipe",
          "Water heater or appliance leak",
          "Storm or roof leak",
          "Sewage or toilet backup",
          "Flooded floor or crawl space",
          "Something else",
        ],
      },
      {
        name: "running",
        requiredMessage: "Tell us whether water is still coming in",
        label: "Is water still coming in?",
        type: "radio",
        required: true,
        options: ["Yes, it's still running", "No, it's stopped"],
        wide: true,
      },
      { ...email, required: false, label: "Email (optional)" },
    ],
  },
  "air-quote": {
    id: "air-quote",
    service: "air",
    submitLabel: "Get my business class fare",
    fields: [
      { name: "from", label: "Flying from", requiredMessage: "Please tell us where you are flying from", type: "text", required: true, maxLength: 60, placeholder: "City or airport", autoComplete: "off" },
      { name: "to", label: "Flying to", requiredMessage: "Please tell us where you are flying to", type: "text", required: true, maxLength: 60, placeholder: "City or airport", autoComplete: "off" },
      { name: "depart", label: "Departure date", type: "date", required: true, requiredMessage: "Please choose a departure date (tick \"flexible\" below if it can move)" },
      { name: "return", label: "Return date (optional)", type: "date" },
      {
        name: "passengers",
        requiredMessage: "Choose how many are travelling",
        label: "Passengers",
        type: "select",
        required: true,
        options: ["1", "2", "3", "4", "5", "6", "7", "8", "9+"],
        defaultValue: "1",
      },
      name,
      email,
      { ...phoneUS, required: false, label: "Phone (optional)", placeholder: "+44 20 7946 0000" },
      { name: "flexible", label: "My dates are flexible by a few days", type: "checkbox", wide: true },
    ],
  },
  "ads-audit": {
    id: "ads-audit",
    service: "digital",
    submitLabel: "Get my free audit",
    fields: [
      name,
      { ...email, label: "Work email" },
      { name: "company", label: "Company", requiredMessage: "Please enter your company name", type: "text", required: true, autoComplete: "organization", maxLength: 100 },
      {
        name: "website",
        label: "Website",
        type: "url",
        required: true,
        inputMode: "url",
        autoComplete: "url",
        placeholder: "https://",
        maxLength: 200,
      },
      {
        name: "spend",
        requiredMessage: "Choose your monthly ad spend",
        label: "Monthly Google Ads spend",
        type: "select",
        required: true,
        options: ["Not running ads yet", "Under £1,000", "£1,000–£5,000", "£5,000–£20,000", "£20,000+"],
      },
      {
        name: "goal",
        requiredMessage: "Choose your main goal",
        label: "Main goal",
        type: "select",
        required: true,
        options: ["More enquiries", "More online sales", "Lower cost per lead", "Launch a new campaign", "Fix an account that isn't working"],
      },
      { ...phoneUS, required: false, label: "Phone (optional)", placeholder: "020 7946 0000" },
      { ...message, required: false, label: "Anything we should know?", maxLength: 1000 },
    ],
  },
  "tax-consult": {
    id: "tax-consult",
    service: "tax",
    submitLabel: "Book my consultation",
    fields: [
      name,
      email,
      phoneUS,
      {
        name: "client",
        requiredMessage: "Tell us who this is for",
        label: "This is for",
        type: "radio",
        required: true,
        options: ["Me or my family", "I'm self-employed", "My business"],
        wide: true,
      },
      {
        name: "help",
        requiredMessage: "Choose what you need help with",
        label: "What do you need help with?",
        type: "select",
        required: true,
        options: [
          "Tax return preparation",
          "Bookkeeping",
          "Business accounting",
          "Tax planning",
          "IRS letter or back taxes",
          "Payroll",
          "Not sure yet",
        ],
      },
      message,
    ],
  },
  "contact-general": {
    id: "contact-general",
    service: "group",
    submitLabel: "Send my message",
    fields: [
      name,
      email,
      { ...phoneUS, required: false, label: "Phone (optional)" },
      {
        name: "topic",
        label: "Which team do you need?",
        type: "select",
        required: true,
        options: [
          "Larkhaven Dental",
          "Larkhaven Restoration (water damage)",
          "Larkhaven Air (business class)",
          "Larkhaven Digital (Google Ads)",
          "Larkhaven Tax & Accounting",
          "Something else",
        ],
      },
      { ...message, label: "Your message", required: true, maxLength: 3000 },
    ],
  },
};

/** Attribution fields filled in the browser (see AttributionCapture) */
export const ATTRIBUTION_FIELDS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "landing_page",
  "referrer",
] as const;

/** Honeypot field name: hidden from people, tempting to bots */
export const HONEYPOT = "fax_number";
