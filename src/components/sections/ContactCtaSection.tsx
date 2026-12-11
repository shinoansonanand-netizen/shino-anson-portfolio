"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, MessageSquare } from "lucide-react";
import { useEffect, useRef } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow, Heading, Text } from "@/components/ui/Typography";

gsap.registerPlugin(ScrollTrigger);

export function ContactCtaSection() {
  const cardRef = useRef<HTMLDivElement | null>(null);

  // Subtle GSAP scroll storytelling reveal (gated strictly on reduced motion)
  useEffect(() => {
    const element = cardRef.current;
    if (!element) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        element,
        { y: 28, scale: 0.985 },
        {
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 88%",
            once: true,
          },
        },
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section className="py-[var(--section-space)] pb-24 sm:pb-28">
      <Container>
        <div
          ref={cardRef}
          className="relative overflow-hidden rounded-3xl border border-[var(--border-accent)] bg-gradient-to-b from-surface via-background-secondary to-background p-8 text-center shadow-[0_28px_80px_-32px_rgba(135,87,255,0.4)] sm:p-14 lg:p-16"
        >
          {/* Top luminous hairline accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-accent-primary to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 left-1/2 h-64 w-[32rem] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(135, 87, 255, 0.42) 0%, rgba(56, 189, 248, 0.16) 52%, transparent 74%)",
            }}
          />

          <div className="relative mx-auto flex max-w-2xl flex-col items-center space-y-6">
            <Eyebrow>Let&apos;s Collaborate</Eyebrow>

            <Heading
              as="h2"
              size="display"
              className="tracking-[-0.03em]"
            >
              HAVE AN IDEA?{" "}
              <span className="text-gradient-violet">LET&apos;S BUILD IT.</span>
            </Heading>

            <Text variant="lead" className="mx-auto text-center">
              Whether it&apos;s a web application, an AI-driven concept, or a
              creative software experiment, I&apos;d love to hear what
              you&apos;re working on.
            </Text>

            <div className="pt-2">
              <ButtonLink
                href="/contact"
                variant="primary"
                size="lg"
                leftIcon={
                  <MessageSquare className="size-4" aria-hidden="true" />
                }
                rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}
              >
                Start a Conversation
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
