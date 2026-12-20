import type { Metadata, Viewport } from "next";
import { ConsentManager } from "@/components/consent/ConsentManager";
import { youngSerif } from "@/lib/fonts/brand";
import { BRAND, SITE_URL } from "@/lib/site";
import "./globals.css";

/* Search Console ownership token for arascow-task.vercel.app. It is public by
   design (Google reads it from the page); an env var overrides it for a fork. */
const GSC_TOKEN = "zKkvWPcEPn2efvcsfeC_fMqXe77y3A4Oq4RuCAFjkgg";

/** Accepts the bare token or the whole <meta> tag pasted from the console. */
function token(value: string | undefined): string | undefined {
  const v = value?.trim();
  if (!v) return undefined;
  return v.match(/content=["']([^"']+)["']/)?.[1] ?? v;
}

const bing = token(process.env.NEXT_PUBLIC_BING_VERIFICATION);

const verification: Metadata["verification"] = {
  google: token(process.env.NEXT_PUBLIC_GSC_VERIFICATION) ?? GSC_TOKEN,
  other: bing ? { "msvalidate.01": bing } : undefined,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: BRAND.name, template: `%s | ${BRAND.name}` },
  description: BRAND.description,
  applicationName: BRAND.name,
  authors: [{ name: BRAND.name }],
  creator: BRAND.name,
  publisher: BRAND.name,
  formatDetection: { telephone: true, email: false, address: false },
  verification,
  category: "business",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#26251e",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The inline script below adds a "js" class before React hydrates, so the
    // class differs on purpose; suppress only that one-level warning
    <html lang="en" data-scroll-behavior="smooth" className={youngSerif.variable} suppressHydrationWarning>
      <head>
        {/* Marks JS as available before first paint so reveal animations never flash or hide content without JS */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        {children}
        <ConsentManager />
      </body>
    </html>
  );
}
