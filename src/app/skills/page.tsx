import type { Metadata } from "next";
import { PageTransition } from "@/components/animations/PageTransition";
import { SkillsShowcaseSection } from "@/components/sections/skills/SkillsShowcaseSection";
import { profileConfig } from "@/data/profile";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Technical & Communication Skills",
  description: `Skills of ${profileConfig.name} grounded in real projects and coursework: Python, TypeScript, React, Next.js, Flask, MySQL, Electron, AI & Data Science.`,
  path: "/skills",
});

export default function SkillsPage() {
  return (
    <PageTransition>
      <SkillsShowcaseSection />
    </PageTransition>
  );
}
