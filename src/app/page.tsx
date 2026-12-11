import type { Metadata } from "next";
import { AboutSpeakingPreview } from "@/components/sections/AboutSpeakingPreview";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
import { ExperiencePreview } from "@/components/sections/ExperiencePreview";
import { FeaturedProjectsSection } from "@/components/sections/FeaturedProjectsSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { TechStackPreview } from "@/components/sections/TechStackPreview";
import { profileConfig } from "@/data/profile";
import { siteConfig } from "@/data/site";
import { getSiteOrigin } from "@/lib/metadata";
import { buildHomeJsonLd, serializeJsonLd } from "@/lib/structuredData";

const homeCanonicalUrl = getSiteOrigin();

export const metadata: Metadata = {
  title: {
    absolute: siteConfig.title,
  },
  description: siteConfig.description,
  alternates: {
    canonical: homeCanonicalUrl,
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: profileConfig.name,
    title: siteConfig.title,
    description: siteConfig.socialDescription,
    url: homeCanonicalUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.socialDescription,
  },
};

export default function HomePage() {
  const jsonLd = buildHomeJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <HeroSection />
      <FeaturedProjectsSection />
      <AboutSpeakingPreview />
      <TechStackPreview />
      <ExperiencePreview />
      <ContactCtaSection />
    </>
  );
}
