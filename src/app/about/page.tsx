import type { Metadata } from "next";
import { PageTransition } from "@/components/animations/PageTransition";
import {
  SectionNav,
  type SectionNavItem,
} from "@/components/navigation/SectionNav";
import { AboutHeroSection } from "@/components/sections/about/AboutHeroSection";
import { EducationSection } from "@/components/sections/about/EducationSection";
import { PersonalJourneySection } from "@/components/sections/about/PersonalJourneySection";
import { PhilosophySection } from "@/components/sections/about/PhilosophySection";
import { profileConfig } from "@/data/profile";
import { createPageMetadata } from "@/lib/metadata";
import {
  buildAboutProfilePageJsonLd,
  serializeJsonLd,
} from "@/lib/structuredData";

const ABOUT_DESCRIPTION = `Learn about ${profileConfig.name} — from Kuwait and Nagercoil to studying B.Tech AI & Data Science at ${profileConfig.education.institution}, ${profileConfig.education.location}.`;

export const metadata: Metadata = createPageMetadata({
  title: "About — AI & Data Science Student",
  description: ABOUT_DESCRIPTION,
  path: "/about",
});

const ABOUT_SECTIONS: readonly SectionNavItem[] = [
  { id: "about-overview", label: "Overview" },
  { id: "personal-journey", label: "Personal Journey" },
  { id: "philosophy", label: "Philosophy" },
  { id: "education", label: "Education" },
];

export default function AboutPage() {
  const jsonLd = buildAboutProfilePageJsonLd(ABOUT_DESCRIPTION);

  return (
    <PageTransition>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <SectionNav items={ABOUT_SECTIONS} label="About page sections" />
      <AboutHeroSection />
      <PersonalJourneySection />
      <PhilosophySection />
      <EducationSection />
    </PageTransition>
  );
}
