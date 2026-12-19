import { Young_Serif } from "next/font/google";

/*
 * Fonts are self-hosted by next/font (no font CDN at runtime, font-display
 * swap, size-adjusted fallbacks). Only the wordmark face, used on every page,
 * is preloaded: this Next.js build sends a preload header for every preloaded
 * family on every route, so the per-page families set preload: false and are
 * fetched only by the page whose CSS uses them.
 */

// The wordmark, on every page
export const youngSerif = Young_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-young-serif",
  display: "swap",
});

