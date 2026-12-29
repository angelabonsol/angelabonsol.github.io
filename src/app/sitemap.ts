import type { MetadataRoute } from "next";
import { portfolio } from "@/content/portfolio";

export const dynamic = "force-static";

/** One page, so one address. Sections of a page do not belong in a sitemap. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${portfolio.siteUrl}/` }];
}
