import type { Metadata, Viewport } from "next";
import { ConsentManager } from "@/components/consent/ConsentManager";
import { sourceSerif, youngSerif } from "@/lib/fonts";
import { BRAND, SITE_URL } from "@/lib/site";
import "./globals.css";

const verification: Metadata["verification"] = {
  google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || undefined,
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
    <html lang="en-US" data-scroll-behavior="smooth" className={`${youngSerif.variable} ${sourceSerif.variable}`}>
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
