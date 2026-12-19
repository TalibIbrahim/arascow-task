"use client";

import { useId, useState, type CSSProperties } from "react";
import { ArrowRight, Plane } from "lucide-react";
import { prefillForm } from "@/components/forms/LeadForm";
import type { Origin } from "@/content/air";
import styles from "../air.module.css";

export function money(n: number, currency: "GBP" | "USD") {
  return new Intl.NumberFormat(currency === "GBP" ? "en-GB" : "en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(n);
}

/**
 * Pick where you fly from and to. The boarding pass reprints with the
 * airline's fare struck through and the half fare beside it, and "Get this
 * fare" fills the quote form below. Every route and fare is in the HTML, so
 * the table reads fine without JavaScript.
 */
export function FarePicker({ origins, note }: { origins: Origin[]; note: string }) {
  const id = useId();
  const [originId, setOriginId] = useState(origins[0].id);
  const origin = origins.find((o) => o.id === originId) ?? origins[0];
  const [routeIndex, setRouteIndex] = useState(0);
  const route = origin.routes[Math.min(routeIndex, origin.routes.length - 1)];
  const ours = Math.round(route.airlineFare / 2);

  return (
    <div className={styles.picker}>
      <div className={styles.pass} aria-live="polite" data-reveal>
        <div className={styles.passMain}>
          <div className={styles.passRoute}>
            <span>
              <strong>{origin.from.code}</strong>
              {origin.from.city}
            </span>
            <Plane aria-hidden className={styles.passPlane} size={22} />
            <span>
              <strong>{route.to.code}</strong>
              {route.to.city}
            </span>
          </div>
          <dl className={styles.passFacts}>
            <div>
              <dt>Flight time</dt>
              <dd>{route.duration}</dd>
            </div>
            <div>
              <dt>Stops</dt>
              <dd>{route.stops}</dd>
            </div>
            <div>
              <dt>Cabin</dt>
              <dd>Business</dd>
            </div>
          </dl>
        </div>
        <div className={styles.passStub}>
          <h3 className={styles.passLabel}>Your business class fare</h3>
          <p className={`${styles.passNow} tabular`}>{money(ours, origin.currency)}</p>
          <p className={styles.passWas}>
            instead of the airline&apos;s <s className="tabular">{money(route.airlineFare, origin.currency)}</s>. You save{" "}
            {money(route.airlineFare - ours, origin.currency)}.
          </p>
          <a
            href="#quote"
            className="btn"
            onClick={() =>
              prefillForm({
                formId: "air-quote",
                values: { from: `${origin.from.city} (${origin.from.code})`, to: `${route.to.city} (${route.to.code})` },
              })
            }
          >
            Get this fare <ArrowRight aria-hidden size={18} />
          </a>
        </div>
      </div>

      <div className={styles.routes} data-reveal style={{ "--d": "90ms" } as CSSProperties}>
        <div className={styles.origins} role="radiogroup" aria-label="Flying from">
          {origins.map((o) => (
            <label key={o.id} className={styles.originChoice}>
              <input
                type="radio"
                name={`${id}-origin`}
                value={o.id}
                checked={o.id === originId}
                onChange={() => {
                  setOriginId(o.id);
                  setRouteIndex(0);
                }}
              />
              <span>{o.label}</span>
            </label>
          ))}
        </div>
        <fieldset className={styles.routeList}>
          <legend className="sr-only">Destination from {origin.from.city}</legend>
          {origin.routes.map((r, i) => (
            <label key={r.to.code} className={styles.routeRow}>
              <input
                type="radio"
                name={`${id}-route`}
                value={r.to.code}
                checked={i === routeIndex}
                onChange={() => setRouteIndex(i)}
              />
              <span className={styles.routeCity}>{r.to.city}</span>
              <span className={styles.routeTime}>{r.duration}</span>
              <span className={styles.routeFare}>
                <s className="tabular">{money(r.airlineFare, origin.currency)}</s>{" "}
                <strong className="tabular">{money(Math.round(r.airlineFare / 2), origin.currency)}</strong>
              </span>
            </label>
          ))}
        </fieldset>
        <p className={styles.routeNote}>{note}</p>
      </div>
    </div>
  );
}
