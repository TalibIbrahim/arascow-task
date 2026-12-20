"use server";

import { createHash, randomUUID } from "node:crypto";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { db, ensureSchema } from "@/lib/db";
import { hit } from "@/lib/rate-limit";
import { ATTRIBUTION_FIELDS, FORMS, HONEYPOT, type FormId } from "@/lib/leads/forms";
import { notifyLead } from "@/lib/leads/notify";
import { validateForm, type FieldErrors } from "@/lib/leads/validate";
import { DIVISIONS, BRAND } from "@/lib/site";

export type LeadState = {
  status: "idle" | "error";
  message?: string;
  errors?: FieldErrors;
  values?: Record<string, string>;
};

const MIN_FILL_MS = 2500;
const CORE = new Set(["name", "email", "phone", "message"]);

const SALT = process.env.LEAD_IP_SALT;
if (!SALT && process.env.NODE_ENV === "production") {
  console.warn("[lead] LEAD_IP_SALT is not set: IP hashes will not be stored with leads");
}

/**
 * A salted hash of the visitor's IP, used for the rate limit. With a public
 * fallback salt the hash of an IPv4 address could be reversed by trying all
 * 4.3 billion addresses, so it is only stored with a lead when LEAD_IP_SALT
 * (a secret) is set.
 */
function hashIp(ip: string): string {
  return createHash("sha256").update(`${SALT ?? "larkhaven-rate-limit"}:${ip}`).digest("hex").slice(0, 32);
}

function str(v: FormDataEntryValue | null, max = 300): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

/** Each send gets its own reference, so the page counts one conversion per send. */
/**
 * The success page. `ref` marks a real send: the page counts one conversion
 * per ref, so a bot shown the same page (without one) is never counted.
 */
function thankYou(formId: FormId, counted = true): never {
  const ref = counted ? `&ref=${crypto.randomUUID().slice(0, 8)}` : "";
  redirect(`/thank-you?form=${encodeURIComponent(formId)}${ref}`);
}

/**
 * Handles every lead form on the site (progressively enhanced: it works as a
 * plain HTML POST before JavaScript loads, and with useActionState after).
 */
export async function submitLead(_prev: LeadState, formData: FormData): Promise<LeadState> {
  const formId = str(formData.get("form_id"), 40) as FormId;
  // Own keys only: "constructor" or "__proto__" must not resolve to a form
  const def = Object.hasOwn(FORMS, formId) ? FORMS[formId] : undefined;
  if (!def) return { status: "error", message: "This form could not be found. Please refresh the page and try again." };

  // 1. Bots: a filled honeypot gets a normal-looking success page, so it
  //    learns nothing, but nothing is stored or sent and no conversion counts.
  if (str(formData.get(HONEYPOT))) thankYou(formId, false);

  const echo: Record<string, string> = {};
  for (const f of def.fields) {
    const v = formData.get(f.name);
    if (typeof v === "string") echo[f.name] = v.slice(0, f.maxLength ?? 500);
  }

  // 2. Validate against the same definition the form was rendered from.
  //    A send with mistakes stores and emails nothing, so it does not count
  //    towards the limit: a person fixing typos is never locked out.
  const { ok, values, errors } = validateForm(def, formData);
  if (!ok) {
    return { status: "error", message: "Please check the highlighted fields.", errors, values: echo };
  }

  //    A complete form sent within a couple of seconds of the page opening is
  //    usually a script, but can be a person using autofill: ask them to send
  //    again instead of dropping it. The second send is past the threshold.
  const started = Number(str(formData.get("started_at"), 20));
  if (Number.isFinite(started) && started > 0 && Date.now() - started < MIN_FILL_MS) {
    return { status: "error", message: "That was quick! Please check your details and press send once more.", values: echo };
  }

  // 3. Rate limit per visitor and form, on sends that would be stored
  const h = await headers();
  const ip = (h.get("x-forwarded-for")?.split(",")[0] ?? h.get("x-real-ip") ?? "unknown").trim();
  const ipHash = hashIp(ip);
  const limit = await hit(`${ipHash}:${formId}`);

  if (!limit.allowed) {
    const phone = def.service === "group" ? BRAND.phone.display : DIVISIONS[def.service].phone.display;
    return {
      status: "error",
      message: `You've sent several requests in a few minutes, so we've paused this form for a short while. Please call us on ${phone} instead.`,
      values: echo,
    };
  }

  const attribution: Record<string, string> = {};
  for (const key of ATTRIBUTION_FIELDS) {
    const v = str(formData.get(`attr_${key}`), 300);
    if (v) attribution[key] = v;
  }
  const page = str(formData.get("page"), 200) || undefined;

  const details: Record<string, string | boolean> = {};
  for (const [k, v] of Object.entries(values)) if (!CORE.has(k) && v !== "") details[k] = v;

  const lead = {
    id: randomUUID(),
    formId,
    service: def.service,
    name: String(values.name ?? ""),
    email: values.email ? String(values.email) : undefined,
    phone: values.phone ? String(values.phone) : undefined,
    message: values.message ? String(values.message) : undefined,
    details,
    attribution,
    page,
  };

  // 4. Store
  const sql = db();
  if (sql) {
    try {
      await ensureSchema();
      await sql`
        insert into leads (id, form_id, service, name, email, phone, message, details, attribution, page, ip_hash, user_agent)
        values (${lead.id}, ${lead.formId}, ${lead.service}, ${lead.name}, ${lead.email ?? null}, ${lead.phone ?? null},
                ${lead.message ?? null}, ${JSON.stringify(lead.details)}::jsonb, ${JSON.stringify(lead.attribution)}::jsonb,
                ${lead.page ?? null}, ${SALT ? ipHash : null}, ${h.get("user-agent")?.slice(0, 300) ?? null})`;
    } catch (err) {
      console.error("[lead] could not store lead", err);
      return {
        status: "error",
        message: "Something went wrong on our side and your request was not sent. Please try again, or call us.",
        values: echo,
      };
    }
  } else {
    console.info("[lead] received (no DATABASE_URL set, not stored)", { id: lead.id, formId, service: def.service });
  }

  // 5. Tell the team (optional channels, never blocks the visitor's success)
  await notifyLead(lead);

  thankYou(formId);
}
