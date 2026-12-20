import type { Credit } from "@/components/shell/Footer";

/**
 * Photographs come from open collections (Wikimedia Commons, Openverse) under
 * licences that allow commercial use with attribution, and from Unsplash under
 * the Unsplash License. Each folder's credits.json records them; this turns it
 * into typed image records and the credit lines each page prints in its footer.
 *
 * An Unsplash photo carries a `src` on images.unsplash.com: the Unsplash API
 * terms ask for photos to be loaded from Unsplash, so the file is not copied
 * into /public. next/image still resizes and serves it from this site, and
 * next.config.ts allows exactly these photo paths and no others.
 */

type RawCredit = {
  file: string;
  /** A remote source (Unsplash); without it the photo is the local `file` */
  src?: string;
  title: string;
  creator: string;
  license: string;
  licenseUrl?: string;
  page?: string;
  width: number;
  height: number;
};

export type Photo = {
  src: string;
  width: number;
  height: number;
  credit: Credit;
};

export function photoSet(raw: RawCredit[]) {
  const byName = new Map<string, Photo>();
  for (const r of raw) {
    const name = r.file.split("/").pop()!.replace(/\.[a-z0-9]+$/i, "");
    byName.set(name, {
      src: r.src ?? r.file.replace(/^public/, ""),
      width: r.width,
      height: r.height,
      credit: {
        title: r.title.length > 90 ? `${r.title.slice(0, 87)}…` : r.title,
        creator: r.creator.replace(/<[^>]+>/g, "").trim() || "Unknown",
        license: r.license,
        licenseUrl: r.licenseUrl,
        sourceUrl: r.page,
      },
    });
  }

  const used = new Set<string>();

  return {
    /** Get a photo by file name (without extension). Throws at build time if missing. */
    get(name: string): Photo {
      const p = byName.get(name);
      if (!p) throw new Error(`Photo "${name}" not found. Available: ${[...byName.keys()].join(", ")}`);
      used.add(name);
      return p;
    },
    /** Credits for every photo requested through get() so far. */
    credits(): Credit[] {
      return [...used].map((n) => byName.get(n)!.credit);
    },
  };
}
