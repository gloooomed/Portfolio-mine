import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        mono: ['"JetBrains Mono"', "monospace"],
      },
      colors: {
        surface: {
          DEFAULT: "#0a0a0a",
          raised: "#111111",
          subtle: "#141414",
        },
        text: {
          primary: "#e5e5e5",
          muted: "#737373",
          dim: "#525252",
        },
        border: {
          DEFAULT: "#262626",
          hover: "#404040",
          active: "#e5e5e5",
        },
        accent: {
          green: "#22c55e",
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
