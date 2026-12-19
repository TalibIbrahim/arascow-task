import { Anton } from "next/font/google";

/*
 * Fonts are self-hosted by next/font (no font CDN at runtime, font-display
 * swap, size-adjusted fallbacks). Each family lives in its own module and
 * is not preloaded, so a page downloads only the type its CSS uses.
 */

// Water damage display
export const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
  // Not preloaded: next/font would preload it on every route, not only this page's
  preload: false,
});
