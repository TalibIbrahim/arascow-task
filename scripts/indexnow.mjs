#!/usr/bin/env node
/**
 * Tells Bing, Yandex and other IndexNow engines that the site's pages have
 * changed, so they recrawl in hours rather than weeks.
 *
 *   node scripts/indexnow.mjs https://your-domain.example
 *
 * Reads every <loc> from the live sitemap and submits them in one request.
 * The key is public by design: IndexNow verifies it by fetching
 * https://your-domain/<key>.txt, which is served from public/.
 */
const KEY = "7ae413a915fb4fc0856dd9f652205906";

const base = (process.argv[2] || process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/$/, "");
if (!/^https:\/\//.test(base)) {
  console.error("Usage: node scripts/indexnow.mjs https://your-domain.example");
  process.exit(1);
}

const sitemap = await fetch(`${base}/sitemap.xml`).then((r) => {
  if (!r.ok) throw new Error(`sitemap.xml returned ${r.status}`);
  return r.text();
});
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).filter((u) => !/\.(jpe?g|png|webp|avif)$/i.test(u));

const keyCheck = await fetch(`${base}/${KEY}.txt`);
if (!keyCheck.ok || (await keyCheck.text()).trim() !== KEY) {
  console.error(`The key file ${base}/${KEY}.txt is not being served. Deploy first.`);
  process.exit(1);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(base).host, key: KEY, keyLocation: `${base}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urlList.length} URLs`);
for (const u of urlList) console.log("  " + u);
if (res.status >= 400) process.exit(1);
