import type { MetadataRoute } from "next";
import { profileConfig } from "@/data/profile";
import { siteConfig } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: profileConfig.name,
    short_name: profileConfig.wordmark,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#09090D",
    theme_color: siteConfig.themeColor,
    icons: [
      {
        src: "/icon-48x48.png",
        sizes: "48x48",
        type: "image/png",
      },
      {
        src: "/icon-96x96.png",
        sizes: "96x96",
        type: "image/png",
      },
      {
        src: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/favicon.ico",
        sizes: "48x48 32x32 16x16",
        type: "image/x-icon",
      },
    ],
  };
}
