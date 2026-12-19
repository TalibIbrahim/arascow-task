"use client";

import { useEffect } from "react";

/**
 * The phone action bar steps aside while a lead form or the footer is on
 * screen: the visitor is already where the bar would send them, and the bar
 * would otherwise cover the form's own button. Without JavaScript the bar
 * simply stays.
 */
export function ActionBarWatcher({ targetId }: { targetId: string }) {
  useEffect(() => {
    const bar = document.getElementById(targetId);
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-hide-bar], main form, footer"));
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
      // Extend the watch area below the screen so the bar is gone before
      // the target arrives under it.
      { rootMargin: "0px 0px 25% 0px" },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [targetId]);
  return null;
}
