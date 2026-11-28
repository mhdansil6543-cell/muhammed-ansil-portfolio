import { Clock, GraduationCap } from "lucide-react";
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
import { EDUCATION_DATA } from "@/data";

/**
 * Animated Education section featuring staggered credential cards,
 * blurred date pill entrances, and controlled desktop hover polish.
 */
export function EducationSection() {
  return (
    <SectionWrapper id="education" labelledby="education-heading" surface="surface">
      <AnimatedSection>
        <Container size="xl">
          <SectionHeading
            id="education-heading"
            eyebrow="05 // Credentials"
            title="Academic"
            highlight="Education"
            description="Structured academic layout ready for verified institutions, degrees, study fields, and dates."
          />

          <StaggerContainer
            staggerDelay={0.12}
            delayChildren={0.08}
            className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            {EDUCATION_DATA.map((item) => (
              <StaggerItem key={item.id} variant="fadeUp" className="h-full">
                <TiltCard maxTiltDeg={2.5}>
                  <article className="group flex h-full flex-col justify-between gap-4 rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:border-[#22D3EE]/50 hover:shadow-[0_12px_32px_rgb(34_211_238_/_0.09)]">
                    <div className="flex flex-col gap-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex size-10 items-center justify-center rounded-xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/12 text-secondary transition-transform duration-300 group-hover:scale-105">
                          <GraduationCap aria-hidden="true" className="size-5" />
                        </div>
                        <Reveal variant="blurReveal" delay={0.08}>
                          <Badge variant="primary" mono>
                            <Clock aria-hidden="true" className="size-3.5" />
                            {item.period}
                          </Badge>
                        </Reveal>
                      </div>

                      <h3 className="text-heading-3 font-semibold text-foreground">
                        {item.degree}
                      </h3>
                      <p className="text-sm font-medium text-muted">
                        {item.institution}
                        {item.field ? ` · ${item.field}` : ""}
                      </p>
                      <p className="text-sm leading-relaxed text-muted">
                        {item.summary}
                      </p>
                    </div>

                    {item.status === "placeholder" ? (
                      <div className="border-t border-border/80 pt-3">
                        <Badge variant="outline" mono>
                          Phase 1 Slot · Credentials Pending
                        </Badge>
                      </div>
                    ) : null}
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
