"use client";

import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import {
  AnimatedSection,
  Reveal,
  SectionAtmosphere,
  SectionLineMask,
  StaggerContainer,
  StaggerItem,
} from "@/components/animations";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GradientText } from "@/components/ui/GradientText";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { FOOTER_SECTION_LINKS, PERSONAL_INFO } from "@/data";
import { scrollToSection } from "@/lib/scroll";
import type { SectionId } from "@/types/portfolio";

const FOOTER_CORE_STACK = [
  "Python · Django · DRF",
  "React.js · Tailwind CSS",
  "PostgreSQL · MySQL",
  "Docker · Redis · Celery",
] as const;

/**
 * Executive seamless Footer matching the portfolio's dark `#08090D` glass surface,
 * Hero-style mint-cyan eyebrows, upward line-mask display headline, verified direct links,
 * and zero horizontal page seam lines.
 */
export function Footer() {
  const verifiedSocials = PERSONAL_INFO.socials.filter(
    (s) => s.status === "verified" && Boolean(s.href),
  );

  const handleAnchorClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: SectionId,
  ) => {
    event.preventDefault();
    scrollToSection(sectionId);
  };

  return (
    <footer className="relative overflow-hidden bg-transparent pt-8 pb-12 sm:pt-12 sm:pb-16">
      <SectionAtmosphere variant="violet-right" />

      <AnimatedSection className="relative z-10">
        <Container size="xl">
          <div className="relative overflow-hidden rounded-3xl border border-border/80 bg-surface/75 p-6 backdrop-blur-md before:pointer-events-none before:absolute before:inset-x-8 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-[#22D3EE]/55 before:to-transparent sm:p-8 lg:p-10">
            {/* Top Editorial Callout Strip */}
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <Reveal variant="blurReveal">
                  <p className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#5EEAD4]">
                    <span
                      aria-hidden="true"
                      className="h-px w-5 bg-gradient-to-r from-[#22D3EE] to-transparent"
                    />
                    <span>07 // Let&apos;s Collaborate</span>
                  </p>
                </Reveal>
                <h2 className="mt-2 font-display text-[clamp(1.65rem,1.25rem+1.6vw,2.5rem)] font-bold leading-[1.08] tracking-tight text-foreground">
                  <SectionLineMask delay={0.06} className="pb-1 -mb-1">
                    Engineering
                  </SectionLineMask>{" "}
                  <SectionLineMask delay={0.14} className="pb-1 -mb-1">
                    <GradientText variant="primary">
                      Scalable Software
                    </GradientText>
                  </SectionLineMask>
                </h2>
                <p className="mt-2.5 max-w-[58ch] text-sm leading-relaxed text-muted sm:text-base">
                  {PERSONAL_INFO.availability}. Based in {PERSONAL_INFO.location}.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {PERSONAL_INFO.email ? (
                  <Button
                    href={`mailto:${PERSONAL_INFO.email}`}
                    variant="primary"
                    size="md"
                    leftIcon={<Mail className="size-4" />}
                    rightIcon={<ArrowUpRight className="size-4" />}
                  >
                    Email Ansil
                  </Button>
                ) : null}
                <a
                  href="#home"
                  onClick={(event) => handleAnchorClick(event, "home")}
                  className="group inline-flex min-h-11 items-center gap-2 rounded-xl border border-border-strong bg-background/60 px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-secondary/60 hover:text-foreground"
                >
                  <span>Top</span>
                  <ArrowUp
                    aria-hidden="true"
                    className="size-3.5 text-secondary transition-transform group-hover:-translate-y-0.5"
                  />
                </a>
              </div>
            </div>

            {/* Subtle internal gradient hairline */}
            <div
              aria-hidden="true"
              className="my-8 h-px w-full bg-gradient-to-r from-transparent via-[#8B5CF6]/40 to-[#22D3EE]/35"
            />

            {/* Structured Multi-Column Directory */}
            <StaggerContainer
              staggerDelay={0.09}
              delayChildren={0.05}
              className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12"
            >
              {/* Brand & Direct Identity */}
              <StaggerItem
                variant="fadeUp"
                className="flex flex-col gap-3.5 lg:col-span-4"
              >
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="flex size-9 items-center justify-center rounded-lg border border-[#8B5CF6]/55 bg-[#8B5CF6]/15 font-mono text-xs font-bold tracking-wider text-foreground"
                  >
                    {PERSONAL_INFO.monogram}
                  </span>
                  <div className="leading-tight">
                    <p className="font-display text-sm font-bold uppercase tracking-[0.14em] text-foreground">
                      {PERSONAL_INFO.fullName}
                    </p>
                    <p className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-secondary">
                      {PERSONAL_INFO.portfolioTitle}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5 text-xs text-muted">
                  {PERSONAL_INFO.location ? (
                    <p className="inline-flex items-center gap-2">
                      <MapPin
                        aria-hidden="true"
                        className="size-3.5 shrink-0 text-secondary"
                      />
                      <span>{PERSONAL_INFO.location}</span>
                    </p>
                  ) : null}
                  {PERSONAL_INFO.phone ? (
                    <a
                      href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, "")}`}
                      className="inline-flex min-h-8 items-center gap-2 transition-colors hover:text-foreground"
                    >
                      <Phone
                        aria-hidden="true"
                        className="size-3.5 shrink-0 text-secondary"
                      />
                      <span>{PERSONAL_INFO.phone}</span>
                    </a>
                  ) : null}
                </div>
              </StaggerItem>

              {/* Slim Uppercase Navigation matching Top Header */}
              <StaggerItem variant="fadeUp" className="lg:col-span-3">
                <nav aria-label="Footer">
                  <p className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-[#5EEAD4]">
                    Navigation
                  </p>
                  <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1">
                    {FOOTER_SECTION_LINKS.map((item) => (
                      <li key={item.id}>
                        <a
                          href={item.href}
                          onClick={(event) => handleAnchorClick(event, item.id)}
                          className="inline-flex min-h-9 items-center font-mono text-xs uppercase tracking-[0.12em] text-muted transition-all duration-200 hover:translate-x-1 hover:text-foreground"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </StaggerItem>

              {/* Verified Stack Summary */}
              <StaggerItem variant="fadeUp" className="lg:col-span-2">
                <p className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-[#5EEAD4]">
                  Core Stack
                </p>
                <ul className="mt-3 space-y-2 font-mono text-xs text-muted">
                  {FOOTER_CORE_STACK.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </StaggerItem>

              {/* Verified Profiles */}
              <StaggerItem
                variant="fadeUp"
                className="flex flex-col gap-3 lg:col-span-3"
              >
                <p className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-[#5EEAD4]">
                  Verified Profiles
                </p>
                <SocialLinks links={verifiedSocials} />
              </StaggerItem>
            </StaggerContainer>

            {/* Bottom Signature Bar */}
            <Reveal variant="fadeIn" delay={0.14}>
              <div className="mt-8 flex flex-col gap-2 border-t border-border/60 pt-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
                <p>
                  &copy; {PERSONAL_INFO.copyrightYear} {PERSONAL_INFO.fullName}.
                  All rights reserved.
                </p>
                <p className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-muted/85">
                  Next.js · TypeScript · Three.js · Motion
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </AnimatedSection>
    </footer>
  );
}
