import type { Metadata, Viewport } from "next";
import { DM_Sans, Mrs_Saint_Delafield, Playfair_Display } from "next/font/google";
import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { portfolio } from "@/content/portfolio";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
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
  alternates: { canonical: "/" },
  icons: {
    icon: "/images/AngelaLogo.png",
    apple: "/images/AngelaLogo.png",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: portfolio.name,
    title,
    description: portfolio.description,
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
      className={`${playfair.variable} ${dmSans.variable} ${signature.variable}`}
    >
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
