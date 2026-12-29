import type { MetadataRoute } from "next";
import { portfolio } from "@/content/portfolio";

export const dynamic = "force-static";

/** Name and icons for visitors who add the site to their home screen. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: portfolio.name,
    short_name: "Angela",
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#fce0e6",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
