"use client";

import { useEffect, useState } from "react";

/** The year is read in the browser so the page can stay fully prerendered. */
export function FooterYear() {
  const [year, setYear] = useState("2026");
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading the clock only in the browser keeps the page prerenderable
    setYear(String(new Date().getFullYear()));
  }, []);
  return <span className="tabular">{year}</span>;
}
