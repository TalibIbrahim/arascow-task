"use client";

import { useId, useState, type CSSProperties } from "react";
import type { Stage } from "@/content/water";
import styles from "../water.module.css";

/**
 * "How long has the water been there?" A five-step slider (also operable by
 * arrow keys) that shows what is happening to the house at that point, the
 * risk, and what to do in the next ten minutes.
 */
export function WaterTimeline({ stages, phoneHref, phoneDisplay }: { stages: Stage[]; phoneHref: string; phoneDisplay: string }) {
  const [index, setIndex] = useState(0);
  const id = useId();
  const stage = stages[index];

  return (
    <div className={styles.timeline}>
      <div className={styles.timelineControl}>
        <label htmlFor={`${id}-range`} className={styles.timelineLabel}>
          How long has the water been there?
        </label>
        <input
          id={`${id}-range`}
          type="range"
          min={0}
          max={stages.length - 1}
          step={1}
          value={index}
          onChange={(e) => setIndex(Number(e.target.value))}
          aria-valuetext={stage.label}
          className={styles.range}
          style={{ "--fill": `${(index / (stages.length - 1)) * 100}%` } as CSSProperties}
        />
        <div className={styles.ticks} aria-hidden="true">
          {stages.map((s, i) => (
            <button
              key={s.id}
              type="button"
              tabIndex={-1}
              className={i === index ? styles.tickOn : styles.tick}
              onClick={() => setIndex(i)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.timelineOut} aria-live="polite">
        <div className={styles.timelineNow}>
          <h3 className={styles.stageTitle}>{stage.title}</h3>
          <ul className={styles.happening}>
            {stage.happening.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
          <div className={styles.risk}>
            <span className={styles.riskBar} aria-hidden="true">
              {[1, 2, 3, 4, 5].map((n) => (
                <span key={n} className={n <= stage.risk ? styles.riskOn : undefined} />
              ))}
            </span>
            <span>
              <strong>Risk {stage.risk} of 5.</strong> {stage.riskLabel}
            </span>
          </div>
        </div>
        <div className={styles.timelineDo} data-hide-bar>
          <h3 className={styles.doTitle}>Do this in the next 10 minutes</h3>
          <ol className={styles.doList}>
            {stage.doNow.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ol>
          <a href={phoneHref} className="btn" data-track="call">
            Call {phoneDisplay}
          </a>
        </div>
      </div>
    </div>
  );
}
