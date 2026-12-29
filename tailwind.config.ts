import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        pencil: {
          50: "#eff6ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          300: "#93c5fd",
          400: "#60a5fa",
          500: "#2b5b84",
          600: "#1e40af",
          700: "#1d3557",
          800: "#162842",
          900: "#0f1c2e",
          950: "#09111d",
        },
        graphite: {
          50: "#f8fafc",
          100: "#f1f5f9",
          200: "#e2e8f0",
          300: "#cbd5e1",
          400: "#94a3b8",
          500: "#64748b",
          600: "#475569",
          700: "#334155",
          800: "#1e293b",
          900: "#0f172a",
        }
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-raleway)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "pencil-gradient": "linear-gradient(135deg, #0f1c2e 0%, #1d3557 50%, #2b5b84 100%)",
      }
    },
  },
  plugins: [],
};

export default config;
