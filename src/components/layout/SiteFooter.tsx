import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { BrandMark } from "@/components/navigation/BrandMark";
import { Container } from "@/components/ui/Container";
import { primaryNavigation } from "@/data/navigation";
import { profileConfig } from "@/data/profile";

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

export function SiteFooter() {
  const linkedin = profileConfig.socials.find(
    (item) => item.platform.toLowerCase() === "linkedin",
  );

  return (
    <footer className="mt-auto border-t border-border-subtle bg-background-secondary/70">
      <Container className="pt-10 pb-24 sm:pt-12 sm:pb-24">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="space-y-2.5">
            <BrandMark className="min-h-8" />
            <p className="max-w-md text-sm leading-relaxed text-foreground-secondary">
              {profileConfig.education.field} &middot;{" "}
              {profileConfig.education.institution},{" "}
              {profileConfig.education.location}.
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-5 gap-y-1.5">
              {primaryNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-10 items-center text-sm text-foreground-secondary transition-colors duration-[var(--duration-fast)] hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-border-subtle pt-6 text-xs text-foreground-muted sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/"
            className="inline-flex min-h-10 items-center transition-colors duration-[var(--duration-fast)] hover:text-foreground"
          >
            {profileConfig.name}
          </Link>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {linkedin && (
              <a
                href={linkedin.url}
                target="_blank"
                rel="noopener noreferrer me"
                className="group inline-flex min-h-10 items-center gap-1.5 font-medium text-foreground-secondary transition-colors duration-[var(--duration-fast)] hover:text-accent-primary-hover"
              >
                <LinkedInIcon className="size-3.5 text-accent-primary-hover" />
                <span>LinkedIn</span>
                <span className="sr-only">
                  {" "}
                  — {profileConfig.name} (opens in a new tab)
                </span>
                <ArrowUpRight
                  className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            )}
            <p className="font-mono tracking-[0.06em]">
              AI &amp; Data Science &middot; Full-Stack Development
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
