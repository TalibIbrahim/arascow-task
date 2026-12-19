import { Work_Sans } from "next/font/google";

/*
 * Fonts are self-hosted by next/font (no font CDN at runtime, font-display
 * swap, size-adjusted fallbacks). Each family lives in its own module and
 * is not preloaded, so a page downloads only the type its CSS uses.
 */

// Water damage and accounting text face
export const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-work-sans",
  display: "swap",
  // Not preloaded: next/font would preload it on every route, not only this page's
  preload: false,
});
