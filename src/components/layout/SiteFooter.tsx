import Link from "next/link";
import { BrandMark } from "@/components/navigation/BrandMark";
import { Container } from "@/components/ui/Container";
import { primaryNavigation } from "@/data/navigation";
import { profileConfig } from "@/data/profile";

export function SiteFooter() {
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

        <div className="mt-8 flex flex-col gap-2 border-t border-border-subtle pt-6 text-xs text-foreground-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{profileConfig.name}</p>
          <p className="font-mono tracking-[0.06em]">
            Personal Portfolio Architecture
          </p>
        </div>
      </Container>
    </footer>
  );
}
