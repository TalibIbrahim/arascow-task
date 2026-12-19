import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { DIVISIONS } from "@/lib/site";

export const alt = "Larkhaven Air: 50% off every business class ticket";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    bg: DIVISIONS.air.swatch.bg, ink: DIVISIONS.air.swatch.ink,
    tab: "Larkhaven Air",
    lines: ["50% off every", "business class ticket"],
    line: "The same seat, flight and date as the airline's own fare, at half the price. Quotes within two hours.",
  });
}
