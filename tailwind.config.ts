import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#0A0A0A", 2: "#141414" },
        paper: "#F5F5F5",
        mute: "#888888",
        line: "#292929",
      },
      fontFamily: {
        sans: ["Inter", "Helvetica Neue", "Arial", "sans-serif"],
        display: ["Inter Tight", "Inter", "Helvetica Neue", "Arial", "sans-serif"],
      },
      maxWidth: { site: "1680px" },
      keyframes: {
        scrollline: { "0%": { transform: "translateY(-100%)" }, "100%": { transform: "translateY(200%)" } },
      },
      animation: { scrollline: "scrollline 2.2s cubic-bezier(0.65,0,0.35,1) infinite" },
    },
  },
  plugins: [],
} satisfies Config;
