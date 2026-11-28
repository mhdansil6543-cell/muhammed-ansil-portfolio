import { cn } from "@/lib/cn";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/animations";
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
 * Consistent section title block combining a blurred eyebrow reveal,
 * upward clip heading entrance, and faded summary copy.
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
        <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-secondary">
          {eyebrow}
        </p>
      </StaggerItem>
      <Reveal variant="clipUpReveal" delay={0.06}>
        <h2
          id={id}
          className="text-heading-2 font-bold tracking-tight text-foreground"
        >
          {title}
          {highlight ? (
            <>
              {" "}
              <GradientText variant="accent">{highlight}</GradientText>
            </>
          ) : null}
        </h2>
      </Reveal>
      {description ? (
        <StaggerItem variant="fadeUp">
          <p className="max-w-[65ch] text-base leading-relaxed text-muted sm:text-lg">
            {description}
          </p>
        </StaggerItem>
      ) : null}
    </StaggerContainer>
  );
}
