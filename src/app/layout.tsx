import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Heebo, Open_Sans, Oswald } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE } from "@/lib/site";

// Heebo for headings and Open Sans for body text, as on the design reference the client chose.
const heading = Heebo({ subsets: ["latin"], variable: "--font-heading", display: "swap" });
const body = Open_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const condensed = Oswald({ subsets: ["latin"], weight: ["700"], variable: "--font-condensed", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name}`, template: `%s | ${SITE.name}` },
  description: "Evin School of Management develops managers and leaders with integrity of heart and skillfulness of hands, through research, executive programmes and work-based learning in Tanzania and across Africa.",
  openGraph: { type: "website", siteName: SITE.name, locale: "en_TZ" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable} ${condensed.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-evin-blue">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
