"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Building2,
  CalendarClock,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { MiniShinoCompanion } from "@/components/navigation/MiniShinoCompanion";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow, Heading, Text } from "@/components/ui/Typography";
import { profileConfig } from "@/data/profile";

const EASE_CINEMATIC = [0.22, 1, 0.36, 1] as const;

export function EducationSection() {
  const { education } = profileConfig;

  return (
    <section
      id="education"
      tabIndex={-1}
      className="scroll-mt-[var(--section-nav-offset,11.5rem)] border-t border-border-subtle/70 py-[var(--section-space)] pb-24 focus:outline-none sm:pb-28"
    >
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-3">
            <Eyebrow accent="cyan">Education</Eyebrow>
            <Heading as="h2" size="h1">
              ACADEMIC FOUNDATION.
            </Heading>
          </div>

          <MiniShinoCompanion
            accent="cyan"
            message="Here's where my journey continues."
          />
        </div>

        {/* Dedicated Modern Education Card */}
        <motion.article
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.56, ease: EASE_CINEMATIC }}
          className="relative mt-10 overflow-hidden rounded-3xl border border-[var(--border-accent)] bg-gradient-to-br from-surface via-background-secondary to-background p-6 shadow-[0_24px_70px_-28px_rgba(135,87,255,0.32)] sm:p-10"
        >
          {/* Top hairline highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-accent-primary to-transparent"
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Institution & Course Header */}
            <div className="space-y-5 lg:col-span-7">
              <div className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] text-accent-primary-hover"
                >
                  <GraduationCap className="size-6" />
                </span>
                <div className="space-y-1.5">
                  <p className="font-mono text-xs tracking-[0.1em] uppercase text-accent-secondary">
                    Higher Education
                  </p>
                  <Heading as="h3" size="h2">
                    {education.institution}
                  </Heading>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-foreground-secondary">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin
                        className="size-3.5 text-accent-secondary"
                        aria-hidden="true"
                      />
                      <span>{education.location}</span>
                    </span>
                    {education.period && (
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-accent-primary-hover">
                        <CalendarClock
                          className="size-3.5"
                          aria-hidden="true"
                        />
                        <span>{education.period}</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <dl className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                <div className="rounded-2xl border border-border-subtle bg-surface/85 p-4">
                  <dt className="flex items-center gap-2 font-mono text-[0.6875rem] tracking-[0.1em] uppercase text-foreground-muted">
                    <BookOpen
                      className="size-3.5 text-accent-secondary"
                      aria-hidden="true"
                    />
                    <span>Degree &amp; Course</span>
                  </dt>
                  <dd className="mt-2 text-sm font-medium text-foreground">
                    {education.degree ?? education.course}
                  </dd>
                </div>

                <div className="rounded-2xl border border-border-subtle bg-surface/85 p-4">
                  <dt className="flex items-center gap-2 font-mono text-[0.6875rem] tracking-[0.1em] uppercase text-foreground-muted">
                    <Building2
                      className="size-3.5 text-accent-primary-hover"
                      aria-hidden="true"
                    />
                    <span>Department</span>
                  </dt>
                  <dd className="mt-2 text-sm font-medium text-foreground">
                    {education.department}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Relevant Academic & Engineering Interests */}
            <div className="space-y-5 rounded-2xl border border-border-subtle bg-background-secondary/80 p-6 lg:col-span-5">
              <div className="space-y-1.5">
                <p className="font-mono text-xs tracking-[0.1em] uppercase text-accent-primary-hover">
                  Relevant Interests
                </p>
                <Text variant="secondary" className="text-sm">
                  Applying classroom foundations in Artificial Intelligence and
                  Data Science alongside hands-on software engineering.
                </Text>
              </div>

              <ul
                aria-label="Relevant academic and technical interests"
                className="flex flex-wrap gap-2"
              >
                {profileConfig.interests.map((interest, index) => (
                  <li key={interest}>
                    <Badge variant={index % 2 === 0 ? "violet" : "cyan"}>
                      {interest}
                    </Badge>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.article>

        {/* Cross-page Narrative Continuation */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border-subtle bg-surface/60 px-6 py-5">
          <div>
            <p className="font-display text-base font-semibold text-foreground">
              Continue exploring my journey
            </p>
            <p className="text-sm text-foreground-secondary">
              See internships, software building, and Toastmasters leadership.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink
              href="/experience"
              variant="primary"
              rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}
            >
              View Experience
            </ButtonLink>
            <ButtonLink href="/projects" variant="secondary">
              Explore Projects
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
