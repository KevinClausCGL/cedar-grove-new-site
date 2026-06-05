import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cedar: {
          50: "#f4f7f5",
          100: "#e4ebe6",
          200: "#c8d6cc",
          300: "#a0b8a7",
          400: "#72947c",
          500: "#52755d",
          600: "#3f5d49",
          700: "#344b3c",
          800: "#2b3d32",
          900: "#243329",
          950: "#121c17",
        },
        forest: {
          DEFAULT: "#1e3a2f",
          light: "#2d5242",
          dark: "#152a22",
        },
        cream: {
          DEFAULT: "#faf9f6",
          muted: "#f0ede6",
        },
        bark: {
          DEFAULT: "#5c4a3a",
          light: "#8a735f",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      fontSize: {
        "display-xl": ["3.5rem", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "display-lg": ["2.75rem", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
        "display-md": ["2rem", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
      },
      borderRadius: {
        DEFAULT: "0.375rem",
        lg: "0.5rem",
        xl: "0.75rem",
      },
      boxShadow: {
        soft: "0 4px 24px -4px rgba(30, 58, 47, 0.12)",
        card: "0 8px 32px -8px rgba(30, 58, 47, 0.16)",
      },
      maxWidth: {
        content: "72rem",
      },
    },
  },
  plugins: [],
};

export default config;
