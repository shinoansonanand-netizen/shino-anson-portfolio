"use client";

import { motion } from "framer-motion";
import { Compass, Layers, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow, Heading, Text } from "@/components/ui/Typography";
import { profileConfig } from "@/data/profile";

const EASE_CINEMATIC = [0.22, 1, 0.36, 1] as const;

const PRINCIPLE_ICONS = [Layers, Sparkles, Compass] as const;

export function PhilosophySection() {
  return (
    <section
      id="philosophy"
      tabIndex={-1}
      className="scroll-mt-[var(--section-nav-offset,11.5rem)] border-t border-border-subtle/70 py-[var(--section-space)] focus:outline-none"
    >
      <Container>
        <div className="max-w-2xl space-y-3">
          <Eyebrow>Development Philosophy</Eyebrow>
          <Heading as="h2" size="h1">
            HOW I APPROACH BUILDING.
          </Heading>
          <Text variant="secondary">
            Guiding principles behind the interfaces, architectures, and
            creative tools I design and ship.
          </Text>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {profileConfig.philosophy.map((item, index) => {
            const Icon = PRINCIPLE_ICONS[index % PRINCIPLE_ICONS.length];
            return (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: EASE_CINEMATIC,
                }}
                whileHover={{ y: -4 }}
                className="h-full"
              >
                <div className="flex h-full flex-col gap-4 rounded-2xl border border-border-subtle bg-surface p-6 shadow-[var(--shadow-surface)] transition-[border-color,background-color,box-shadow] duration-300 hover:border-[var(--border-accent)] hover:bg-surface-elevated hover:shadow-[var(--glow-violet)] sm:p-7">
                  <span
                    aria-hidden="true"
                    className="flex size-11 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] text-accent-primary-hover"
                  >
                    <Icon className="size-5" />
                  </span>
                  <Heading as="h3" size="h3" className="font-semibold">
                    {item.title}
                  </Heading>
                  <Text variant="secondary">{item.description}</Text>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
