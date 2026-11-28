import { CodeXml } from "lucide-react";
import {
  AnimatedSection,
  StaggerContainer,
  StaggerItem,
  TiltCard,
} from "@/components/animations";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SKILLS_DATA } from "@/data";

/**
 * Animated Skills section featuring left-to-right staggered category reveals,
 * sequential technology badge entrances, and subtle desktop card perspective tilt.
 */
export function SkillsSection() {
  return (
    <SectionWrapper id="skills" labelledby="skills-heading">
      <AnimatedSection>
        <Container size="xl">
          <SectionHeading
            id="skills-heading"
            eyebrow="02 // Capabilities"
            title="Technical"
            highlight="Skills"
            description="Categorized grid prepared for Muhammed Ansil M's verified technology stack, frameworks, and tools."
          />

          <StaggerContainer
            staggerDelay={0.12}
            delayChildren={0.08}
            className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {SKILLS_DATA.map((group) => (
              <StaggerItem key={group.id} variant="slideLeft" className="h-full">
                <TiltCard maxTiltDeg={3}>
                  <article className="group flex h-full flex-col justify-between gap-5 rounded-2xl border border-border bg-surface/90 p-6 transition-all duration-300 hover:border-[#22D3EE]/55 hover:shadow-[0_14px_36px_rgb(34_211_238_/_0.1)]">
                    <div className="flex flex-col gap-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex size-10 items-center justify-center rounded-xl border border-[#22D3EE]/35 bg-[#22D3EE]/10 text-secondary transition-transform duration-300 group-hover:scale-105">
                          <CodeXml aria-hidden="true" className="size-5" />
                        </div>
                        {group.status === "placeholder" ? (
                          <Badge variant="outline" mono>
                            Phase 1 Slot
                          </Badge>
                        ) : null}
                      </div>

                      <h3 className="text-heading-3 font-semibold text-foreground">
                        {group.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted">
                        {group.description}
                      </p>
                    </div>

                    <StaggerContainer
                      as="ul"
                      staggerDelay={0.05}
                      delayChildren={0.14}
                      className="flex flex-wrap gap-2 border-t border-border/80 pt-4"
                    >
                      {group.items.map((item) => (
                        <StaggerItem as="li" variant="scaleReveal" key={item.name}>
                          <Badge
                            variant={group.status === "placeholder" ? "default" : "primary"}
                            mono={group.status === "placeholder"}
                            className="transition-all duration-200 hover:-translate-y-0.5 hover:border-[#22D3EE]/60"
                          >
                            {item.name}
                          </Badge>
                        </StaggerItem>
                      ))}
                    </StaggerContainer>
                  </article>
                </TiltCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </AnimatedSection>
    </SectionWrapper>
  );
}
