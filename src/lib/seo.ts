import type { Metadata } from "next";
import { BRAND, absoluteUrl } from "./site";

type PageMeta = {
  /** Under ~60 characters; the template appends nothing, so write the full title. */
  title: string;
  /** 140–160 characters, written for the searcher, with the location where relevant. */
  description: string;
  path: `/${string}` | "/";
  locale?: "en_US" | "en_GB";
  noindex?: boolean;
  keywords?: string[];
};

/**
 * One place that builds every page's metadata: unique title and description,
 * a self-referencing canonical (indexable pages only), Open Graph and Twitter cards. The Open Graph
 * image comes from each route's opengraph-image file automatically.
 */
export function pageMetadata({ title, description, path, locale = "en_US", noindex, keywords }: PageMeta): Metadata {
  const url = absoluteUrl(path);
  return {
    title: { absolute: title },
    description,
    keywords,
    // A noindex page gets no canonical: the two would send mixed signals
    alternates: noindex ? undefined : { canonical: url },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: BRAND.name,
      locale,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: noindex
      ? { index: false, follow: true, googleBot: { index: false, follow: true } }
      : {
          index: true,
          follow: true,
          googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
        },
  };
}
