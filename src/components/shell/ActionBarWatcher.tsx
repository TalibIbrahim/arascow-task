"use client";

import { useEffect } from "react";

/**
 * The phone action bar steps aside while the hero's own buttons, a lead form
 * or the footer is on screen: each of those already carries its own call to
 * action, and the bar would otherwise cover it. On a short phone, where a
 * tall hero photo pushes its buttons below the fold, the bar shows until the
 * buttons arrive, so the first screen always has a way to call or book.
 * Without JavaScript the bar simply stays.
 */
export function ActionBarWatcher({ targetId }: { targetId: string }) {
  useEffect(() => {
    const bar = document.getElementById(targetId);
    const hero = document.querySelector<HTMLElement>("main > section:first-of-type");
    const heroButtons = hero ? Array.from(hero.querySelectorAll<HTMLElement>(".btn, a[href^='tel:']")) : [];
    const targets = [
      ...(heroButtons.length ? heroButtons : hero ? [hero] : []),
      ...Array.from(document.querySelectorAll<HTMLElement>("[data-hide-bar], main form, footer")),
    ];
    if (!bar || targets.length === 0 || !("IntersectionObserver" in window)) return;
    const visible = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target);
          else visible.delete(e.target);
        }
        bar.toggleAttribute("data-away", visible.size > 0);
      },
      // Extend the watch area below the screen by the bar's own height, so
      // the bar is gone before a target arrives under it, but still shows
      // while the buttons are further down
      { rootMargin: "0px 0px 80px 0px" },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [targetId]);
  return null;
}
