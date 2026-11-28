import { ArrowUpRight, Globe, Mail } from "lucide-react";
import { StaggerContainer, StaggerItem } from "@/components/animations";
import { cn } from "@/lib/cn";
import type { SocialLink, SocialPlatform } from "@/types/portfolio";

export interface SocialLinksProps {
  links: SocialLink[];
  showLabels?: boolean;
  variant?: "pill" | "minimal";
  orientation?: "horizontal" | "vertical";
  immediate?: boolean;
  className?: string;
}

function PlatformIcon({ platform }: { platform: SocialPlatform }) {
  switch (platform) {
    case "github":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-4 shrink-0 fill-current"
        >
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-4 shrink-0 fill-current"
        >
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      );
    case "email":
      return <Mail aria-hidden="true" className="size-4 shrink-0" />;
    case "website":
      return <Globe aria-hidden="true" className="size-4 shrink-0" />;
  }
}

/**
 * Renders verified social/contact links or transparent Phase 1 pending-verification slots
 * without inventing broken or placeholder profile URLs.
 */
export function SocialLinks({
  links,
  showLabels = true,
  variant = "pill",
  orientation = "horizontal",
  immediate = false,
  className,
}: SocialLinksProps) {
  const isVertical = orientation === "vertical";
  const isMinimal = variant === "minimal";

  return (
    <StaggerContainer
      as="ul"
      staggerDelay={0.07}
      delayChildren={0.05}
      immediate={immediate}
      className={cn(
        "flex flex-wrap items-center gap-3",
        isVertical && "flex-row md:flex-col md:items-start md:gap-2",
        className,
      )}
    >
      {links.map((item) => {
        const isVerified = item.status === "verified" && Boolean(item.href);

        if (isVerified && item.href) {
          const isExternal = item.href.startsWith("http");
          return (
            <StaggerItem as="li" variant="fadeUp" key={item.id}>
              <a
                href={item.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                aria-label={`${item.label}${item.handle ? `: ${item.handle}` : ""}`}
                className={cn(
                  "inline-flex items-center justify-center transition-all",
                  isMinimal
                    ? "size-10 rounded-lg text-foreground/85 hover:-translate-y-0.5 hover:text-secondary"
                    : "min-h-11 min-w-11 gap-2 rounded-xl border border-border-strong bg-surface px-4 py-2 text-sm font-medium text-foreground hover:-translate-y-0.5 hover:border-[#8B5CF6]/65 hover:bg-surface-elevated",
                )}
              >
                <PlatformIcon platform={item.platform} />
                {showLabels && !isMinimal ? <span>{item.label}</span> : null}
                {isExternal && !isMinimal ? (
                  <ArrowUpRight aria-hidden="true" className="size-3.5 text-muted" />
                ) : null}
              </a>
            </StaggerItem>
          );
        }

        if (isMinimal) {
          return (
            <StaggerItem as="li" variant="fadeUp" key={item.id}>
              <span
                role="img"
                aria-label={`${item.label} profile link pending verification`}
                title={`${item.label} URL pending verification`}
                className="inline-flex size-10 items-center justify-center rounded-lg text-muted/55 transition-colors hover:text-muted"
              >
                <PlatformIcon platform={item.platform} />
              </span>
            </StaggerItem>
          );
        }

        return (
          <StaggerItem as="li" variant="fadeUp" key={item.id}>
            <span
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-dashed border-border bg-surface/55 px-4 py-2 text-sm text-muted"
              title={`${item.label} URL pending verification`}
            >
              <PlatformIcon platform={item.platform} />
              <span>{item.label}</span>
              <span className="font-mono text-[0.6875rem] uppercase tracking-wider text-secondary/90">
                Pending
              </span>
            </span>
          </StaggerItem>
        );
      })}
    </StaggerContainer>
  );
}
