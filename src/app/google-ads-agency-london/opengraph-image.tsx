import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { DIVISIONS } from "@/lib/site";

export const alt = "Larkhaven Digital, a Google Ads agency in London";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    bg: DIVISIONS.digital.swatch.bg, ink: DIVISIONS.digital.swatch.ink,
    tab: "Larkhaven Digital",
    lines: ["Google Ads", "agency, London"],
    line: "A free account audit, then campaigns run by a named specialist. From £450 a month, 30 days' notice.",
  });
}
