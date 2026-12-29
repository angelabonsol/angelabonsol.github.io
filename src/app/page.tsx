import type { Metadata } from "next";
import { StructuredData } from "@/components/layout/StructuredData";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Hero } from "@/components/sections/Hero";
import { Journey } from "@/components/sections/Journey/Journey";
import { Music } from "@/components/sections/Music";
import { OffTheClock } from "@/components/sections/OffTheClock";
import { portfolio } from "@/content/portfolio";
import { socialImage } from "@/content/seo";

const title = `${portfolio.name} | ${portfolio.role}`;

/** Set here and not in the layout, so the 404 page does not claim to be the homepage. */
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: portfolio.name,
    title,
    description: portfolio.description,
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: portfolio.description,
    images: [socialImage],
  },
};

export default function HomePage() {
  return (
    <main id="main" tabIndex={-1}>
      <StructuredData />
      <Hero />
      <Music />
      <Journey />
      <About />
      <Education />
      <OffTheClock />
      <Contact />
    </main>
  );
}
