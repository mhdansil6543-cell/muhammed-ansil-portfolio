import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface BaseButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  className?: string;
}

type ActionButtonProps = BaseButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type LinkButtonProps = BaseButtonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type ButtonProps = ActionButtonProps | LinkButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "border border-[#8B5CF6]/65 bg-primary-emphasis text-white shadow-[0_0_24px_rgb(139_92_246_/_0.25)] hover:bg-[#6D28D9] hover:border-[#A78BFA]/70",
  secondary:
    "border border-[#22D3EE]/70 bg-secondary text-background font-semibold hover:bg-[#06B6D4]",
  outline:
    "border border-border-strong bg-surface/90 text-foreground hover:border-[#8B5CF6]/60 hover:bg-surface-elevated",
  ghost:
    "border border-transparent bg-transparent text-muted hover:bg-surface-elevated hover:text-foreground",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-10 px-4 py-2 text-sm gap-2",
  md: "min-h-11 px-5 py-2.5 text-sm sm:text-base gap-2",
  lg: "min-h-12 px-6 py-3 text-base gap-2.5",
};

const BASE_CLASSES =
  "inline-flex items-center justify-center rounded-xl font-medium transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 select-none disabled:pointer-events-none disabled:opacity-50";

/**
 * Reusable accessible Button component supporting both native `<button>` actions
 * and semantic `<a>` navigation links with >= 44px touch targets on primary sizes.
 */
export function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    leftIcon,
    rightIcon,
    className,
    ...rest
  } = props;

  const classes = cn(
    BASE_CLASSES,
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  );

  const content = (
    <>
      {leftIcon ? (
        <span aria-hidden="true" className="shrink-0 inline-flex items-center">
          {leftIcon}
        </span>
      ) : null}
      <span>{children}</span>
      {rightIcon ? (
        <span aria-hidden="true" className="shrink-0 inline-flex items-center">
          {rightIcon}
        </span>
      ) : null}
    </>
  );

  if (typeof props.href === "string") {
    const { href, target, rel, ...anchorRest } = rest as AnchorHTMLAttributes<HTMLAnchorElement> & {
      href: string;
    };
    const isExternal = href.startsWith("http://") || href.startsWith("https://");
    const safeRel = isExternal ? rel ?? "noopener noreferrer" : rel;

    return (
      <a
        href={href}
        target={isExternal ? target ?? "_blank" : target}
        rel={safeRel}
        className={classes}
        {...anchorRest}
      >
        {content}
      </a>
    );
  }

  const { type = "button", ...buttonRest } =
    rest as ButtonHTMLAttributes<HTMLButtonElement>;

  return (
    <button type={type} className={classes} {...buttonRest}>
      {content}
    </button>
  );
}
