import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        mono: ['"JetBrains Mono"', "monospace"],
      },
      colors: {
        surface: {
          DEFAULT: "rgb(var(--surface) / <alpha-value>)",
          raised: "rgb(var(--surface-raised) / <alpha-value>)",
          subtle: "rgb(var(--surface-subtle) / <alpha-value>)",
        },
        text: {
          primary: "rgb(var(--text-primary) / <alpha-value>)",
          muted: "rgb(var(--text-muted) / <alpha-value>)",
          dim: "rgb(var(--text-dim) / <alpha-value>)",
        },
        border: {
          DEFAULT: "rgb(var(--border) / <alpha-value>)",
          hover: "rgb(var(--border-hover) / <alpha-value>)",
          active: "rgb(var(--border-active) / <alpha-value>)",
        },
        accent: {
          green: "rgb(var(--accent-green) / <alpha-value>)",
          amber: "rgb(var(--accent-amber) / <alpha-value>)",
          sky: "rgb(var(--accent-sky) / <alpha-value>)",
        },
        "term-surface": {
          DEFAULT: "rgb(var(--term-surface) / <alpha-value>)",
          raised: "rgb(var(--term-surface-raised) / <alpha-value>)",
          subtle: "rgb(var(--term-surface-subtle) / <alpha-value>)",
        },
        "term-text": {
          primary: "rgb(var(--term-text-primary) / <alpha-value>)",
          muted: "rgb(var(--term-text-muted) / <alpha-value>)",
          dim: "rgb(var(--term-text-dim) / <alpha-value>)",
        },
        "term-border": {
          DEFAULT: "rgb(var(--term-border) / <alpha-value>)",
          hover: "rgb(var(--term-border-hover) / <alpha-value>)",
        },
        "term-accent": {
          green: "rgb(var(--term-accent-green) / <alpha-value>)",
          amber: "rgb(var(--term-accent-amber) / <alpha-value>)",
          sky: "rgb(var(--term-accent-sky) / <alpha-value>)",
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
