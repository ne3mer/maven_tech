import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Providers } from "@/components/Providers";
import { SITE_CONFIG } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: SITE_CONFIG.defaultTitle,
  description: SITE_CONFIG.defaultDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SITE_CONFIG.defaultTitle,
    description: SITE_CONFIG.defaultDescription,
    type: "website",
    siteName: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
  },
  icons: {
    icon: [
      { url: "/negative-space-arrow-refined/negative-space-arrow/favicon.ico" },
      {
        url: "/negative-space-arrow-refined/negative-space-arrow/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/negative-space-arrow-refined/negative-space-arrow/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
    ],
    apple:
      "/negative-space-arrow-refined/negative-space-arrow/apple-touch-icon.png",
  },
};

const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_CONFIG.legalName,
  url: SITE_CONFIG.url,
  areaServed: SITE_CONFIG.areaServed,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Budapest",
    addressCountry: SITE_CONFIG.countryCode,
  },
} as const;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="font-sans bg-white text-deep-navy min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(ORGANIZATION_JSON_LD),
          }}
        />
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
