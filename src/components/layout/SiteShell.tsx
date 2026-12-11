import type { ReactNode } from "react";
import { AmbientBackdrop } from "@/components/animations/AmbientBackdrop";
import { MotionProvider } from "@/components/animations/MotionProvider";
import { MiniShinoAssistant } from "@/components/navigation/MiniShinoAssistant";
import { SiteHeader } from "@/components/navigation/SiteHeader";
import { SiteFooter } from "./SiteFooter";

export interface SiteShellProps {
  readonly children: ReactNode;
}

export function SiteShell({ children }: SiteShellProps) {
  return (
    <MotionProvider>
      <div className="relative flex min-h-dvh flex-col">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <AmbientBackdrop />
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <MiniShinoAssistant />
      </div>
    </MotionProvider>
  );
}
