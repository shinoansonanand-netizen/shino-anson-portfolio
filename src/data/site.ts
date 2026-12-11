import { profileConfig } from "./profile";
import type { SiteConfig } from "./types";

export const siteConfig: SiteConfig = {
  title: `${profileConfig.name} | AI & Full-Stack Developer`,
  wordmark: profileConfig.wordmark,
  description:
    "Official portfolio of Shino Anson, an AI & Data Science student and full-stack developer building software with Python, React and Next.js.",
  socialDescription:
    "Explore Shino Anson's portfolio featuring AI, data science and full-stack projects built with Python, React and Next.js.",
  locale: "en_US",
  themeColor: "#09090D",
};
