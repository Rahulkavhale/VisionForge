import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        base: {
          950: "#080D16", // deeper than primary, page background
          900: "#0B1220", // primary
          800: "#111827", // secondary / panels
          700: "#1A2332", // borders / raised panels
          600: "#2A3647", // hairlines
        },
        accent: {
          DEFAULT: "#3B82F6",
          soft: "#60A5FA",
        },
        highlight: {
          DEFAULT: "#06B6D4",
        },
        success: {
          DEFAULT: "#10B981",
        },
        signal: {
          amber: "#F59E0B",
        },
        ink: {
          100: "#F5F7FA",
          300: "#C3CBD9",
          500: "#8590A6",
          600: "#5B6577",
        },
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(to right, rgba(148,163,184,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.06) 1px, transparent 1px)",
        "aurora":
          "radial-gradient(60% 50% at 20% 0%, rgba(59,130,246,0.25) 0%, rgba(59,130,246,0) 60%), radial-gradient(50% 40% at 85% 10%, rgba(6,182,212,0.20) 0%, rgba(6,182,212,0) 60%)",
      },
      keyframes: {
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.3" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        scan: "scan 3.2s ease-in-out infinite",
        blink: "blink 1.6s ease-in-out infinite",
        marquee: "marquee 28s linear infinite",
        "fade-up": "fade-up 0.7s ease-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;
