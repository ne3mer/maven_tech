import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Maven Tech — Design System Foundation",
  description:
    "Maven Tech Computers Kft — Hungary-based software development partner for digital agencies and SMEs.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="font-sans bg-white text-deep-navy min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
