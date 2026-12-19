import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { DIVISIONS } from "@/lib/site";

export const alt = "Larkhaven Dental, a dentist in Carrollton, Texas";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    bg: DIVISIONS.dental.swatch.bg, ink: DIVISIONS.dental.swatch.ink,
    tab: "Larkhaven Dental",
    lines: ["Dentist in", "Carrollton, TX"],
    line: "Family, cosmetic and same-day emergency dentistry. Saturday hours and prices shown before treatment.",
  });
}
