import type { Config } from "tailwindcss";

/**
 * heritage register — design tokens.
 * Earthy neutrals with product-pulled accents used sparingly.
 * Fonts are wired via CSS variables set by next/font in app/layout.tsx.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#F7F3EC", // page base
        sand: "#EFE7D8", // raised panels
        jute: "#C8A97E", // natural tan
        clay: "#A8855D", // deeper jute
        ink: "#2A2520", // primary text
        "ink-soft": "#5C544A", // muted body text
        terracotta: "#C26B4A", // accent (use sparingly)
        indigo: "#3B4A6B", // accent (use sparingly)
      },
      fontFamily: {
        // Display serif (Fraunces) and clean humanist sans (Hanken Grotesk).
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        // Fluid scale — clamps keep type graceful from mobile to wide screens.
        hero: ["clamp(3rem, 8vw, 7rem)", { lineHeight: "0.98", letterSpacing: "-0.02em" }],
        h2: ["clamp(2rem, 4vw, 3.25rem)", { lineHeight: "1.06", letterSpacing: "-0.015em" }],
        eyebrow: ["0.78rem", { lineHeight: "1", letterSpacing: "0.18em" }],
      },
      maxWidth: {
        content: "1280px",
        prose: "44rem",
      },
      borderRadius: {
        soft: "1.25rem",
      },
      boxShadow: {
        // Warm, low, diffuse — never a hard drop shadow.
        soft: "0 20px 50px -20px rgba(42, 37, 32, 0.18)",
        lift: "0 30px 70px -28px rgba(42, 37, 32, 0.28)",
      },
      spacing: {
        section: "clamp(5rem, 10vw, 9rem)",
      },
      transitionTimingFunction: {
        gentle: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
