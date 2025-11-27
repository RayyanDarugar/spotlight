import type { Config } from "tailwindcss";

const config = {
  content: ["./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f6f6f4",
          100: "#eeede6",
          200: "#dcd7c4",
          300: "#c5b78f",
          400: "#b39c68",
          500: "#9a7c3a",
          600: "#876732",
          700: "#6f5129",
          800: "#5c4424",
          900: "#3c2d18",
        },
        ink: {
          50: "#f7f7f8",
          100: "#e6e7eb",
          200: "#cfd2db",
          300: "#a7adbc",
          400: "#7c8596",
          500: "#5b667b",
          600: "#414b5b",
          700: "#323a47",
          800: "#232935",
          900: "#131824",
        },
      },
      maxWidth: {
        prose: "70ch",
      },
      boxShadow: {
        card: "0 10px 40px -32px rgba(0, 0, 0, 0.6)",
      },
    },
  },
  plugins: [],
} satisfies Config;

export default config;

