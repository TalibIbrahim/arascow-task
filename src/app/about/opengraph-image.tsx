import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "About Larkhaven Group";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    bg: "#2456d6", ink: "#ffffff",
    tab: "About",
    lines: ["One group,", "five businesses"],
    line: "Four rules every Larkhaven business keeps: the price in writing first, a person answers, nothing without your approval, and the paperwork is yours.",
  });
}
