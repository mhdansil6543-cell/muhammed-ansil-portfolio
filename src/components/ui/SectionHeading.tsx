import {
  Reveal,
  SectionLineMask,
  StaggerContainer,
  StaggerItem,
} from "@/components/animations";
import { cn } from "@/lib/cn";
import { GradientText } from "./GradientText";

export interface SectionHeadingProps {
  id?: string;
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

/**
 * Consistent section title block echoing the Hero section's mint-cyan label,
 * upward line-mask display headline reveal, and staggered summary entrance.
 */
export function SectionHeading({
  id,
  eyebrow,
  title,
  highlight,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <StaggerContainer
      staggerDelay={0.08}
      delayChildren={0.02}
      className={cn(
        "flex flex-col gap-3",
        isCentered
          ? "mx-auto max-w-2xl items-center text-center"
          : "max-w-2xl items-start text-start",
        className,
      )}
    >
      <StaggerItem variant="blurReveal">
        <p className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#5EEAD4]">
          <span
            aria-hidden="true"
            className="h-px w-5 bg-gradient-to-r from-[#22D3EE] to-transparent"
          />
          <span>{eyebrow}</span>
        </p>
      </StaggerItem>
      <h2
        id={id}
        className="text-heading-2 font-bold tracking-tight text-foreground"
      >
        <SectionLineMask delay={0.06} className="pb-1 -mb-1">
          {title}
        </SectionLineMask>
        {highlight ? (
          <>
            {" "}
            <SectionLineMask delay={0.14} className="pb-1 -mb-1">
              <GradientText variant="primary">{highlight}</GradientText>
            </SectionLineMask>
          </>
        ) : null}
      </h2>
      {description ? (
        <Reveal variant="fadeUp" delay={0.16}>
          <p className="max-w-[65ch] text-base leading-relaxed text-muted sm:text-lg">
            {description}
          </p>
        </Reveal>
      ) : null}
    </StaggerContainer>
  );
}
