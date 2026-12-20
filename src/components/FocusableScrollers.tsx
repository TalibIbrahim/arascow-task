"use client";

import { useEffect } from "react";

/**
 * A row that scrolls sideways must be reachable by keyboard, so its arrow
 * keys can scroll it. This makes each element matching `selector` focusable
 * while it actually overflows (a phone), and takes that away when it does
 * not (a laptop, where the same rows are an ordinary table).
 */
export function FocusableScrollers({ selector, label }: { selector: string; label: string }) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(selector));
    const update = () => {
      for (const el of els) {
        if (el.scrollWidth > el.clientWidth + 1) {
          el.tabIndex = 0;
          el.setAttribute("aria-label", `${el.querySelector("th")?.textContent ?? ""}: ${label}`);
        } else {
          el.removeAttribute("tabindex");
          el.removeAttribute("aria-label");
        }
      }
    };
    update();
    const ro = new ResizeObserver(update);
    els.forEach((el) => ro.observe(el));
    return () => ro.disconnect();
  }, [selector, label]);
  return null;
}
