import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { DIVISIONS } from "@/lib/site";

export const alt = "Larkhaven Restoration, 24/7 water damage restoration in Carrollton, Texas";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    bg: DIVISIONS.restoration.swatch.bg, ink: DIVISIONS.restoration.swatch.ink,
    tab: "Larkhaven Restoration",
    lines: ["Water damage", "Carrollton, TX"],
    line: "24/7 emergency water extraction and structural drying. A crew at most homes within 60 minutes.",
  });
}
