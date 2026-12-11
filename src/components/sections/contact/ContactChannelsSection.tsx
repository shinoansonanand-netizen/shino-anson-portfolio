"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail, Phone } from "lucide-react";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Eyebrow, Heading, Text } from "@/components/ui/Typography";
import { profileConfig } from "@/data/profile";

const EASE_CINEMATIC = [0.22, 1, 0.36, 1] as const;

function LinkedInIcon({ className }: { readonly className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function ContactChannelsSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const { contact, socials } = profileConfig;
  const linkedin = socials.find(
    (item) => item.platform.toLowerCase() === "linkedin",
  );

  const handleCopy = async (id: string, value: string) => {
    if (typeof navigator === "undefined" || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2200);
    } catch {
      // Clipboard write unavailable in restricted contexts
    }
  };

  return (
    <section
      id="contact-channels"
      tabIndex={-1}
      className="scroll-mt-[var(--section-nav-offset,11.5rem)] border-t border-border-subtle/70 py-[var(--section-space)] focus:outline-none"
    >
      <Container>
        <div className="max-w-2xl space-y-3">
          <Eyebrow>Direct Channels</Eyebrow>
          <Heading as="h2" size="h1">
            REACH OUT DIRECTLY.
          </Heading>
          <Text variant="secondary">
            Choose whichever direct channel works best for you—email, phone, or
            LinkedIn.
          </Text>
        </div>

        <ul
          aria-label="Verified contact channels"
          className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3"
        >
          {/* Email Card */}
          {contact.email && (
            <motion.li
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.48, ease: EASE_CINEMATIC }}
              whileHover={{ y: -4 }}
              className="h-full"
            >
              <article className="group flex h-full flex-col justify-between gap-6 rounded-2xl border border-border-subtle bg-surface p-6 shadow-[var(--shadow-surface)] transition-[border-color,background-color,box-shadow] duration-300 hover:border-[var(--border-accent)] hover:bg-surface-elevated hover:shadow-[var(--glow-violet)]">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      aria-hidden="true"
                      className="flex size-11 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] text-accent-primary-hover"
                    >
                      <Mail className="size-5" />
                    </span>
                    <span className="font-mono text-[0.6875rem] tracking-[0.1em] uppercase text-foreground-muted">
                      Email
                    </span>
                  </div>

                  <div className="space-y-1">
                    <Heading as="h3" size="h3" className="text-lg font-semibold">
                      Send an Email
                    </Heading>
                    <p className="break-all font-mono text-xs text-foreground-secondary sm:text-sm">
                      {contact.email}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-accent-primary-hover transition-colors hover:text-foreground"
                  >
                    <span>Compose Email</span>
                    <ArrowUpRight
                      className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy("email", contact.email!)}
                    aria-label="Copy email address"
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-border-subtle bg-background-secondary px-3 py-1.5 text-xs font-medium text-foreground-secondary transition-colors hover:border-[var(--border-accent)] hover:text-foreground cursor-pointer"
                  >
                    {copiedId === "email" ? (
                      <>
                        <Check
                          className="size-3.5 text-accent-secondary"
                          aria-hidden="true"
                        />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="size-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            </motion.li>
          )}

          {/* Phone Card (verified number — intentionally not labeled as WhatsApp) */}
          {contact.phone && (
            <motion.li
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.48, delay: 0.08, ease: EASE_CINEMATIC }}
              whileHover={{ y: -4 }}
              className="h-full"
            >
              <article className="group flex h-full flex-col justify-between gap-6 rounded-2xl border border-border-subtle bg-surface p-6 shadow-[var(--shadow-surface)] transition-[border-color,background-color,box-shadow] duration-300 hover:border-[var(--border-accent-cyan)] hover:bg-surface-elevated hover:shadow-[var(--glow-cyan)]">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      aria-hidden="true"
                      className="flex size-11 items-center justify-center rounded-xl border border-[var(--border-accent-cyan)] bg-[var(--accent-secondary-soft)] text-accent-secondary"
                    >
                      <Phone className="size-5" />
                    </span>
                    <span className="font-mono text-[0.6875rem] tracking-[0.1em] uppercase text-foreground-muted">
                      Phone
                    </span>
                  </div>

                  <div className="space-y-1">
                    <Heading as="h3" size="h3" className="text-lg font-semibold">
                      Call Directly
                    </Heading>
                    <p className="font-mono text-sm font-medium tracking-wide tabular-nums text-foreground sm:text-base">
                      {contact.phone.display}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
                  <a
                    href={contact.phone.href}
                    className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-accent-secondary transition-colors hover:text-foreground"
                  >
                    <span>Call {contact.phone.display}</span>
                    <ArrowUpRight
                      className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy("phone", contact.phone!.display)}
                    aria-label="Copy phone number"
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-border-subtle bg-background-secondary px-3 py-1.5 text-xs font-medium text-foreground-secondary transition-colors hover:border-[var(--border-accent-cyan)] hover:text-foreground cursor-pointer"
                  >
                    {copiedId === "phone" ? (
                      <>
                        <Check
                          className="size-3.5 text-accent-secondary"
                          aria-hidden="true"
                        />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="size-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            </motion.li>
          )}

          {/* LinkedIn Card */}
          {linkedin && (
            <motion.li
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.48, delay: 0.16, ease: EASE_CINEMATIC }}
              whileHover={{ y: -4 }}
              className="h-full"
            >
              <article className="group flex h-full flex-col justify-between gap-6 rounded-2xl border border-border-subtle bg-surface p-6 shadow-[var(--shadow-surface)] transition-[border-color,background-color,box-shadow] duration-300 hover:border-[var(--border-accent)] hover:bg-surface-elevated hover:shadow-[var(--glow-violet)]">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      aria-hidden="true"
                      className="flex size-11 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] text-accent-primary-hover"
                    >
                      <LinkedInIcon className="size-5" />
                    </span>
                    <span className="font-mono text-[0.6875rem] tracking-[0.1em] uppercase text-foreground-muted">
                      LinkedIn
                    </span>
                  </div>

                  <div className="space-y-1">
                    <Heading as="h3" size="h3" className="text-lg font-semibold">
                      Connect on LinkedIn
                    </Heading>
                    <p className="break-all font-mono text-xs text-foreground-secondary sm:text-sm">
                      {linkedin.label}
                    </p>
                  </div>
                </div>

                <div className="border-t border-border-subtle pt-4">
                  <a
                    href={linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer me"
                    className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-accent-primary-hover transition-colors hover:text-foreground"
                  >
                    <span>Visit LinkedIn Profile</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                    <ArrowUpRight
                      className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>
            </motion.li>
          )}
        </ul>

        {/* Screen-reader live region announcing clipboard copy confirmation */}
        <p role="status" aria-live="polite" className="sr-only">
          {copiedId === "email"
            ? "Email address copied to clipboard."
            : copiedId === "phone"
              ? "Phone number copied to clipboard."
              : ""}
        </p>
      </Container>
    </section>
  );
}
