import { z } from "zod";
import type { FieldDef, FormDef } from "./forms";

export type FieldErrors = Record<string, string>;
export type CleanValues = Record<string, string | boolean>;

const emailSchema = z.email();
const phonePattern = /^[+()\d\s.\-]{7,20}$/;
const datePattern = /^\d{4}-\d{2}-\d{2}$/;

function friendly(field: FieldDef): string {
  return field.label.replace(/\s*\(optional\)$/i, "").toLowerCase();
}

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

/**
 * Validates submitted FormData against a form definition.
 * Never trusts the browser: types, lengths, allowed options and formats are all
 * checked again here, and unknown fields are ignored.
 */
export function validateForm(def: FormDef, formData: FormData): { ok: boolean; values: CleanValues; errors: FieldErrors } {
  const values: CleanValues = {};
  const errors: FieldErrors = {};

  for (const field of def.fields) {
    const raw = formData.get(field.name);

    if (field.type === "checkbox") {
      values[field.name] = raw === "on" || raw === "true";
      continue;
    }

    const text = typeof raw === "string" ? raw.trim() : "";
    // Single-line fields collapse whitespace; messages keep their line breaks.
    const value = field.type === "textarea" ? text.replace(/\r\n/g, "\n").replace(/\n{3,}/g, "\n\n") : text.replace(/\s+/g, " ");
    values[field.name] = value;

    if (!value) {
      if (field.required) {
        errors[field.name] =
          field.type === "select" || field.type === "radio" ? `Please choose ${friendly(field)}` : `Please enter your ${friendly(field)}`;
      }
      continue;
    }

    const max = field.maxLength ?? 500;
    if (value.length > max) {
      errors[field.name] = `Please keep this under ${max} characters`;
      continue;
    }

    switch (field.type) {
      case "email":
        if (!emailSchema.safeParse(value).success) errors[field.name] = "Please enter a valid email address";
        break;
      case "tel":
        if (!phonePattern.test(value) || value.replace(/\D/g, "").length < 7) errors[field.name] = "Please enter a valid phone number";
        break;
      case "url": {
        const withScheme = /^https?:\/\//i.test(value) ? value : `https://${value}`;
        try {
          const u = new URL(withScheme);
          if (!u.hostname.includes(".")) throw new Error("no tld");
          values[field.name] = u.toString();
        } catch {
          errors[field.name] = "Please enter a website address, like example.co.uk";
        }
        break;
      }
      case "date":
        if (!datePattern.test(value) || Number.isNaN(Date.parse(value))) errors[field.name] = "Please choose a valid date";
        else if (value < todayISO()) errors[field.name] = "Please choose a date from today onwards";
        break;
      case "select":
      case "radio":
        if (field.options && !field.options.includes(value)) errors[field.name] = `Please choose ${friendly(field)}`;
        break;
      default:
        if (field.pattern && !new RegExp(`^(?:${field.pattern})$`).test(value)) {
          errors[field.name] = field.patternMessage ?? "Please check this field";
        }
    }
  }

  // Cross-field rule for travel quotes
  if (def.id === "air-quote" && values.return && values.depart && !errors.return && !errors.depart) {
    if (String(values.return) < String(values.depart)) errors.return = "Return must be on or after departure";
  }

  return { ok: Object.keys(errors).length === 0, values, errors };
}
