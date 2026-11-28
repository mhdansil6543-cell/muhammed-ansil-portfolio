import {
  AnimatedSection,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/animations";
import { Container } from "@/components/ui/Container";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { FOOTER_SECTION_LINKS, PERSONAL_INFO } from "@/data";

/**
 * Animated semantic footer with staggered branding columns, sequential channels,
 * subtle hover links, and bottom divider reveal.
 */
export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/65 py-12 sm:py-16">
      <AnimatedSection>
        <Container size="xl">
          <StaggerContainer
            staggerDelay={0.1}
            delayChildren={0.05}
            className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start"
          >
            <StaggerItem
              variant="fadeUp"
              className="flex flex-col gap-3 md:col-span-5"
            >
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex size-9 items-center justify-center rounded-lg border border-[#8B5CF6]/50 bg-[#8B5CF6]/15 font-mono text-xs font-bold text-foreground"
                >
                  {PERSONAL_INFO.monogram}
                </span>
                <div>
                  <p className="font-display text-base font-bold text-foreground">
                    {PERSONAL_INFO.fullName}
                  </p>
                  <p className="font-mono text-xs text-muted">
                    {PERSONAL_INFO.portfolioTitle}
                  </p>
                </div>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted">
                {PERSONAL_INFO.phaseLabel}. Modular Next.js App Router architecture and accessible dark design system.
              </p>
            </StaggerItem>

            <StaggerItem variant="fadeUp" className="md:col-span-3">
              <nav aria-label="Footer">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-secondary">
                  Sections
                </p>
                <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 sm:grid-cols-1">
                  {FOOTER_SECTION_LINKS.map((item) => (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        className="inline-flex min-h-10 items-center text-sm text-muted transition-all duration-200 hover:translate-x-1 hover:text-foreground"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </StaggerItem>

            <StaggerItem
              variant="fadeUp"
              className="flex flex-col gap-3 md:col-span-4"
            >
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-secondary">
                Channels
              </p>
              <SocialLinks links={PERSONAL_INFO.socials} />
            </StaggerItem>
          </StaggerContainer>

          <Reveal variant="fadeIn" delay={0.18}>
            <div className="mt-10 flex flex-col gap-3 border-t border-border/80 pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
              <p>
                &copy; {PERSONAL_INFO.copyrightYear} {PERSONAL_INFO.fullName}. All rights reserved.
              </p>
              <p className="font-mono text-[0.75rem]">
                Next.js · TypeScript · Tailwind CSS · Three.js · Motion
              </p>
            </div>
          </Reveal>
        </Container>
      </AnimatedSection>
    </footer>
  );
}
