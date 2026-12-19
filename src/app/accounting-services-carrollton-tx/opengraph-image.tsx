import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { DIVISIONS } from "@/lib/site";

export const alt = "Larkhaven Tax & Accounting in Carrollton, Texas";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    bg: DIVISIONS.tax.swatch.bg, ink: DIVISIONS.tax.swatch.ink,
    tab: "Larkhaven Tax & Accounting",
    lines: ["Accounting and tax,", "Carrollton, Texas"],
    line: "Tax returns, bookkeeping and payroll for families and small businesses, at a fixed fee agreed before we start.",
  });
}
