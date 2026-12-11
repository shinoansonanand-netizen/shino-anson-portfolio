import type { Metadata } from "next";
import { AboutSpeakingPreview } from "@/components/sections/AboutSpeakingPreview";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
import { ExperiencePreview } from "@/components/sections/ExperiencePreview";
import { FeaturedProjectsSection } from "@/components/sections/FeaturedProjectsSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { TechStackPreview } from "@/components/sections/TechStackPreview";
import { profileConfig } from "@/data/profile";
import { siteConfig } from "@/data/site";
import { buildHomeJsonLd, serializeJsonLd } from "@/lib/structuredData";

export const metadata: Metadata = {
  title: {
    absolute: siteConfig.title,
  },
  description: siteConfig.description,
  alternates: {
    canonical: "/",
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
