import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "bg-base": "#0A0A0B",
        "bg-1": "#141416",
        "bg-2": "#1A1A1E",
        "bg-3": "#232328",
        border: "#2C2C2E",
        "border-strong": "#3A3A40",
        accent: "#00E5A0",
        "accent-dim": "#00B380",
        "accent-2": "#00B8D4",
        "text-1": "#F5F5F7",
        "text-2": "#8E8E93",
        "text-3": "#5A5A60",
        warn: "#F0A020",
        danger: "#FF453A",
        // Kas grubu renkleri
        "mg-chest": "#FF6B6B",
        "mg-back": "#4ECDC4",
        "mg-shoulder": "#FFD93D",
        "mg-leg": "#A78BFA",
        "mg-arm": "#FB923C",
        "mg-core": "#60A5FA",
        "mg-cardio": "#F472B6",
        "mg-full": "#00E5A0",
      },
      fontFamily: {
        display: ["Space Grotesk", "ui-sans-serif", "system-ui", "sans-serif"],
        body: ["Manrope", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      borderRadius: {
        sm: "6px",
        DEFAULT: "12px",
        lg: "20px",
        pill: "999px",
      },
      keyframes: {
        pageIn: {
          from: { opacity: "0", transform: "translateY(12px) scale(0.995)" },
          to: { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        slideInR: {
          from: { opacity: "0", transform: "translateX(40px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        slideInL: {
          from: { opacity: "0", transform: "translateX(-40px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        reveal: {
          from: { opacity: "0", transform: "translateY(28px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0", transform: "scale(0.95)" },
          "50%": { opacity: "0.45", transform: "scale(1.05)" },
        },
        meshDrift: {
          from: { transform: "translate(0, 0)" },
          to: { transform: "translate(64px, 64px)" },
        },
        spin: {
          to: { transform: "rotate(360deg)" },
        },
        barRise: {
          from: { transform: "scaleY(0)", opacity: "0" },
          to: { transform: "scaleY(1)", opacity: "1" },
        },
      },
      animation: {
        pageIn: "pageIn 460ms cubic-bezier(0.4,0,0.2,1) both",
        slideInR: "slideInR 380ms cubic-bezier(0.4,0,0.2,1) both",
        slideInL: "slideInL 380ms cubic-bezier(0.4,0,0.2,1) both",
        reveal: "reveal 800ms cubic-bezier(0.4,0,0.2,1) both",
        pulseGlow: "pulseGlow 2.6s ease-in-out infinite",
        meshDrift: "meshDrift 22s linear infinite",
        spinSlow: "spin 20s linear infinite",
        barRise: "barRise 900ms cubic-bezier(0.4,0,0.2,1) both",
      },
    },
  },
  plugins: [],
};

export default config;
