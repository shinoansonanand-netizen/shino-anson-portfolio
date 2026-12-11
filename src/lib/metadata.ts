import type { Metadata } from "next";
import { profileConfig } from "@/data/profile";
import { siteConfig } from "@/data/site";
import type { RoutePath } from "@/data/types";

const LOCAL_FALLBACK_URL = "http://localhost:3000";

export function getMetadataBase(): URL {
  const candidates = [
    process.env.NEXT_PUBLIC_SITE_URL?.trim(),
    process.env.RENDER_EXTERNAL_URL?.trim(),
  ];

  for (const candidate of candidates) {
    if (!candidate) continue;
    try {
      return new URL(candidate);
    } catch {
      // Skip malformed URL env values and check the next candidate
    }
  }

  return new URL(LOCAL_FALLBACK_URL);
}

export function getSiteOrigin(): string {
  return getMetadataBase().origin;
}

export const baseMetadata: Metadata = {
  metadataBase: getMetadataBase(),
  applicationName: `${profileConfig.name} Portfolio`,
  title: {
    default: siteConfig.title,
    template: `%s | ${profileConfig.name}`,
  },
  description: siteConfig.description,
  authors: [{ name: profileConfig.name }],
  creator: profileConfig.name,
  publisher: profileConfig.name,
  keywords: [
    profileConfig.name,
    profileConfig.education.field,
    ...profileConfig.interests,
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: profileConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
};

interface PageMetadataOptions {
  readonly title: string;
  readonly description: string;
  readonly path: RoutePath | `/projects/${string}`;
  readonly robots?: Metadata["robots"];
}

export function createPageMetadata({
  title,
  description,
  path,
  robots,
}: PageMetadataOptions): Metadata {
  const fullTitle = `${title} | ${profileConfig.name}`;

  return {
    title,
    description,
    ...(robots ? { robots } : {}),
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      siteName: profileConfig.name,
      title: fullTitle,
      description,
      url: path,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${fullTitle} — ${profileConfig.name} Portfolio`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/twitter-image"],
    },
  };
}
