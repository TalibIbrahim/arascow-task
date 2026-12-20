"use client";

import { useActionState, useEffect, useRef } from "react";
import { submitLead, type LeadState } from "@/app/actions/lead";
import { ATTRIBUTION_FIELDS, FORMS, HONEYPOT, type FieldDef, type FormId } from "@/lib/leads/forms";
import { ATTRIBUTION_KEY } from "./AttributionCapture";
import styles from "./form.module.css";

export const PREFILL_EVENT = "lh:prefill";
export type PrefillDetail = { formId: FormId; values: Record<string, string> };

/** Lets an interactive section (route picker, visit planner…) fill the form. */
export function prefillForm(detail: PrefillDetail) {
  window.dispatchEvent(new CustomEvent<PrefillDetail>(PREFILL_EVENT, { detail }));
}

type Props = {
  formId: FormId;
  /** Page path, stored with the lead */
  page: string;
  className?: string;
  /** Two-column layout on wide screens */
  columns?: 1 | 2;
  submitClassName?: string;
  /** Small reassurance line under the button */
  note?: string;
  id?: string;
};

const initial: LeadState = { status: "idle" };

export function LeadForm({ formId, page, className = "", columns = 1, submitClassName = "", note, id }: Props) {
  const def = FORMS[formId];
  const [state, formAction, pending] = useActionState(submitLead, initial);
  const formRef = useRef<HTMLFormElement>(null);
  const summaryRef = useRef<HTMLParagraphElement>(null);

  // Fill attribution + timing fields in the browser
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    // With JavaScript, every send gets the site's own errors, named and tied to
    // their fields (the server checks every field). Without it, the browser's
    // built-in checks stay on.
    form.noValidate = true;
    const started = form.elements.namedItem("started_at") as HTMLInputElement | null;
    if (started && !started.value) started.value = String(Date.now());
    try {
      const attr = JSON.parse(sessionStorage.getItem(ATTRIBUTION_KEY) ?? "{}") as Record<string, string>;
      for (const key of ATTRIBUTION_FIELDS) {
        const input = form.elements.namedItem(`attr_${key}`) as HTMLInputElement | null;
        if (input && attr[key]) input.value = attr[key];
      }
    } catch {
      /* storage unavailable */
    }
  }, []);

  // Accept values from interactive sections on the page
  useEffect(() => {
    const onPrefill = (e: Event) => {
      const { detail } = e as CustomEvent<PrefillDetail>;
      if (detail.formId !== formId || !formRef.current) return;
      for (const [name, value] of Object.entries(detail.values)) {
        const el = formRef.current.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement | RadioNodeList | null;
        if (!el) continue;
        if (el instanceof RadioNodeList) el.value = value;
        else el.value = value;
      }
      // Hand the visitor on to the first field still to fill, so keyboard and
      // screen reader users land in the form the tool just filled in. The
      // link's own jump to the form section has already scrolled the page.
      const form = formRef.current;
      requestAnimationFrame(() => {
        const next = Array.from(form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>("input, select, textarea")).find(
          (f) => f.type !== "hidden" && !f.closest("[aria-hidden='true']") && !f.disabled && f.required && !f.value,
        );
        next?.focus({ preventScroll: true });
      });
    };
    window.addEventListener(PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill);
  }, [formId]);

  // After a failed submit, move focus to the first problem so keyboard and
  // screen-reader users land on it.
  useEffect(() => {
    if (state.status !== "error") return;
    const firstBad = state.errors ? Object.keys(state.errors)[0] : undefined;
    const target = firstBad ? formRef.current?.querySelector<HTMLElement>(`[name="${firstBad}"]`) : summaryRef.current;
    target?.focus();
  }, [state]);

  const errors = state.errors ?? {};
  const values = state.values ?? {};
  const uid = id ?? formId;

  return (
    <form
      ref={formRef}
      action={formAction}
      className={`${styles.form} ${columns === 2 ? styles.two : ""} ${className}`}
      aria-describedby={state.status === "error" ? `${uid}-summary` : undefined}
    >
      <input type="hidden" name="form_id" value={formId} />
      <input type="hidden" name="page" value={page} />
      <input type="hidden" name="started_at" defaultValue="" />
      {ATTRIBUTION_FIELDS.map((k) => (
        <input key={k} type="hidden" name={`attr_${k}`} defaultValue="" />
      ))}
      {/* Honeypot: invisible to people and assistive tech, attractive to bots */}
      <div className={styles.hp} aria-hidden="true">
        <label htmlFor={`${uid}-${HONEYPOT}`}>Fax number</label>
        <input id={`${uid}-${HONEYPOT}`} name={HONEYPOT} type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      {state.status === "error" && state.message ? (
        <p id={`${uid}-summary`} ref={summaryRef} tabIndex={-1} role="alert" className={styles.summary}>
          {state.message}
        </p>
      ) : null}

      {def.fields.map((field) => (
        <Field key={field.name} field={field} uid={uid} error={errors[field.name]} value={values[field.name]} />
      ))}

      <div className={styles.submitRow}>
        <button type="submit" className={`btn ${styles.submit} ${submitClassName}`} disabled={pending} aria-disabled={pending}>
          {pending ? "Sending…" : def.submitLabel}
        </button>
        {note ? <p className={styles.note}>{note}</p> : null}
      </div>
    </form>
  );
}

function Field({ field, uid, error, value }: { field: FieldDef; uid: string; error?: string; value?: string }) {
  const id = `${uid}-${field.name}`;
  const errId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = [field.hint ? hintId : null, error ? errId : null].filter(Boolean).join(" ") || undefined;
  const common = {
    id,
    name: field.name,
    required: field.required,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
  } as const;
  const wide = field.wide || field.type === "textarea";

  if (field.type === "radio" && field.options) {
    return (
      <fieldset
        className={`${styles.field} ${wide ? styles.wide : ""}`}
        role="radiogroup"
        aria-describedby={describedBy}
        aria-invalid={error ? true : undefined}
      >
        <legend className={styles.label}>
          {field.label}
          {field.required ? <span aria-hidden="true"> *</span> : null}
        </legend>
        <div className={styles.chips}>
          {field.options.map((opt) => (
            <label key={opt} className={styles.chip}>
              <input
                type="radio"
                name={field.name}
                value={opt}
                required={field.required}
                defaultChecked={value ? value === opt : undefined}
              />
              <span>{opt}</span>
            </label>
          ))}
        </div>
        {error ? (
          <p id={errId} className={styles.error}>
            {error}
          </p>
        ) : null}
      </fieldset>
    );
  }

  if (field.type === "checkbox") {
    return (
      <div className={`${styles.field} ${styles.wide}`}>
        <label className={styles.check}>
          <input type="checkbox" {...common} defaultChecked={value === "on"} />
          <span>{field.label}</span>
        </label>
      </div>
    );
  }

  return (
    <div className={`${styles.field} ${wide ? styles.wide : ""}`}>
      <label htmlFor={id} className={styles.label}>
        {field.label}
        {field.required ? <span aria-hidden="true"> *</span> : null}
      </label>
      {field.hint ? (
        <p id={hintId} className={styles.hint}>
          {field.hint}
        </p>
      ) : null}
      {field.type === "select" ? (
        <select {...common} className={styles.control} defaultValue={value ?? field.defaultValue ?? ""}>
          {!field.defaultValue ? (
            <option value="" disabled>
              Choose…
            </option>
          ) : null}
          {field.options?.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : field.type === "textarea" ? (
        <textarea {...common} className={styles.control} rows={4} maxLength={field.maxLength} defaultValue={value ?? ""} />
      ) : (
        <input
          {...common}
          type={field.type}
          className={styles.control}
          autoComplete={field.autoComplete}
          inputMode={field.inputMode}
          maxLength={field.maxLength}
          placeholder={field.placeholder}
          pattern={field.pattern}
          title={field.patternMessage}
          defaultValue={value ?? field.defaultValue ?? ""}
        />
      )}
      {error ? (
        <p id={errId} className={styles.error}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
