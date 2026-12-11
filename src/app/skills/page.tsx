import type { Metadata } from "next";
import { PageTransition } from "@/components/animations/PageTransition";
import { SkillsShowcaseSection } from "@/components/sections/skills/SkillsShowcaseSection";
import { profileConfig } from "@/data/profile";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Skills",
  description: `Evidence-backed technical and communication skills of ${profileConfig.name} across programming languages, full-stack web, desktop engineering, AI & Data Science, and leadership.`,
  path: "/skills",
});

export default function SkillsPage() {
  return (
    <PageTransition>
      <SkillsShowcaseSection />
    </PageTransition>
  );
}
