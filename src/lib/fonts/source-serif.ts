import { Source_Serif_4 } from "next/font/google";

// Text face of the group pages (home, about, contact, legal). Not loaded on the service pages.
export const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  variable: "--font-source-serif",
  display: "swap",
  // Not preloaded: next/font would preload it on every route, not only this page's
  preload: false,
});
