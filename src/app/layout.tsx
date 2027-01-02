import type { Metadata } from "next";
import "./globals.css";
import "./ast-brand.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HideOnAdPages from "@/components/HideOnAdPages";
import HelpLineWidget from "@/components/HelpLineWidget";
import PopupManager from "@/components/PopupManager";
import AnnouncementBanner from "@/components/AnnouncementBanner";
import MetaPixel from "@/components/MetaPixel";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import { ogCardUrl } from "@/lib/ogCard";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.anytime-soccer.com"),
  // Self-referencing canonical: Next resolves './' against each page's own
  // pathname, so every route gets its own URL. Pages that set their own
  // `alternates` (e.g. blog posts) override this.
  alternates: { canonical: "./" },
  title: {
    default: "Anytime Soccer Training | Follow-Along Soccer Training for Kids",
    template: "%s | Anytime Soccer Training",
  },
  description: "Follow-along soccer training for players ages 6 to 17. Press play and train at home with one ball. Coaches can assign homework.",
  // Fallback preview for pages that set none of their own: a generated title card, not one shared
  // photo (2026-12-26). Pages pass their own image or title card via socialMeta() in lib/ogCard.
  // No og:url here: a fixed home URL made every inheriting page share as the homepage.
  openGraph: {
    type: "website",
    siteName: "Anytime Soccer Training",
    title: "Anytime Soccer Training | Follow-Along Soccer Training for Kids",
    description: "Follow-along soccer training for players ages 6 to 17. Press play and train at home with one ball. Coaches can assign homework.",
    images: [{ url: ogCardUrl("Soccer training at home for kids"), width: 1200, height: 630, alt: "Anytime Soccer Training" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anytime Soccer Training | Follow-Along Soccer Training for Kids",
    description: "Follow-along soccer training for players ages 6 to 17. Press play and train at home with one ball. Coaches can assign homework.",
    images: [ogCardUrl("Soccer training at home for kids")],
  },
  verification: {
    google: "v_EsnPWgePWCDUXfM-gqwV6SUTDx_hnnh5XIws01rnI",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Bundled site fonts (OFL, see /fonts/*-OFL.txt): Inter for text, Anton for display headlines. */}
        <link rel="preload" href="/fonts/inter-latin-wght-normal.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/anton-latin-400-normal.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body className="antialiased">
        <HideOnAdPages><AnnouncementBanner /></HideOnAdPages>
<HideOnAdPages><Header /></HideOnAdPages>
        <main className="min-h-screen">{children}</main>
        <HideOnAdPages><Footer /></HideOnAdPages>
        {/* Site-wide, so a visitor can ask from whatever page raised the question. */}
        <HideOnAdPages><HelpLineWidget /></HideOnAdPages>
        {/* The one site-wide popup: the free training plan (Neil 2026-12-20). */}
        <HideOnAdPages><PopupManager /></HideOnAdPages>
        <MetaPixel />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
