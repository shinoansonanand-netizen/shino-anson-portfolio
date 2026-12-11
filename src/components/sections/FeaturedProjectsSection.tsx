"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow, Heading, Text } from "@/components/ui/Typography";
import { profileConfig } from "@/data/profile";
import { ProjectVisualPreview } from "./ProjectVisualPreview";

const EASE_CINEMATIC = [0.22, 1, 0.36, 1] as const;

export function FeaturedProjectsSection() {
  return (
    <section
      id="featured-projects"
      className="scroll-mt-20 border-t border-border-subtle/70 py-[var(--section-space)]"
    >
      <Container>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-3">
            <Eyebrow>Featured Work</Eyebrow>
            <Heading
              as="h2"
              size="h1"
              id="featured-projects-heading"
              className="tracking-[-0.03em]"
            >
              THINGS I&apos;VE BUILT.
            </Heading>
            <Text variant="secondary" className="max-w-[54ch]">
              A curated look at software platforms, desktop systems, and digital
              products crafted across web and creative technology.
            </Text>
          </div>

          <ButtonLink
            href="/projects"
            variant="outline"
            rightIcon={<ArrowUpRight className="size-4" aria-hidden="true" />}
          >
            All Projects
          </ButtonLink>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {profileConfig.projects.map((project, index) => (
            <motion.li
              key={project.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.52,
                delay: index * 0.08,
                ease: EASE_CINEMATIC,
              }}
              whileHover={{ y: -5 }}
              className="h-full"
            >
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-surface shadow-[var(--shadow-surface)] transition-[border-color,box-shadow,background-color] duration-300 hover:border-[var(--border-accent)] hover:bg-surface-elevated hover:shadow-[var(--glow-violet)]">
                {/* Visual Preview Stage */}
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border-subtle">
                  <ProjectVisualPreview visualKey={project.visualKey} />
                </div>

                {/* Project Content */}
                <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-7">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs tracking-[0.1em] uppercase text-accent-secondary">
                        {project.category}
                      </span>
                      <span className="font-mono text-xs text-foreground-muted">
                        0{index + 1}
                      </span>
                    </div>

                    <Heading as="h3" size="h3" className="font-semibold">
                      {project.name}
                    </Heading>

                    {project.summary && (
                      <Text variant="secondary">{project.summary}</Text>
                    )}

                    <ul
                      aria-label={`${project.name} technologies`}
                      className="flex flex-wrap gap-2 pt-1"
                    >
                      {project.tags.map((tag) => (
                        <li key={tag}>
                          <Badge variant="neutral">{tag}</Badge>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-border-subtle pt-4">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-foreground transition-colors duration-[var(--duration-fast)] hover:text-accent-primary-hover"
                    >
                      <span>View Project</span>
                      <span className="sr-only"> — {project.name}</span>
                      <ArrowUpRight
                        className="size-4 text-accent-primary-hover transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            </motion.li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
