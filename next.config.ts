import { readFileSync, readdirSync } from "node:fs";
import type { NextConfig } from "next";

/*
 * Photos loaded from Unsplash (its API terms ask for that) are allowed by exact
 * path, read from the credit files, so the image optimiser cannot be used to
 * resize any other image on the internet.
 */
const unsplashPhotos = readdirSync("public/images", { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .flatMap((d) => JSON.parse(readFileSync(`public/images/${d.name}/credits.json`, "utf8")) as { src?: string }[])
  .filter((r) => r.src)
  .map((r) => ({ protocol: "https" as const, hostname: "images.unsplash.com", pathname: new URL(r.src!).pathname }));

const isDev = process.env.NODE_ENV === "development";

/*
 * Content Security Policy.
 * Pages are statically prerendered for speed, so a per-request nonce (which forces
 * dynamic rendering) is not used. Scripts are limited to this origin plus Google's
 * tag domain (loaded only after cookie consent); framing, plugins, base-URI tricks
 * and off-site form posts are blocked.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.googletagmanager.com https://*.google-analytics.com",
  "font-src 'self'",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "manifest-src 'self'",
  "worker-src 'self' blob:",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  reactStrictMode: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // Long cache for optimised images; sources in /public change only on deploy
    minimumCacheTTL: 60 * 60 * 24 * 31,
    deviceSizes: [390, 640, 828, 1080, 1280, 1600, 1920, 2400],
    imageSizes: [64, 128, 256, 384],
    qualities: [60, 75],
    remotePatterns: unsplashPhotos,
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        // Photos in /public are not content-hashed: cache for 30 days, revalidate in the background
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
      },
      {
        source: "/admin/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Cache-Control", value: "private, no-store" },
        ],
      },
      {
        source: "/thank-you",
        headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
      },
    ];
  },
};

export default nextConfig;
