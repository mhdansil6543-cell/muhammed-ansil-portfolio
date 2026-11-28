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
 * Consistent section title block combining a monospace eyebrow label,
 * a Space Grotesk heading, optional gradient highlight, and constrained summary copy.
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
    <div
      className={cn(
        "flex flex-col gap-3",
        isCentered ? "items-center text-center mx-auto max-w-2xl" : "items-start text-start max-w-2xl",
        className,
      )}
    >
      <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-secondary">
        {eyebrow}
      </p>
      <h2 id={id} className="text-heading-2 font-bold tracking-tight text-foreground">
        {title}
        {highlight ? (
          <>
            {" "}
            <GradientText variant="accent">{highlight}</GradientText>
          </>
        ) : null}
      </h2>
      {description ? (
        <p className="max-w-[65ch] text-base text-muted sm:text-lg leading-relaxed">
          {description}
        </p>
      ) : null}
    </div>
  );
}
