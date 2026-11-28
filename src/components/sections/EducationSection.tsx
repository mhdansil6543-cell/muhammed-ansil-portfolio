import { Clock, GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { EDUCATION_DATA } from "@/data";

/**
 * Phase 1 Education section structured for verified academic background and credentials.
 */
export function EducationSection() {
  return (
    <SectionWrapper id="education" labelledby="education-heading" surface="surface">
      <Container size="xl">
        <SectionHeading
          id="education-heading"
          eyebrow="05 // Credentials"
          title="Academic"
          highlight="Education"
          description="Structured academic layout ready for verified institutions, degrees, study fields, and dates."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {EDUCATION_DATA.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-[#22D3EE]/45"
            >
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex size-10 items-center justify-center rounded-xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/12 text-secondary">
                    <GraduationCap aria-hidden="true" className="size-5" />
                  </div>
                  <Badge variant="primary" mono>
                    <Clock aria-hidden="true" className="size-3.5" />
                    {item.period}
                  </Badge>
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
          ))}
        </div>
      </Container>
    </SectionWrapper>
  );
}
