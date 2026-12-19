import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

/**
 * Open to every crawler, search and AI alike: the site wants to be found and
 * cited. Only the private lead admin and its API are closed. /thank-you stays
 * crawlable so Google can read its noindex tag (a Disallow would hide it).
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api/"] }],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
