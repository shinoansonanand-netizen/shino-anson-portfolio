"use client";

import { motion } from "framer-motion";
import { ArrowRight, Code2 } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow, Heading, Text } from "@/components/ui/Typography";
import { profileConfig } from "@/data/profile";
import { cn } from "@/lib/cn";

const EASE_CINEMATIC = [0.22, 1, 0.36, 1] as const;

export function TechStackPreview() {
  return (
    <section className="border-t border-border-subtle/70 py-[var(--section-space)]">
      <Container>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-3">
            <Eyebrow>Technology Stack</Eyebrow>
            <Heading as="h2" size="h1">
              TOOLS &amp; TECHNOLOGIES.
            </Heading>
            <Text variant="secondary" className="max-w-[54ch]">
              The core languages, frameworks, and tools I rely on to architect
              responsive web interfaces, APIs, and data-backed applications.
            </Text>
          </div>

          <ButtonLink
            href="/skills"
            variant="outline"
            rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}
          >
            Explore Skills
          </ButtonLink>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-4 sm:gap-4">
          {profileConfig.technologies.map((tech, index) => (
            <motion.li
              key={tech.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.45,
                delay: index * 0.045,
                ease: EASE_CINEMATIC,
              }}
              whileHover={{ y: -4 }}
            >
              <div
                className={cn(
                  "group relative flex h-full flex-col justify-between gap-4 rounded-2xl border border-border-subtle bg-surface p-5 transition-[border-color,background-color,box-shadow] duration-300 hover:bg-surface-elevated",
                  tech.accent === "cyan"
                    ? "hover:border-[var(--border-accent-cyan)] hover:shadow-[var(--glow-cyan)]"
                    : "hover:border-[var(--border-accent)] hover:shadow-[var(--glow-violet)]",
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex size-9 items-center justify-center rounded-xl border",
                      tech.accent === "cyan"
                        ? "border-[var(--border-accent-cyan)] bg-[var(--accent-secondary-soft)] text-accent-secondary"
                        : "border-[var(--border-accent)] bg-[var(--accent-primary-soft)] text-accent-primary-hover",
                    )}
                  >
                    <Code2 className="size-4" />
                  </span>
                  <span className="font-mono text-[0.6875rem] tracking-[0.08em] uppercase text-foreground-muted">
                    {tech.category}
                  </span>
                </div>

                <p className="font-display text-lg font-semibold tracking-[-0.02em] text-foreground">
                  {tech.name}
                </p>
              </div>
            </motion.li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
