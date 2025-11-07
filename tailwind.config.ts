import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-geist-sans)", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      colors: {
        "brand-primary": "#8B5CF6",
        "brand-secondary": "#EC4899",
        "brand-dark": "#0F172A",
        "brand-light": "#F8FAFC",
      },
      backgroundImage: {
        "noise-light":
          "radial-gradient(circle at 25% 25%, rgba(255,255,255,0.25), transparent 60%), radial-gradient(circle at 75% 25%, rgba(226,232,240,0.35), transparent 55%), radial-gradient(circle at 50% 75%, rgba(148,163,184,0.35), transparent 60%)",
      },
      boxShadow: {
        glow: "0 0 40px rgba(139, 92, 246, 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
