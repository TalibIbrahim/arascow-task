"use client";

import { useId, useState, type CSSProperties } from "react";
import { prefillForm } from "@/components/forms/LeadForm";
import type { Sector } from "@/content/ads";
import styles from "../ads.module.css";

const gbp = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 });
const whole = new Intl.NumberFormat("en-GB", { maximumFractionDigits: 0 });

function spendBand(budget: number) {
  if (budget < 1000) return "Under £1,000";
  if (budget < 5000) return "£1,000–£5,000";
  if (budget < 20000) return "£5,000–£20,000";
  return "£20,000+";
}

/**
 * Monthly budget and sector in; clicks, enquiries and cost per enquiry out.
 * The sums are shown, not hidden: budget ÷ cost per click × conversion rate.
 */
export function BudgetEstimator({
  sectors,
  min,
  max,
  step,
  initial,
}: {
  sectors: Sector[];
  min: number;
  max: number;
  step: number;
  initial: number;
}) {
  const id = useId();
  const [budget, setBudget] = useState(initial);
  const [sectorId, setSectorId] = useState(sectors[0].id);
  const sector = sectors.find((s) => s.id === sectorId) ?? sectors[0];

  const clicks = budget / sector.cpc;
  // Round the enquiries first, so the shown cost per enquiry multiplies back to the budget
  const leads = Math.round(clicks * sector.cvr);
  const cpl = leads > 0 ? budget / leads : 0;
  const fill = `${((budget - min) / (max - min)) * 100}%`;

  return (
    <div className={styles.estimator}>
      <div className={styles.estInputs}>
        <div className={styles.estField}>
          <label htmlFor={`${id}-budget`} className={styles.estLabel}>
            Monthly ad budget <output htmlFor={`${id}-budget`} className={`${styles.estBudget} tabular`}>{gbp.format(budget)}</output>
          </label>
          <input
            id={`${id}-budget`}
            type="range"
            min={min}
            max={max}
            step={step}
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
            aria-valuetext={`${gbp.format(budget)} a month`}
            className={styles.range}
            style={{ "--fill": fill } as CSSProperties}
          />
        </div>
        <fieldset className={styles.estSectors}>
          <legend className={styles.estLabel}>Your sector</legend>
          {sectors.map((s) => (
            <label key={s.id} className={styles.chip}>
              <input type="radio" name={`${id}-sector`} value={s.id} checked={s.id === sectorId} onChange={() => setSectorId(s.id)} />
              <span>{s.label}</span>
            </label>
          ))}
        </fieldset>
        <p className={styles.estSum}>
          {gbp.format(budget)} ÷ £{sector.cpc.toFixed(2)} a click = <strong className="tabular">{whole.format(clicks)} clicks</strong>,
          and {Math.round(sector.cvr * 1000) / 10}% of them get in touch.
        </p>
        <a
          href="#audit"
          className="btn"
          onClick={() =>
            prefillForm({
              formId: "ads-audit",
              values: {
                spend: spendBand(budget),
                goal: sector.id === "retail" ? "More online sales" : "More enquiries",
                message:
                  `From the budget estimator (${sector.label}): ${gbp.format(budget)} a month, ` +
                  `about ${whole.format(clicks)} clicks at £${sector.cpc.toFixed(2)}, ` +
                  `${whole.format(leads)} enquiries at ${gbp.format(cpl)} each. Please check these against my account.`,
              },
            })
          }
        >
          Check these figures for my account
        </a>
      </div>
      <div className={styles.estLeads} aria-live="polite">
        <h3 className={styles.estTileTitle}>Enquiries a month</h3>
        <p className={`${styles.estFigure} tabular`}>{whole.format(leads)}</p>
        <p className={styles.estCaption}>from about {whole.format(clicks)} clicks</p>
      </div>
      <div className={styles.estCpl} aria-live="polite">
        <h3 className={styles.estTileTitle}>Cost per enquiry</h3>
        <p className={`${styles.estFigure} tabular`}>{gbp.format(cpl)}</p>
        <p className={styles.estCaption}>before our management fee</p>
      </div>
    </div>
  );
}
