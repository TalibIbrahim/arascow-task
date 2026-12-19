"use client";

import { useEffect } from "react";

/**
 * The phone action bar steps aside while the hero, a lead form or the footer
 * is on screen: each of those already carries its own call to action, and the
 * bar would otherwise cover it. Without JavaScript the bar simply stays.
 */
export function ActionBarWatcher({ targetId }: { targetId: string }) {
  useEffect(() => {
    const bar = document.getElementById(targetId);
    const targets = Array.from(document.querySelectorAll<HTMLElement>("main > section:first-of-type, [data-hide-bar], main form, footer"));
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
      // Extend the watch area below the screen so the bar is gone before a
      // target arrives under it; the hero hides it only while its lower part
      // (where its buttons sit) is still on screen.
      { rootMargin: "0px 0px 25% 0px" },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [targetId]);
  return null;
}
