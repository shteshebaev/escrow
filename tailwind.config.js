import { colors } from "./src/shared/theme/colors.js";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors,
      fontFamily: {
        sans: ["Geologica", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 3px -1px rgba(12,12,13,0.05), 0 4px 16px -2px rgba(12,12,13,0.08)",
        "card-hover":
          "0 4px 12px -2px rgba(50,94,205,0.08), 0 12px 40px -4px rgba(89,89,89,0.12)",
      },
      borderRadius: {
        pill: "9999px",
      },
      maxWidth: {
        content: "1578px",
      },
    },
  },
  plugins: [],
};
