import { profileConfig } from "./profile";
import type { SiteConfig } from "./types";

export const siteConfig: SiteConfig = {
  title: `${profileConfig.name} — Portfolio`,
  wordmark: profileConfig.wordmark,
  description: `Personal portfolio of ${profileConfig.name} — ${profileConfig.education.field}, ${profileConfig.education.institution}, ${profileConfig.education.location}.`,
  locale: "en_US",
  themeColor: "#09090D",
};
