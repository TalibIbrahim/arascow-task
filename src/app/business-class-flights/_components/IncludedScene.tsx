"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import styles from "../air.module.css";

/**
 * One photograph held on screen while six short statements step down a
 * stack: the active one in full ink, the rest in the softer ink (never faded
 * below readable contrast). Invisible markers, one per statement, decide which
 * is active. Without JavaScript the first stays active and all are readable.
 */
export function IncludedScene({ heading, statements, photo }: { heading: string; statements: string[]; photo: ReactNode }) {
  const [active, setActive] = useState(0);
  const markers = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const els = markers.current.filter(Boolean) as HTMLDivElement[];
    if (!("IntersectionObserver" in window) || els.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className={styles.scene} aria-labelledby="air-included">
      <div className={styles.sceneStage} style={{ "--step": active } as CSSProperties}>
        <div className={styles.scenePhoto}>{photo}</div>
        <div className={styles.sceneScrim} aria-hidden="true" />
        <div className={styles.sceneText}>
          <h2 id="air-included" className={styles.sceneHeading}>
            {heading}
          </h2>
          <ul className={styles.sceneList}>
            {statements.map((s, i) => (
              <li key={s} className={i === active ? styles.sceneOn : undefined} aria-current={i === active ? "true" : undefined}>
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className={styles.sceneMarkers} aria-hidden="true">
        {statements.map((s, i) => (
          <div
            key={s}
            data-index={i}
            ref={(el) => {
              markers.current[i] = el;
            }}
          />
        ))}
      </div>
    </section>
  );
}
