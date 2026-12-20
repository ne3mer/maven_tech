import type { Metadata, Viewport } from "next";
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

export const viewport: Viewport = {
  colorScheme: "only light",
  themeColor: "#ffffff",
};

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
      { url: "/maven-tech-master-pack/favicon.ico" },
      {
        url: "/maven-tech-master-pack/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/maven-tech-master-pack/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
    ],
    apple: "/maven-tech-master-pack/apple-touch-icon.png",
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

const LIGHT_ROOT_STYLE = {
  backgroundColor: "#ffffff",
  color: "#0B1F33",
  colorScheme: "light only",
} as const;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} light h-full bg-white`}
      style={LIGHT_ROOT_STYLE}
    >
      <head>
        <meta name="color-scheme" content="light only" />
      </head>
      <body
        className="font-sans bg-white text-[#0B1F33] min-h-full flex flex-col"
        style={LIGHT_ROOT_STYLE}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(ORGANIZATION_JSON_LD),
          }}
        />
        <Providers>
          <Navbar />
          <main className="flex-1 bg-white">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
