"use client";

import { useEffect, useState } from "react";
import type { Deadline } from "@/content/tax";
import styles from "../tax.module.css";

const fmt = new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

function dayCount(fromIso: string, toIso: string) {
  return Math.round((Date.parse(`${toIso}T00:00:00Z`) - Date.parse(`${fromIso}T00:00:00Z`)) / 86_400_000);
}

/**
 * The next three tax deadlines, counted in days from today in Carrollton's
 * time zone. The server sends the first three dates of the list; the browser
 * moves the window forward and adds the countdown.
 */
export function DeadlinePanel({ deadlines }: { deadlines: Deadline[] }) {
  const [today, setToday] = useState<string | null>(null);

  useEffect(() => {
    const iso = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago" }).format(new Date());
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the date is only known in the browser
    setToday(iso);
  }, []);

  const upcoming = (today ? deadlines.filter((d) => d.date >= today) : deadlines).slice(0, 3);

  return (
    <div className={styles.panel} data-ui>
      <h2 className={styles.panelTitle}>Next tax deadlines</h2>
      <ol className={styles.panelList}>
        {upcoming.map((d, i) => {
          const days = today ? dayCount(today, d.date) : null;
          return (
            <li key={d.date + d.label} className={i === 0 ? styles.panelNext : undefined}>
              <span className={styles.panelWhat}>
                <strong>{d.label}</strong>
                <span>{d.who}</span>
              </span>
              <span className={styles.panelWhen}>
                <time dateTime={d.date}>{fmt.format(new Date(`${d.date}T00:00:00Z`))}</time>
                {days !== null ? (
                  <span className="tabular">{days === 0 ? "Today" : days === 1 ? "Tomorrow" : `in ${days} days`}</span>
                ) : null}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
