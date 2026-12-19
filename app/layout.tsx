import type { Metadata, Viewport } from "next";
import { Figtree } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";

const figtree = Figtree({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-figtree", display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Corbel & Ash — architects, Lisbon (concept)", template: "%s · Corbel & Ash (concept)" },
  description:
    "Concept project: the website of a fictional architecture studio in Lisbon. Projects, people and photographs are illustrative; all images are AI-generated.",
  openGraph: { type: "website", siteName: "Corbel & Ash (concept project)" },
};

export const viewport: Viewport = { themeColor: "#fafaf7" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={figtree.variable}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-paper focus:px-4 focus:py-3"
        >
          Skip to content
        </a>
        <p className="bg-stone px-5 py-2 text-center text-[0.8125rem] leading-snug">
          Concept project. Corbel &amp; Ash is a fictional studio; projects, people and images are illustrative.
        </p>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <SmoothScroll />
      </body>
    </html>
  );
}
