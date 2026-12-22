import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        crimson: {
          header: "#A0282C", // Deep Crimson / Maroon
          primary: "#B8282E", // Crimson Red with white text
          hover: "#9E2025",
          dark: "#841C20",
          light: "#FDF2F2",
          subtle: "#FCECE9", // Pale Warm Peach / Blush
        },
        cream: {
          bg: "#FAF8F5", // Page Background Off-White / Light Cream tint
          surface: "#FFFFFF", // Card & Container Backgrounds Pure White
          subtle: "#F5F1EB",
          border: "#EDE8E1",
        },
        sage: {
          bg: "#E7F5ED", // Soft Sage Green (Open / Met)
          text: "#156536",
          border: "#C3E6D1",
        },
        gold: {
          bg: "#FAF3D8", // Muted Gold (Yet to open / Gap)
          text: "#854D0E",
          border: "#F5E6AC",
        },
        blush: {
          bg: "#FCECE9", // Background Accent / Soft Pill Tags
          text: "#A0282C",
          border: "#F7D2CC",
        },
        charcoal: {
          DEFAULT: "#1F2937", // Text Dark Charcoal / Off-Black
          900: "#111827",
          700: "#374151",
          500: "#6B7280",
          400: "#9CA3AF",
          300: "#D1D5DB",
        },
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
      boxShadow: {
        card: "0 2px 12px -2px rgba(160, 40, 44, 0.05), 0 1px 3px 0 rgba(0, 0, 0, 0.04)",
        "card-hover": "0 10px 25px -4px rgba(160, 40, 44, 0.08), 0 4px 6px -2px rgba(0, 0, 0, 0.03)",
        modal: "0 20px 40px -10px rgba(160, 40, 44, 0.12), 0 10px 20px -5px rgba(0, 0, 0, 0.05)",
        crimson: "0 4px 14px 0 rgba(184, 40, 46, 0.28)",
      },
    },
  },
  plugins: [],
};
export default config;
