import { Briefcase, Clock } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { EXPERIENCE_DATA } from "@/data";

/**
 * Phase 1 Experience timeline section structured for verified roles, organizations, and dates.
 */
export function ExperienceSection() {
  return (
    <SectionWrapper id="experience" labelledby="experience-heading" surface="subtle">
      <Container size="xl">
        <SectionHeading
          id="experience-heading"
          eyebrow="03 // Timeline"
          title="Work"
          highlight="Experience"
          description="Chronological timeline layout prepared for verified roles, organizations, employment dates, and outcomes."
        />

        <ol className="mt-10 flex flex-col gap-6 border-s border-border ps-6 sm:ps-8">
          {EXPERIENCE_DATA.map((entry) => (
            <li
              key={entry.id}
              className="relative rounded-2xl border border-border bg-surface/90 p-6 transition-colors hover:border-[#8B5CF6]/45"
            >
              <span
                aria-hidden="true"
                className="absolute -start-[2.05rem] sm:-start-[2.55rem] top-7 flex size-4 items-center justify-center rounded-full border-2 border-secondary bg-background"
              />

              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex flex-col gap-1.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Briefcase aria-hidden="true" className="size-4 text-secondary" />
                    <h3 className="text-heading-3 font-semibold text-foreground">
                      {entry.role}
                    </h3>
                    {entry.status === "placeholder" ? (
                      <Badge variant="outline" mono>
                        Pending Verified Data
                      </Badge>
                    ) : null}
                  </div>
                  <p className="text-sm font-medium text-muted">
                    {entry.organization}
                    {entry.location ? ` · ${entry.location}` : ""}
                  </p>
                </div>

                <Badge variant="primary" mono className="self-start">
                  <Clock aria-hidden="true" className="size-3.5" />
                  {entry.period}
                </Badge>
              </div>

              <p className="mt-4 max-w-[65ch] text-sm leading-relaxed text-muted sm:text-base">
                {entry.summary}
              </p>

              {entry.highlights.length > 0 ? (
                <ul className="mt-4 flex flex-col gap-2 border-t border-border/80 pt-4 text-sm text-muted">
                  {entry.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-secondary"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ol>
      </Container>
    </SectionWrapper>
  );
}
