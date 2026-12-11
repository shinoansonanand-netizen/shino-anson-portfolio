import type { MetadataRoute } from "next";
import { profileConfig } from "@/data/profile";
import { siteConfig } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.title,
    short_name: profileConfig.wordmark,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#09090D",
    theme_color: siteConfig.themeColor,
    icons: [
      {
        src: "/icon",
        sizes: "32x32",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
      {
        src: "/favicon.ico",
        sizes: "32x32",
        type: "image/x-icon",
      },
    ],
  };
}
