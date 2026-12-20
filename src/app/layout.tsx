import type { Metadata, Viewport } from "next";
import { ConsentManager } from "@/components/consent/ConsentManager";
import { youngSerif } from "@/lib/fonts/brand";
import { BRAND, SITE_URL } from "@/lib/site";
import "./globals.css";

/* Search Console ownership token for arascow-task.vercel.app. It is public by
   design (Google reads it from the page); an env var overrides it for a fork. */
const GSC_TOKEN = "zKkvWPcEPn2efvcsfeC_fMqXe77y3A4Oq4RuCAFjkgg";

const verification: Metadata["verification"] = {
  google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || GSC_TOKEN,
  other: process.env.NEXT_PUBLIC_BING_VERIFICATION ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION } : undefined,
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
    <html lang="en" data-scroll-behavior="smooth" className={youngSerif.variable}>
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
