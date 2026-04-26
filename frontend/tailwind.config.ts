import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg:        "#07090D",
        surface:   "#0D1117",
        border:    "#1C2333",
        amber:     "#F0A500",
        teal:      "#00DDB3",
        muted:     "#4A5568",
        textMain:  "#E2E8F0",
        textDim:   "#8892A4",
      },
      fontFamily: {
        syne: ["var(--font-syne)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      animation: {
        "fade-up":   "fadeUp 0.6s ease forwards",
        "scan":      "scan 2s linear infinite",
        "pulse-glow":"pulseGlow 2s ease-in-out infinite",
        "shimmer":   "shimmer 1.8s ease-in-out infinite",
        "float":     "float 6s ease-in-out infinite",
        "blink":     "blink 1s step-end infinite",
      },
      keyframes: {
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scan: {
          "0%":   { top: "0%" },
          "100%": { top: "100%" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 8px rgba(240,165,0,0.3)" },
          "50%":      { boxShadow: "0 0 24px rgba(240,165,0,0.7)" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-12px)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%":      { opacity: "0" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
