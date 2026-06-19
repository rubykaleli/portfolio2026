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
        background: "var(--background)",
        foreground: "var(--foreground)",
        cream: "var(--cream)",
        blush: "var(--blush)",
        rose: "var(--rose)",
        deep: "var(--deep)",
        gold: "var(--gold)",
        lilac: "var(--lilac)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        sand: "var(--sand)",
        accent: "var(--accent)",
        "accent-light": "var(--accent-light)",
        "accent-warm": "var(--accent-warm)",
        "accent-hot": "var(--accent-hot)",
      },
      keyframes: {
        shimmer: {
          "100%": { transform: "translateX(100%)" }
        }
      },
      animation: {
        shimmer: "shimmer 1.5s infinite",
        "spin-slow": "spin 8s linear infinite",
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'serif'],
        mono: ['var(--font-dm-mono)', 'monospace'],
      }
    },
  },
  plugins: [],
};
export default config;
