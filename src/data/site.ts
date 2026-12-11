import { profileConfig } from "./profile";
import type { SiteConfig } from "./types";

export const siteConfig: SiteConfig = {
  title: `${profileConfig.name} — AI & Data Science Student and Full-Stack Developer`,
  wordmark: profileConfig.wordmark,
  description:
    "Official portfolio of Shino Anson — AI & Data Science student and full-stack developer building Python, React, Next.js, and desktop software projects.",
  locale: "en_US",
  themeColor: "#09090D",
};
