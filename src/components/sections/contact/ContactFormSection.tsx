"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Info,
  Loader2,
  Mail,
  RotateCcw,
  Send,
} from "lucide-react";
import { type FormEvent, useId, useRef, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button, getButtonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow, Heading, Text } from "@/components/ui/Typography";
import { profileConfig } from "@/data/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/cn";
import {
  buildMailtoDraftHref,
  type ContactFormPayload,
  type ContactSubmissionResult,
  submitContactInquiry,
} from "@/lib/contactSubmission";
import {
  CONTACT_LIMITS,
  type ContactFieldErrors,
  type ContactFieldName,
  validateContactField,
  validateContactPayload,
} from "@/lib/contactValidation";

const MAX_MESSAGE_LENGTH = CONTACT_LIMITS.messageMax;
const MIN_MESSAGE_LENGTH = CONTACT_LIMITS.messageMin;

type FieldName = ContactFieldName;
type FieldErrors = ContactFieldErrors;
type TouchedFields = Partial<Record<FieldName, boolean>>;

const INITIAL_VALUES: ContactFormPayload = {
  fullName: "",
  email: "",
  subject: "",
  message: "",
};

const CONVERSATION_TOPICS = [
  "Software & Full-Stack Engineering",
  "Artificial Intelligence & Data Science",
  "Creative Technology & Interactive Web",
  "Project Collaboration & Ideas",
] as const;

export function ContactFormSection() {
  const prefersReducedMotion = useReducedMotion();
  const headingId = useId();
  const baseId = useId();

  const fullNameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const subjectRef = useRef<HTMLInputElement | null>(null);
  const messageRef = useRef<HTMLTextAreaElement | null>(null);
  const resultRef = useRef<HTMLDivElement | null>(null);
  const submittingRef = useRef(false);

  const [values, setValues] = useState<ContactFormPayload>(INITIAL_VALUES);
  const [honeypot, setHoneypot] = useState("");
  const [touched, setTouched] = useState<TouchedFields>({});
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] =
    useState<ContactSubmissionResult | null>(null);

  const handleChange = (name: FieldName, nextValue: string) => {
    setValues((prev) => ({ ...prev, [name]: nextValue }));
    if (submissionResult) {
      setSubmissionResult(null);
    }

    // Clear existing field error immediately once resolved while typing
    if (errors[name]) {
      const nextError = validateContactField(name, nextValue);
      setErrors((prev) => {
        if (!nextError) {
          const rest = { ...prev };
          delete rest[name];
          return rest;
        }
        return { ...prev, [name]: nextError };
      });
    }
  };

  const handleBlur = (name: FieldName) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    const error = validateContactField(name, values[name]);
    setErrors((prev) => {
      if (!error) {
        const rest = { ...prev };
        delete rest[name];
        return rest;
      }
      return { ...prev, [name]: error };
    });
  };

  const focusFirstInvalidField = (nextErrors: FieldErrors) => {
    const target = nextErrors.fullName
      ? fullNameRef.current
      : nextErrors.email
        ? emailRef.current
        : nextErrors.subject
          ? subjectRef.current
          : nextErrors.message
            ? messageRef.current
            : null;

    if (!target) return;
    target.focus({ preventScroll: true });
    target.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "center",
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submittingRef.current || isSubmitting) return;

    setSubmitAttempted(true);
    const nextErrors = validateContactPayload(values);
    setTouched({
      fullName: true,
      email: true,
      subject: true,
      message: true,
    });
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      focusFirstInvalidField(nextErrors);
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    setSubmissionResult(null);

    try {
      const result = await submitContactInquiry({
        ...values,
        website: honeypot,
      });
      setSubmissionResult(result);

      if (result.status === "success") {
        setValues(INITIAL_VALUES);
        setHoneypot("");
        setTouched({});
        setErrors({});
        setSubmitAttempted(false);
      } else if (result.status === "error" && result.fieldErrors) {
        setErrors(result.fieldErrors);
        focusFirstInvalidField(result.fieldErrors);
      }

      requestAnimationFrame(() => {
        resultRef.current?.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "nearest",
        });
      });
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setHoneypot("");
    setTouched({});
    setErrors({});
    setSubmitAttempted(false);
    setSubmissionResult(null);
  };

  const fieldId = (name: FieldName) => `${baseId}-${name}`;
  const errorId = (name: FieldName) => `${baseId}-${name}-error`;
  const messageHintId = `${baseId}-message-hint`;

  const messageLength = values.message.length;
  const remainingChars = MAX_MESSAGE_LENGTH - messageLength;
  const errorCount = Object.keys(errors).length;
  const draftMailtoHref = profileConfig.contact.email
    ? buildMailtoDraftHref(profileConfig.contact.email, values)
    : null;

  const inputBaseClass =
    "w-full min-h-12 scroll-mt-[var(--section-nav-offset,11.5rem)] rounded-xl border bg-background-secondary px-4 py-3 text-base text-foreground placeholder:text-foreground-muted/70 transition-[border-color,background-color,box-shadow] duration-[var(--duration-fast)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-secondary";

  return (
    <section
      id="contact-form"
      tabIndex={-1}
      className="scroll-mt-[var(--section-nav-offset,11.5rem)] border-t border-border-subtle/70 py-[var(--section-space)] pb-24 focus:outline-none sm:pb-28"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Context Column */}
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-3">
              <Eyebrow accent="cyan">Inquiry Form</Eyebrow>
              <Heading as="h2" size="h1" id={headingId}>
                SEND A MESSAGE.
              </Heading>
              <Text variant="secondary">
                Share a note about an idea, technical topic, or collaboration.
                Every field below is validated clearly before submission.
              </Text>
            </div>

            <div className="space-y-3 rounded-2xl border border-border-subtle bg-surface/75 p-5">
              <p className="font-mono text-xs tracking-[0.1em] uppercase text-foreground-muted">
                Topics I Enjoy Discussing
              </p>
              <ul className="flex flex-wrap gap-2">
                {CONVERSATION_TOPICS.map((topic, index) => (
                  <li key={topic}>
                    <Badge variant={index % 2 === 0 ? "violet" : "cyan"}>
                      {topic}
                    </Badge>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-border-subtle bg-background-secondary/80 p-4 text-xs leading-relaxed text-foreground-secondary">
              <Info
                className="mt-0.5 size-4 shrink-0 text-accent-secondary"
                aria-hidden="true"
              />
              <p>
                Inquiries are validated and sent securely through the server
                email API once configured. If automatic delivery is temporarily
                unavailable, your draft stays intact so you can send it via your
                email app.
              </p>
            </div>
          </div>

          {/* Right Accessible Inquiry Form */}
          <div className="lg:col-span-7">
            <form
              method="POST"
              noValidate
              aria-labelledby={headingId}
              aria-busy={isSubmitting}
              onSubmit={handleSubmit}
              className="rounded-3xl border border-border-default bg-surface p-5 shadow-[var(--shadow-surface)] sm:p-8"
            >
              {/* Visually hidden honeypot trap for automated bots */}
              <div aria-hidden="true" className="sr-only">
                <label htmlFor={`${baseId}-website`}>Website</label>
                <input
                  id={`${baseId}-website`}
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>
              <p className="mb-6 text-xs text-foreground-secondary">
                Fields marked with{" "}
                <span aria-hidden="true" className="text-accent-primary-hover">
                  *
                </span>{" "}
                are required.
              </p>

              {submitAttempted && errorCount > 0 && (
                <div
                  role="alert"
                  className="mb-6 flex items-center gap-2.5 rounded-xl border border-rose-400/50 bg-rose-500/10 px-4 py-3 text-xs text-rose-200"
                >
                  <AlertCircle
                    className="size-4 shrink-0 text-rose-300"
                    aria-hidden="true"
                  />
                  <span>
                    Please review the {errorCount}{" "}
                    {errorCount === 1 ? "highlighted field" : "highlighted fields"}{" "}
                    below.
                  </span>
                </div>
              )}

              <div className="space-y-5">
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label
                    htmlFor={fieldId("fullName")}
                    className="block text-sm font-medium text-foreground"
                  >
                    Full name{" "}
                    <span
                      aria-hidden="true"
                      className="text-accent-primary-hover"
                    >
                      *
                    </span>
                  </label>
                  <input
                    ref={fullNameRef}
                    id={fieldId("fullName")}
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    enterKeyHint="next"
                    maxLength={100}
                    placeholder="Your full name"
                    value={values.fullName}
                    onChange={(e) => handleChange("fullName", e.target.value)}
                    onBlur={() => handleBlur("fullName")}
                    aria-invalid={Boolean(touched.fullName && errors.fullName)}
                    aria-describedby={
                      errors.fullName ? errorId("fullName") : undefined
                    }
                    className={cn(
                      inputBaseClass,
                      errors.fullName
                        ? "border-rose-400/80"
                        : "border-border-default hover:border-border-strong focus:border-[var(--border-accent)]",
                    )}
                  />
                  {errors.fullName && (
                    <p
                      id={errorId("fullName")}
                      role="alert"
                      className="flex items-center gap-1.5 text-xs text-rose-300"
                    >
                      <AlertCircle
                        className="size-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                {/* Email Address */}
                <div className="space-y-1.5">
                  <label
                    htmlFor={fieldId("email")}
                    className="block text-sm font-medium text-foreground"
                  >
                    Email address{" "}
                    <span
                      aria-hidden="true"
                      className="text-accent-primary-hover"
                    >
                      *
                    </span>
                  </label>
                  <input
                    ref={emailRef}
                    id={fieldId("email")}
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    enterKeyHint="next"
                    maxLength={160}
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    onBlur={() => handleBlur("email")}
                    aria-invalid={Boolean(touched.email && errors.email)}
                    aria-describedby={
                      errors.email ? errorId("email") : undefined
                    }
                    className={cn(
                      inputBaseClass,
                      errors.email
                        ? "border-rose-400/80"
                        : "border-border-default hover:border-border-strong focus:border-[var(--border-accent)]",
                    )}
                  />
                  {errors.email && (
                    <p
                      id={errorId("email")}
                      role="alert"
                      className="flex items-center gap-1.5 text-xs text-rose-300"
                    >
                      <AlertCircle
                        className="size-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                {/* Subject */}
                <div className="space-y-1.5">
                  <label
                    htmlFor={fieldId("subject")}
                    className="block text-sm font-medium text-foreground"
                  >
                    Subject{" "}
                    <span
                      aria-hidden="true"
                      className="text-accent-primary-hover"
                    >
                      *
                    </span>
                  </label>
                  <input
                    ref={subjectRef}
                    id={fieldId("subject")}
                    name="subject"
                    type="text"
                    required
                    enterKeyHint="next"
                    maxLength={140}
                    placeholder="Project idea, collaboration, or question"
                    value={values.subject}
                    onChange={(e) => handleChange("subject", e.target.value)}
                    onBlur={() => handleBlur("subject")}
                    aria-invalid={Boolean(touched.subject && errors.subject)}
                    aria-describedby={
                      errors.subject ? errorId("subject") : undefined
                    }
                    className={cn(
                      inputBaseClass,
                      errors.subject
                        ? "border-rose-400/80"
                        : "border-border-default hover:border-border-strong focus:border-[var(--border-accent)]",
                    )}
                  />
                  {errors.subject && (
                    <p
                      id={errorId("subject")}
                      role="alert"
                      className="flex items-center gap-1.5 text-xs text-rose-300"
                    >
                      <AlertCircle
                        className="size-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{errors.subject}</span>
                    </p>
                  )}
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <label
                      htmlFor={fieldId("message")}
                      className="block text-sm font-medium text-foreground"
                    >
                      Message{" "}
                      <span
                        aria-hidden="true"
                        className="text-accent-primary-hover"
                      >
                        *
                      </span>
                    </label>
                    <span
                      className={cn(
                        "font-mono text-xs tabular-nums",
                        remainingChars === 0
                          ? "text-rose-300"
                          : remainingChars < 100
                            ? "text-accent-secondary"
                            : "text-foreground-muted",
                      )}
                    >
                      {messageLength} / {MAX_MESSAGE_LENGTH}
                      {remainingChars === 0 ? " (limit)" : ""}
                    </span>
                  </div>

                  <p id={messageHintId} className="text-xs text-foreground-muted">
                    At least {MIN_MESSAGE_LENGTH} characters.
                  </p>

                  <textarea
                    ref={messageRef}
                    id={fieldId("message")}
                    name="message"
                    required
                    rows={5}
                    minLength={MIN_MESSAGE_LENGTH}
                    maxLength={MAX_MESSAGE_LENGTH}
                    placeholder="Tell me about what you're building or what you'd like to discuss..."
                    value={values.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    onBlur={() => handleBlur("message")}
                    aria-invalid={Boolean(touched.message && errors.message)}
                    aria-describedby={
                      errors.message
                        ? `${messageHintId} ${errorId("message")}`
                        : messageHintId
                    }
                    className={cn(
                      inputBaseClass,
                      "min-h-36 resize-y leading-relaxed",
                      errors.message
                        ? "border-rose-400/80"
                        : "border-border-default hover:border-border-strong focus:border-[var(--border-accent)]",
                    )}
                  />
                  {errors.message && (
                    <p
                      id={errorId("message")}
                      role="alert"
                      className="flex items-center gap-1.5 text-xs text-rose-300"
                    >
                      <AlertCircle
                        className="size-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Action Row */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto"
                  leftIcon={
                    isSubmitting ? (
                      <Loader2
                        className="size-4 animate-spin"
                        aria-hidden="true"
                      />
                    ) : (
                      <Send className="size-4" aria-hidden="true" />
                    )
                  }
                >
                  {isSubmitting ? "Sending..." : "Send Inquiry"}
                </Button>

                <Button
                  type="button"
                  variant="ghost"
                  size="md"
                  onClick={handleReset}
                  disabled={isSubmitting}
                  leftIcon={<RotateCcw className="size-4" aria-hidden="true" />}
                >
                  Clear Form
                </Button>
              </div>

              {/* Honest Submission Feedback Region */}
              <AnimatePresence mode="wait">
                {submissionResult && (
                  <motion.div
                    ref={resultRef}
                    key={submissionResult.status}
                    role={
                      submissionResult.status === "error" ? "alert" : "status"
                    }
                    aria-live="polite"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className={cn(
                      "mt-6 space-y-4 rounded-2xl border p-5 text-sm",
                      submissionResult.status === "success" &&
                        "border-emerald-400/40 bg-emerald-500/10 text-foreground",
                      submissionResult.status === "not_configured" &&
                        "border-[var(--border-accent-cyan)] bg-[var(--accent-secondary-soft)]/55 text-foreground",
                      submissionResult.status === "error" &&
                        "border-rose-400/50 bg-rose-500/10 text-foreground",
                    )}
                  >
                    <div className="flex items-start gap-3">
                      {submissionResult.status === "success" && (
                        <CheckCircle2
                          className="mt-0.5 size-5 shrink-0 text-emerald-300"
                          aria-hidden="true"
                        />
                      )}
                      {submissionResult.status === "not_configured" && (
                        <Info
                          className="mt-0.5 size-5 shrink-0 text-accent-secondary"
                          aria-hidden="true"
                        />
                      )}
                      {submissionResult.status === "error" && (
                        <AlertCircle
                          className="mt-0.5 size-5 shrink-0 text-rose-300"
                          aria-hidden="true"
                        />
                      )}
                      <div className="space-y-1">
                        <p className="font-display font-semibold text-foreground">
                          {submissionResult.status === "success"
                            ? submissionResult.confirmationSent
                              ? "Inquiry Received & Confirmation Sent"
                              : "Inquiry Received"
                            : submissionResult.status === "not_configured"
                              ? "Email Delivery Not Yet Configured"
                              : "Submission Unavailable"}
                        </p>
                        <p className="text-xs leading-relaxed text-foreground-secondary sm:text-sm">
                          {submissionResult.message}
                        </p>
                        {submissionResult.status === "success" &&
                          !submissionResult.confirmationSent && (
                            <p className="pt-1 text-xs leading-relaxed text-foreground-muted">
                              No need to resubmit&mdash;your inquiry has already
                              been delivered to Shino.
                            </p>
                          )}
                      </div>
                    </div>

                    {submissionResult.status !== "success" && draftMailtoHref && (
                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <a
                          href={draftMailtoHref}
                          className={getButtonClasses("secondary", "sm")}
                        >
                          <Mail className="size-4" aria-hidden="true" />
                          <span>Open Draft in Email App</span>
                        </a>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}
