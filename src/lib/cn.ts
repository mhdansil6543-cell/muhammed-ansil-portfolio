type ClassValue = string | false | null | undefined;

/**
 * Combines conditional CSS class names into a single normalized string.
 */
export function cn(...inputs: ClassValue[]): string {
  return inputs.filter((value): value is string => Boolean(value && value.trim())).join(" ");
}
