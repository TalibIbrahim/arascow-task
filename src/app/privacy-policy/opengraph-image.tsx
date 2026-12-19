import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Larkhaven Group privacy policy";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    bg: "#2456d6", ink: "#ffffff",
    tab: "Larkhaven Group",
    lines: ["Privacy policy"],
    line: "What we collect when you send a form, where it is stored, how long we keep it and how to have it deleted.",
  });
}
