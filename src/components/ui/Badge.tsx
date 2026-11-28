import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type BadgeVariant = "default" | "primary" | "secondary" | "outline";

export interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  mono?: boolean;
  className?: string;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  default: "border-border bg-surface-elevated text-muted",
  primary: "border-[#8B5CF6]/45 bg-[#8B5CF6]/15 text-[#DDD6FE]",
  secondary: "border-[#22D3EE]/40 bg-[#22D3EE]/12 text-[#A5F3FC]",
  outline: "border-border-strong bg-transparent text-foreground",
};

/**
 * Compact pill badge with flexible block-size so text never clips under zoom or spacing overrides.
 */
export function Badge({
  children,
  variant = "default",
  mono = false,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex min-h-7 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium leading-tight",
        mono && "font-mono tracking-wider",
        VARIANT_CLASSES[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
