import localFont from "next/font/local";

/*
 * Fonts are self-hosted by next/font (no font CDN at runtime, font-display
 * swap, size-adjusted fallbacks). Each family lives in its own module and
 * is not preloaded, so a page downloads only the type its CSS uses.
 */

// Google Ads
export const generalSans = localFont({
  src: [
    { path: "../../fonts/general-sans-400.woff2", weight: "400", style: "normal" },
    { path: "../../fonts/general-sans-500.woff2", weight: "500", style: "normal" },
    { path: "../../fonts/general-sans-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-general-sans",
  display: "swap",
  // Not preloaded: next/font would preload it on every route, not only this page's
  preload: false,
  fallback: ["system-ui", "Segoe UI", "sans-serif"],
});
