import { Award, Clock, GraduationCap, Languages } from "lucide-react";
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
import { CERTIFICATIONS_DATA, EDUCATION_DATA, PERSONAL_INFO } from "@/data";

/**
 * Animated Education, Certifications & Global Profile section presenting verified
 * academic qualifications, technical certifications, languages, and engineering strengths.
 */
export function EducationSection() {
  return (
    <SectionWrapper
      id="education"
      labelledby="education-heading"
      surface="surface"
      atmosphere="violet-right"
    >
      <AnimatedSection>
        <Container size="xl">
          <SectionHeading
            id="education-heading"
            eyebrow="05 // Credentials"
            title="Education &"
            highlight="Certifications"
            description="Academic background, completed technical certifications, working languages, and core engineering strengths."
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
                      <p className="text-sm font-medium text-secondary/95">
                        {item.institution}
                        {item.field ? ` · ${item.field}` : ""}
                      </p>
                      <p className="text-sm leading-relaxed text-muted">
                        {item.summary}
                      </p>
                    </div>
                  </article>
                </TiltCard>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Certifications & Languages / Strengths */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <Reveal variant="fadeUp" delay={0.12} className="lg:col-span-7">
              <div className="h-full rounded-2xl border border-border bg-surface/90 p-6">
                <div className="flex items-center gap-2.5 border-b border-border/80 pb-3">
                  <Award aria-hidden="true" className="size-4 text-secondary" />
                  <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-secondary">
                    Technical Certifications
                  </h3>
                </div>
                <StaggerContainer
                  as="ul"
                  staggerDelay={0.06}
                  delayChildren={0.1}
                  className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2"
                >
                  {CERTIFICATIONS_DATA.map((cert) => (
                    <StaggerItem
                      as="li"
                      variant="scaleReveal"
                      key={cert.id}
                      className="rounded-xl border border-border/80 bg-background/50 p-3.5 transition-colors hover:border-[#8B5CF6]/45"
                    >
                      <p className="text-sm font-medium text-foreground">
                        {cert.title}
                      </p>
                      {cert.issuer ? (
                        <p className="mt-1 font-mono text-xs text-muted">
                          {cert.issuer}
                        </p>
                      ) : null}
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </div>
            </Reveal>

            <Reveal variant="fadeUp" delay={0.16} className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between gap-6 rounded-2xl border border-border bg-surface/90 p-6">
                <div>
                  <div className="flex items-center gap-2.5 border-b border-border/80 pb-3">
                    <Languages aria-hidden="true" className="size-4 text-secondary" />
                    <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-secondary">
                      Languages
                    </h3>
                  </div>
                  <ul className="mt-4 space-y-2.5 text-sm">
                    {PERSONAL_INFO.languages.map((lang) => (
                      <li
                        key={lang.language}
                        className="flex flex-wrap items-center justify-between gap-2"
                      >
                        <span className="font-medium text-foreground">
                          {lang.language}
                        </span>
                        {lang.proficiency ? (
                          <Badge variant="outline" mono>
                            {lang.proficiency}
                          </Badge>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="mb-3 border-t border-border/80 pt-4 font-mono text-xs uppercase tracking-[0.14em] text-secondary">
                    Core Strengths & Interests
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {PERSONAL_INFO.strengths.map((strength) => (
                      <Badge key={strength} variant="default">
                        {strength}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </AnimatedSection>
    </SectionWrapper>
  );
}
