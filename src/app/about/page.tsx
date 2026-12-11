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

export const metadata: Metadata = createPageMetadata({
  title: "About",
  description: `Behind the code: Shino Anson's personal journey from Kuwait and Nagercoil to studying ${profileConfig.education.field} at ${profileConfig.education.institution}, ${profileConfig.education.location}.`,
  path: "/about",
});

const ABOUT_SECTIONS: readonly SectionNavItem[] = [
  { id: "about-overview", label: "Overview" },
  { id: "personal-journey", label: "Personal Journey" },
  { id: "philosophy", label: "Philosophy" },
  { id: "education", label: "Education" },
];

export default function AboutPage() {
  return (
    <PageTransition>
      <SectionNav items={ABOUT_SECTIONS} label="About page sections" />
      <AboutHeroSection />
      <PersonalJourneySection />
      <PhilosophySection />
      <EducationSection />
    </PageTransition>
  );
}
