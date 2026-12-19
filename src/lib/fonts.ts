import localFont from "next/font/local";
import { Anton, Source_Serif_4, Work_Sans, Young_Serif } from "next/font/google";

/*
 * Every face is self-hosted by next/font: no request to a font CDN at runtime,
 * `font-display: swap`, and size-adjusted fallbacks to avoid layout shift.
 * A font is only preloaded on the routes that actually render its variable class,
 * so each service page downloads only its own type.
 */

// Parent brand (shell, home, about, contact, legal)
export const youngSerif = Young_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-young-serif",
  display: "swap",
});

export const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  variable: "--font-source-serif",
  display: "swap",
});

// Dental
export const chillax = localFont({
  src: [
    { path: "../fonts/chillax-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/chillax-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/chillax-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-chillax",
  display: "swap",
  fallback: ["ui-rounded", "system-ui", "sans-serif"],
});

// Water damage
export const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

// Water damage + accounting text face
export const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-work-sans",
  display: "swap",
});

// Business class
export const boska = localFont({
  src: [
    { path: "../fonts/boska-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/boska-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/boska-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-boska",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

// Google Ads
export const generalSans = localFont({
  src: [
    { path: "../fonts/general-sans-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/general-sans-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/general-sans-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-general-sans",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "sans-serif"],
});
