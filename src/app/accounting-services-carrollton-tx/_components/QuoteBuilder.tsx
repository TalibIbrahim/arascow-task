"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { prefillForm } from "@/components/forms/LeadForm";
import type { QuoteEntity } from "@/content/tax";
import styles from "../tax.module.css";

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

type Props = {
  heading: string;
  entities: QuoteEntity[];
  bookkeeping: number;
  payrollBase: number;
  payrollPerEmployee: number;
  franchise: number;
  blocks: { line: string; body: string }[];
  note: string;
};

/**
 * A split the reader operates: the engagement card on the left stays in view
 * while the controls on the right change it. Every choice persists, so by the
 * last block the card is the reader's own quote.
 *
 * On phones the card comes after the controls, so a slim running total sits
 * at the foot of the screen while the controls are in view (the page's call
 * bar steps aside for it) and goes once the card itself arrives.
 */
export function QuoteBuilder(p: Props) {
  const id = useId();
  const [entityId, setEntityId] = useState(p.entities[0].id);
  const [books, setBooks] = useState(false);
  const [staff, setStaff] = useState(0);
  const [franchiseOn, setFranchiseOn] = useState(true);
  const [mini, setMini] = useState(false);
  const columnRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const column = columnRef.current;
    const card = cardRef.current;
    if (!column || !card || !("IntersectionObserver" in window)) return;
    const narrow = window.matchMedia("(max-width: 55.99rem)");
    let columnIn = false;
    let cardIn = false;
    const update = () => setMini(narrow.matches && columnIn && !cardIn);
    // The controls count once they reach the upper 60% of the screen
    const columnIo = new IntersectionObserver(([e]) => {
      columnIn = e.isIntersecting;
      update();
    }, { rootMargin: "0px 0px -40% 0px" });
    const cardIo = new IntersectionObserver(([e]) => {
      cardIn = e.isIntersecting;
      update();
    });
    columnIo.observe(column);
    cardIo.observe(card);
    narrow.addEventListener("change", update);
    return () => {
      columnIo.disconnect();
      cardIo.disconnect();
      narrow.removeEventListener("change", update);
    };
  }, []);

  const entity = p.entities.find((e) => e.id === entityId) ?? p.entities[0];
  const isBusiness = entity.id === "llc" || entity.id === "scorp";
  const franchise = isBusiness && franchiseOn;
  const payroll = staff > 0 ? p.payrollBase + p.payrollPerEmployee * staff : 0;
  const monthly = (books ? p.bookkeeping : 0) + payroll;
  const yearly = entity.base + (franchise ? p.franchise : 0);
  const firstYear = yearly + monthly * 12;

  const summary = [
    entity.form,
    books ? "monthly bookkeeping" : null,
    staff > 0 ? `payroll for ${staff} ${staff === 1 ? "employee" : "employees"}` : null,
    franchise ? "Texas franchise tax report" : null,
  ]
    .filter(Boolean)
    .join(", ");

  const send = () =>
    prefillForm({
      formId: "tax-consult",
      values: {
        client: entity.id === "individual" ? "Me or my family" : entity.id === "sole" ? "I'm self-employed" : "My business",
        help: books ? "Bookkeeping" : staff > 0 ? "Payroll" : "Tax return preparation",
        message: `Quote from the website: ${summary}. Estimated ${usd.format(yearly)} a year${monthly ? ` plus ${usd.format(monthly)} a month` : ""}.`,
      },
    });

  return (
    <section className={styles.builder} aria-labelledby={`${id}-title`} data-hide-bar>
      <div className={styles.builderColumn} ref={columnRef}>
        <h2 id={`${id}-title`} className={styles.builderTitle}>
          {p.heading}
        </h2>

        <div className={styles.block}>
          <p className={styles.blockLine}>{p.blocks[0].line}</p>
          <p>{p.blocks[0].body}</p>
          <div className={styles.segmented} role="radiogroup" aria-label="Who is filing">
            {p.entities.map((e) => (
              <label key={e.id}>
                <input type="radio" name={`${id}-entity`} value={e.id} checked={e.id === entityId} onChange={() => setEntityId(e.id)} />
                <span>{e.label}</span>
              </label>
            ))}
          </div>
        </div>

        <div className={styles.block}>
          <p className={styles.blockLine}>{p.blocks[1].line}</p>
          <p>{p.blocks[1].body}</p>
          <label className={styles.toggle}>
            <input type="checkbox" role="switch" checked={books} onChange={(e) => setBooks(e.target.checked)} />
            <span className={styles.toggleTrack} aria-hidden="true" />
            Monthly bookkeeping, {usd.format(p.bookkeeping)} a month
          </label>
        </div>

        <div className={styles.block}>
          <p className={styles.blockLine}>{p.blocks[2].line}</p>
          <p>{p.blocks[2].body}</p>
          <label htmlFor={`${id}-staff`} className={styles.rangeLabel}>
            Employees on payroll <output htmlFor={`${id}-staff`} className="tabular">{staff}</output>
          </label>
          <input
            id={`${id}-staff`}
            type="range"
            min={0}
            max={25}
            value={staff}
            onChange={(e) => setStaff(Number(e.target.value))}
            className={styles.range}
            style={{ "--fill": `${(staff / 25) * 100}%` } as CSSProperties}
          />
        </div>

        <div className={styles.block}>
          <p className={styles.blockLine}>{p.blocks[3].line}</p>
          <p>{p.blocks[3].body}</p>
          <label className={styles.toggle}>
            <input
              type="checkbox"
              role="switch"
              checked={franchise}
              disabled={!isBusiness}
              onChange={(e) => setFranchiseOn(e.target.checked)}
            />
            <span className={styles.toggleTrack} aria-hidden="true" />
            {isBusiness ? `Franchise tax report, ${usd.format(p.franchise)} a year` : "Not needed for this return"}
          </label>
        </div>
      </div>
      <div className={styles.builderField}>
        <div className={styles.card} data-ui aria-live="polite" ref={cardRef}>
          <h3 className={styles.cardTitle}>Your quote</h3>
          <dl className={styles.cardLines}>
            <div>
              <dt>{entity.form}</dt>
              <dd className="tabular">{usd.format(entity.base)}</dd>
            </div>
            {books ? (
              <div>
                <dt>Monthly bookkeeping</dt>
                <dd className="tabular">{usd.format(p.bookkeeping)}/mo</dd>
              </div>
            ) : null}
            {staff > 0 ? (
              <div>
                <dt>
                  Payroll, {staff} {staff === 1 ? "employee" : "employees"}
                </dt>
                <dd className="tabular">{usd.format(payroll)}/mo</dd>
              </div>
            ) : null}
            {franchise ? (
              <div>
                <dt>Texas franchise tax report</dt>
                <dd className="tabular">{usd.format(p.franchise)}</dd>
              </div>
            ) : null}
          </dl>
          <div className={styles.cardTotal}>
            <span>First year</span>
            <strong className="tabular">{usd.format(firstYear)}</strong>
          </div>
          <a href="#consult" className="btn" onClick={send}>
            Send me this quote
          </a>
          <p className={styles.cardNote}>{p.note}</p>
        </div>
      </div>

      <div className={styles.mini} data-on={mini || undefined} inert={!mini}>
        <p className={styles.miniTotal}>
          <span>First year</span>
          <strong className="tabular">{usd.format(firstYear)}</strong>
        </p>
        <a href="#consult" className="btn" onClick={send}>
          Send me this quote
        </a>
      </div>
    </section>
  );
}
