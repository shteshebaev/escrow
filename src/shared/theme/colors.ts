// Strongly-typed tokens for use inside React code. Keep in sync with colors.js.
export const colors = {
  brand: {
    DEFAULT: "#0854E5",
    dark: "#2957A5",
    light: "#00B0F0",
    tint: "#F0F5FF",
    border: "#ADC6FF",
  },
  ink: {
    900: "#222222",
    600: "#64748B",
    500: "#9F9F9F",
    300: "#CBD5E1",
  },
  surface: {
    DEFAULT: "#FFFFFF",
    muted: "#F8F8F8",
    line: "#DEE5ED",
  },
  success: { DEFAULT: "#00C8B3", soft: "#E6FAF6" },
  danger: { DEFAULT: "#FF383C", soft: "#FEECEE" },
  warning: { DEFAULT: "#F97316", soft: "#FFF7ED" },
} as const;

export type AppColors = typeof colors;
