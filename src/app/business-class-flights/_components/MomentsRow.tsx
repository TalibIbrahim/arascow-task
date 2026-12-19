"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import styles from "../air.module.css";

/**
 * A row of moments that scrolls sideways with snap points. Two buttons step
 * it on wide screens; a bar shows how far along it is. It is an ordinary
 * scrolling list, so touch, trackpad and keyboard all work without the script.
 */
export function MomentsRow({ heading, children }: { heading: ReactNode; children: ReactNode }) {
  const row = useRef<HTMLOListElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = el.scrollWidth - el.clientWidth;
      const shown = el.clientWidth / el.scrollWidth;
      const at = max > 0 ? el.scrollLeft / max : 0;
      if (bar.current) {
        bar.current.style.width = `${Math.max(shown * 100, 8)}%`;
        bar.current.style.transform = `translateX(${(at * (1 - shown) * 100) / shown}%)`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const step = (dir: 1 | -1) => {
    const el = row.current;
    if (!el) return;
    const item = el.querySelector("li");
    const w = item ? item.getBoundingClientRect().width + 32 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * w, behavior: "smooth" });
  };

  return (
    <div className={styles.moments}>
      <div className={`frame ${styles.momentsHead}`}>
        {heading}
        <div className={styles.momentsButtons}>
          <button type="button" onClick={() => step(-1)} aria-label="Previous step">
            <ArrowLeft aria-hidden size={20} />
          </button>
          <button type="button" onClick={() => step(1)} aria-label="Next step">
            <ArrowRight aria-hidden size={20} />
          </button>
        </div>
      </div>
      <div className={`frame ${styles.momentsTrack}`} aria-hidden="true">
        <span ref={bar} />
      </div>
      <ol ref={row} className={styles.momentsRow} tabIndex={0} aria-label="How the 50% works, step by step">
        {children}
      </ol>
    </div>
  );
}
