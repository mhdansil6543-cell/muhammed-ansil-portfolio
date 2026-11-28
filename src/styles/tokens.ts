/**
 * Centralized TypeScript design tokens for Muhammed Ansil M's 3D Personal Portfolio.
 * Mirrors the CSS custom properties defined in `src/app/globals.css`.
 */

export const COLORS = {
  background: "#08090D",
  surface: "#10131C",
  surfaceElevated: "#161A26",
  primary: "#8B5CF6",
  primaryEmphasis: "#7C3AED",
  secondary: "#22D3EE",
  textPrimary: "#FFFFFF",
  textSecondary: "#A1A1AA",
  border: "#27272A",
  borderStrong: "#3F3F46",
} as const;

export const TYPOGRAPHY = {
  fontSans: "var(--font-inter), ui-sans-serif, system-ui, sans-serif",
  fontDisplay: "var(--font-space-grotesk), ui-sans-serif, system-ui, sans-serif",
  fontMono: "var(--font-jetbrains-mono), ui-monospace, SFMono-Regular, monospace",
} as const;

export const LAYOUT = {
  headerHeightRem: 4.5,
  containerWidths: {
    sm: "48rem",
    md: "64rem",
    lg: "75rem",
    xl: "84rem",
  },
  breakpointsPx: {
    xs: 320,
    sm: 375,
    smWide: 480,
    md: 768,
    lg: 1024,
    xl: 1440,
    xxl: 1920,
  },
} as const;

export const RADII = {
  sm: "0.5rem",
  md: "0.75rem",
  lg: "1rem",
  xl: "1.25rem",
  pill: "9999px",
} as const;

export const DESIGN_TOKENS = {
  colors: COLORS,
  typography: TYPOGRAPHY,
  layout: LAYOUT,
  radii: RADII,
} as const;
