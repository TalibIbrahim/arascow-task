"use client";

import { useEffect } from "react";

const SELECTOR = "[data-reveal]:not(.is-in)";

/**
 * One observer for the whole page: every element marked `data-reveal` rises in
 * once as it enters the viewport. Content is visible without JavaScript (the CSS
 * only hides it under `.js`), and nothing waits on this to be readable.
 *
 * Elements that mount later (a Suspense boundary resolving, a re-keyed card in
 * an interactive widget) are picked up by a MutationObserver, so nothing can be
 * left hidden because it arrived after the first pass.
 */
export function RevealObserver() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => el.classList.add("is-in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    const watch = (root: ParentNode) => {
      if (root instanceof HTMLElement && root.matches(SELECTOR)) io.observe(root);
      root.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => io.observe(el));
    };
    watch(document);

    const mo = new MutationObserver((records) => {
      for (const r of records) r.addedNodes.forEach((n) => n instanceof HTMLElement && watch(n));
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
