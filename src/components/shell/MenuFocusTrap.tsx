"use client";

import { useEffect } from "react";

/**
 * The phone menu is a full-screen popover. Popovers are not modal, so while it
 * is open everything outside it is made inert: Tab stays inside the menu and
 * screen readers do not wander into the page behind. Closing restores it.
 */
export function MenuFocusTrap({ targetId }: { targetId: string }) {
  useEffect(() => {
    const sheet = document.getElementById(targetId);
    if (!sheet) return;
    let made: HTMLElement[] = [];

    const release = () => {
      for (const el of made) el.inert = false;
      made = [];
    };

    // Release before the menu closes, so the browser can hand focus back to
    // the menu button (an inert button cannot take it)
    const onBeforeToggle = (e: Event) => {
      if ((e as ToggleEvent).newState === "closed") release();
    };

    const onToggle = (e: Event) => {
      const open = (e as ToggleEvent).newState === "open";
      release();
      if (!open) return;
      // Every sibling along the path from the sheet up to <body>
      for (let node: HTMLElement | null = sheet; node && node !== document.body; node = node.parentElement) {
        const parent: HTMLElement | null = node.parentElement;
        if (!parent) break;
        for (const sib of Array.from(parent.children)) {
          if (sib === node || !(sib instanceof HTMLElement) || sib.inert) continue;
          if (sib.tagName === "SCRIPT" || sib.tagName === "STYLE") continue;
          sib.inert = true;
          made.push(sib);
        }
      }
      // Start keyboard and screen reader users inside the menu
      requestAnimationFrame(() => sheet.querySelector<HTMLElement>("nav a[href]")?.focus());
    };

    sheet.addEventListener("beforetoggle", onBeforeToggle);
    sheet.addEventListener("toggle", onToggle);
    return () => {
      sheet.removeEventListener("beforetoggle", onBeforeToggle);
      sheet.removeEventListener("toggle", onToggle);
      release();
    };
  }, [targetId]);
  return null;
}
