import type { Metadata, Viewport } from "next";
import { DM_Sans, Mrs_Saint_Delafield, Playfair_Display } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { portfolio } from "@/content/portfolio";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

// The first screen has no italics, so this font waits instead of delaying the hero photo.
const playfairItalic = Playfair_Display({
  subsets: ["latin"],
  style: "italic",
  variable: "--font-playfair-italic",
  preload: false,
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

const signature = Mrs_Saint_Delafield({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-signature",
  // Used once, far down the page, so it should not compete with the hero.
  preload: false,
});

const title = `${portfolio.name} | ${portfolio.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(portfolio.siteUrl),
  title: { default: title, template: `%s | ${portfolio.name}` },
  description: portfolio.description,
  authors: [{ name: portfolio.name, url: portfolio.siteUrl }],
  icons: {
    icon: [
      { url: "/icons/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/favicon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: { url: "/icons/apple-touch-icon.png", sizes: "180x180" },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(max-width: 767.98px)", color: "#fce0e6" },
    { media: "(min-width: 768px)", color: "#ffffff" },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={[playfair, playfairItalic, dmSans, signature].map((font) => font.variable).join(" ")}
    >
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
