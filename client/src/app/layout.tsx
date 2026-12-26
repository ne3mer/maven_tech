import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Providers } from "@/components/Providers";
import { OrganizationJsonLd } from "@/components/seo/JsonLd";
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
  title: {
    default: SITE_CONFIG.defaultTitle,
    template: SITE_CONFIG.titleTemplate,
  },
  description: SITE_CONFIG.defaultDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SITE_CONFIG.defaultTitle,
    description: SITE_CONFIG.defaultDescription,
    type: "website",
    locale: "en_US",
    siteName: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.defaultTitle,
    description: SITE_CONFIG.defaultDescription,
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
        <OrganizationJsonLd />
        <Providers>
          <Navbar />
          <main className="flex-1 bg-white">{children}</main>
          <Footer />
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}
