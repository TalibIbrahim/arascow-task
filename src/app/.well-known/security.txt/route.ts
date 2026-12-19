import { absoluteUrl } from "@/lib/site";

/** RFC 9116: where to report a vulnerability. Built from the deployed URL. */
export function GET() {
  const body = [
    "Contact: mailto:security@larkhaven.example",
    "Expires: 2027-12-19T00:00:00.000Z",
    "Preferred-Languages: en",
    `Canonical: ${absoluteUrl("/.well-known/security.txt")}`,
    `Policy: ${absoluteUrl("/privacy-policy")}`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=86400" } });
}
