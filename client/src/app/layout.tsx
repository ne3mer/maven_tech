import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Providers } from "@/components/Providers";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Maven Tech — Software Development Partner for Agencies & SMEs",
  description:
    "Maven Tech Computers Kft. is a Hungary-based software development partner for digital agencies and growing businesses.",
  icons: {
    icon: [
      { url: "/negative-space-arrow/favicon.ico" },
      {
        url: "/negative-space-arrow/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/negative-space-arrow/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
    ],
    apple: "/negative-space-arrow/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="font-sans bg-white text-deep-navy min-h-full flex flex-col">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
