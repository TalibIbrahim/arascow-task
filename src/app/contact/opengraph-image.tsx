import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Contact Larkhaven Group";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    bg: "#dfdedb", ink: "#26251e",
    tab: "Contact",
    lines: ["Contact", "Larkhaven"],
    line: "Call the team you need directly, or send one message and we'll reply within one business day.",
  });
}
