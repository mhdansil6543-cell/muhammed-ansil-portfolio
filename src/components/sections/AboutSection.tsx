import { Box, Layers, ShieldCheck } from "lucide-react";
import {
  AnimatedSection,
  Reveal,
  StaggerContainer,
  StaggerItem,
  TiltCard,
} from "@/components/animations";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { PERSONAL_INFO } from "@/data";

const ARCHITECTURE_PILLARS = [
  {
    id: "pillar-foundation",
    title: "Modular App Architecture",
    description:
      "Clean separation between App Router pages, reusable UI primitives, section layouts, hooks, and centralized TypeScript data.",
    icon: Layers,
  },
  {
    id: "pillar-spatial",
    title: "3D Stage Ready",
    description:
      "Dedicated Three.js / React Three Fiber component boundary prepared for interactive Phase 2 WebGL experiences.",
    icon: Box,
  },
  {
    id: "pillar-a11y",
    title: "Accessible by Default",
    description:
      "Semantic landmarks, keyboard focus management, WCAG-conscious contrast, and reduced-motion support baked into the system.",
    icon: ShieldCheck,
  },
] as const;

/**
 * Animated About section preserving verified metadata slots and interactive pillar cards
 * with sequential reveals and controlled desktop 3D hover tilt.
 */
export function AboutSection() {
  return (
    <SectionWrapper id="about" labelledby="about-heading" surface="surface">
      <AnimatedSection>
        <Container size="xl">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                id="about-heading"
                eyebrow="01 // About"
                title="Profile &"
                highlight="Foundation"
                description={PERSONAL_INFO.aboutSummary}
              />

              <Reveal variant="scaleReveal" delay={0.12} className="mt-6">
                <div className="rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-[#8B5CF6]/45 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
                    <span className="font-mono text-xs uppercase tracking-wider text-secondary">
                      Profile Metadata
                    </span>
                    <Badge variant="primary" mono>
                      Phase 1 Slot
                    </Badge>
                  </div>
                  <dl className="mt-4 text-sm">
                    <StaggerContainer
                      staggerDelay={0.09}
                      delayChildren={0.15}
                      className="grid grid-cols-1 gap-3"
                    >
                      <StaggerItem
                        variant="fadeUp"
                        className="flex flex-wrap justify-between gap-2"
                      >
                        <dt className="text-muted">Owner</dt>
                        <dd className="font-medium text-foreground">
                          {PERSONAL_INFO.fullName}
                        </dd>
                      </StaggerItem>
                      <StaggerItem
                        variant="fadeUp"
                        className="flex flex-wrap justify-between gap-2"
                      >
                        <dt className="text-muted">Location</dt>
                        <dd className="font-mono text-xs text-muted">
                          {PERSONAL_INFO.location ?? "Pending verification"}
                        </dd>
                      </StaggerItem>
                      <StaggerItem
                        variant="fadeUp"
                        className="flex flex-wrap justify-between gap-2"
                      >
                        <dt className="text-muted">Availability</dt>
                        <dd className="font-mono text-xs text-muted">
                          {PERSONAL_INFO.availability ?? "Pending verification"}
                        </dd>
                      </StaggerItem>
                    </StaggerContainer>
                  </dl>
                </div>
              </Reveal>
            </div>

            <StaggerContainer
              staggerDelay={0.11}
              delayChildren={0.1}
              className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:col-span-7 lg:grid-cols-1 xl:grid-cols-3"
            >
              {ARCHITECTURE_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <StaggerItem key={pillar.id} variant="fadeUp" className="h-full">
                    <TiltCard maxTiltDeg={3}>
                      <article className="group flex h-full flex-col gap-3 rounded-2xl border border-border bg-surface/90 p-5 transition-all duration-300 hover:border-[#8B5CF6]/55 hover:shadow-[0_14px_36px_rgb(139_92_246_/_0.12)] sm:p-6">
                        <div className="flex size-10 items-center justify-center rounded-xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/12 text-secondary transition-transform duration-300 group-hover:scale-105">
                          <Icon aria-hidden="true" className="size-5" />
                        </div>
                        <h3 className="text-heading-3 font-semibold text-foreground">
                          {pillar.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-muted">
                          {pillar.description}
                        </p>
                      </article>
                    </TiltCard>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>
        </Container>
      </AnimatedSection>
    </SectionWrapper>
  );
}
