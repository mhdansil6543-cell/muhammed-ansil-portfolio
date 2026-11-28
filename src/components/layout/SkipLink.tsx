export interface SkipLinkProps {
  targetId?: string;
  label?: string;
}

/**
 * Keyboard-accessible skip link placed before header navigation to jump straight to main content.
 */
export function SkipLink({
  targetId = "main-content",
  label = "Skip to main content",
}: SkipLinkProps) {
  return (
    <a href={`#${targetId}`} className="skip-link">
      {label}
    </a>
  );
}
