import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#05060A",
        ink: "#0A0C14",
        surface: "#0F1220",
        line: "rgba(245,246,250,0.08)",
        glass: "rgba(255,255,255,0.04)",
        text: {
          DEFAULT: "#F5F6FA",
          muted: "#9096AA",
          faint: "#5B6178",
        },
        aurora: {
          violet: "#6E5BFF",
          cyan: "#35E6C8",
          pink: "#FF5CA8",
          amber: "#FFB86B",
        },
        light: {
          bg: "#F7F7FB",
          surface: "#FFFFFF",
          text: "#0A0C14",
          muted: "#5B6178",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "aurora-radial":
          "radial-gradient(60% 60% at 20% 20%, rgba(110,91,255,0.35) 0%, rgba(110,91,255,0) 60%), radial-gradient(50% 50% at 80% 30%, rgba(53,230,200,0.25) 0%, rgba(53,230,200,0) 60%), radial-gradient(45% 45% at 50% 90%, rgba(255,92,168,0.18) 0%, rgba(255,92,168,0) 60%)",
      },
      keyframes: {
        drift: {
          "0%, 100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(2%, -3%, 0) scale(1.05)" },
        },
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        drift: "drift 18s ease-in-out infinite",
        blink: "blink 1s step-end infinite",
        "fade-up": "fade-up 0.7s cubic-bezier(0.16,1,0.3,1) forwards",
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
