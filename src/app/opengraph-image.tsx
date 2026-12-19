import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Larkhaven Group: five specialist businesses";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    bg: "#2456d6", ink: "#ffffff",
    tab: "Larkhaven Group",
    lines: ["Five specialist", "businesses"],
    line: "Dentist, water damage and accounting in Carrollton, TX. Business class travel and Google Ads in London.",
  });
}
