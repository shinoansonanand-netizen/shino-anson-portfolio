"use client";

import { motion } from "framer-motion";
import { ArrowRight, Compass, Cpu, Layers3 } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow, Heading, Text } from "@/components/ui/Typography";
import { profileConfig } from "@/data/profile";

const EASE_CINEMATIC = [0.22, 1, 0.36, 1] as const;

const EXPERIENCE_PILLARS = [
  {
    icon: Cpu,
    label: "Academic Foundation",
    title: profileConfig.education.field,
    detail: `${profileConfig.education.institution}, ${profileConfig.education.location}.`,
  },
  {
    icon: Layers3,
    label: "Systems & Product Craft",
    title: "Full-Stack & Desktop Engineering",
    detail:
      "Designing and building complete applications from clean UI systems to backend logic and databases.",
  },
  {
    icon: Compass,
    label: "Creative Direction",
    title: "Interactive Digital Experiences",
    detail:
      "Exploring motion, visual polish, and practical AI integrations that feel purposeful and fast.",
  },
] as const;

export function ExperiencePreview() {
  return (
    <section className="border-t border-border-subtle/70 py-[var(--section-space)]">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.58, ease: EASE_CINEMATIC }}
          className="relative overflow-hidden rounded-3xl border border-border-default bg-background-secondary/85 p-6 shadow-[var(--shadow-surface)] sm:p-10"
        >
          {/* Subtle atmospheric highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 h-64 w-64 rounded-full opacity-35 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(135, 87, 255, 0.38), transparent 70%)",
            }}
          />

          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-5 lg:col-span-5">
              <Eyebrow accent="cyan">Journey &amp; Focus</Eyebrow>
              <Heading as="h2" size="h1">
                EXPERIENCE IN MOTION.
              </Heading>
              <Text variant="secondary">
                From university coursework in AI &amp; Data Science to shipping
                original software systems, each build deepens how I think about
                architecture, usability, and craft.
              </Text>
              <div className="pt-1">
                <ButtonLink
                  href="/experience"
                  variant="secondary"
                  rightIcon={
                    <ArrowRight className="size-4" aria-hidden="true" />
                  }
                >
                  View Experience
                </ButtonLink>
              </div>
            </div>

            <ul className="space-y-4 lg:col-span-7">
              {EXPERIENCE_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <li
                    key={pillar.title}
                    className="flex items-start gap-4 rounded-2xl border border-border-subtle bg-surface/85 p-5 transition-[border-color] duration-200 hover:border-[var(--border-accent)]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] text-accent-primary-hover"
                    >
                      <Icon className="size-4" />
                    </span>
                    <div className="space-y-1">
                      <p className="font-mono text-[0.6875rem] tracking-[0.1em] uppercase text-accent-secondary">
                        {pillar.label}
                      </p>
                      <Heading as="h3" size="h3" className="text-base sm:text-lg">
                        {pillar.title}
                      </Heading>
                      <Text variant="secondary" className="text-sm">
                        {pillar.detail}
                      </Text>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
