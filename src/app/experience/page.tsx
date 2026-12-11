import type { Metadata } from "next";
import { PageTransition } from "@/components/animations/PageTransition";
import {
  SectionNav,
  type SectionNavItem,
} from "@/components/navigation/SectionNav";
import { ExperienceHeroSection } from "@/components/sections/experience/ExperienceHeroSection";
import { ExperienceTimelineSection } from "@/components/sections/experience/ExperienceTimelineSection";
import { LeadershipSpeakingSection } from "@/components/sections/experience/LeadershipSpeakingSection";
import { profileConfig } from "@/data/profile";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Experience & Leadership",
  description: `Internships, Data Analyst roles across Kuwait and India, and Toastmasters charter leadership in the professional journey of ${profileConfig.name}.`,
  path: "/experience",
});

const EXPERIENCE_SECTIONS: readonly SectionNavItem[] = [
  { id: "experience-overview", label: "Overview" },
  { id: "professional-timeline", label: "Timeline" },
  { id: "leadership-communication", label: "Leadership & Speaking" },
];

export default function ExperiencePage() {
  return (
    <PageTransition>
      <SectionNav
        items={EXPERIENCE_SECTIONS}
        label="Experience page sections"
      />
      <ExperienceHeroSection />
      <ExperienceTimelineSection />
      <LeadershipSpeakingSection />
    </PageTransition>
  );
}
