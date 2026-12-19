"use client";

import { useId, useState } from "react";
import { prefillForm } from "@/components/forms/LeadForm";
import type { VisitOption } from "@/content/dental";
import styles from "../dental.module.css";

/**
 * Choose why you're coming in; see how long it takes, what happens and what it
 * costs. "Book this visit" carries the choice into the booking form below.
 * Without JavaScript the first option's details are shown as plain content.
 */
export function VisitPlanner({ options }: { options: VisitOption[] }) {
  const [active, setActive] = useState(options[0].id);
  const groupId = useId();
  const current = options.find((o) => o.id === active) ?? options[0];

  return (
    <div className={styles.planner}>
      <fieldset className={styles.plannerChoices}>
        <legend className={styles.plannerLegend}>I&apos;m coming in for</legend>
        {options.map((o) => (
          <label key={o.id} className={styles.plannerChoice}>
            <input
              type="radio"
              name={`${groupId}-reason`}
              value={o.id}
              checked={active === o.id}
              onChange={() => setActive(o.id)}
            />
            <span>{o.label}</span>
          </label>
        ))}
      </fieldset>

      <div className={styles.plannerResult} aria-live="polite">
        <h3 className={styles.plannerName}>{current.label}</h3>
        <div className={styles.plannerPrice}>
          <span className={`${styles.priceFigure} tabular`}>{current.price}</span>
          <span className={styles.priceNote}>{current.priceNote}</span>
        </div>
        <p className={styles.plannerTime}>{current.time}</p>
        <ol className={styles.plannerSteps}>
          {current.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
        <a
          href="#book"
          className="btn"
          onClick={() => prefillForm({ formId: "dental-booking", values: { reason: current.formReason } })}
        >
          Book this visit
        </a>
      </div>
    </div>
  );
}
