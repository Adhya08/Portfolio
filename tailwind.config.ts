import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        canvas: "var(--color-bg)",
        surface: "var(--color-surface)",
        "surface-elevated": "var(--color-surface-elevated)",
        border: "var(--color-border)",
        text: {
          primary: "var(--color-text)",
          muted: "var(--color-muted)",
          dim: "var(--color-muted)",
        },
        accent: {
          DEFAULT: "var(--color-accent)",
          wine: "var(--color-accent-2)",
        },
        hairline: "var(--color-border)",
        "hairline-strong": "var(--color-border-strong)",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        card: "24px",
        "card-lg": "32px",
      },
      boxShadow: {
        glow: "0 0 80px -20px rgba(122, 46, 77, 0.22)",
        "champagne-glow": "0 8px 32px -8px rgba(212, 181, 122, 0.16)",
        "door-open": "0 25px 50px -12px rgba(14, 11, 16, 0.85)",
      },
    },
  },
  plugins: [],
};

export default config;
