import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        ink: "#101820",
        porcelain: "#f7f4ee",
        ember: "#ef233c",
        tide: "#ff4d5a",
        moss: "#6b8f47",
        wine: "#b11226",
      },
      boxShadow: {
        lift: "0 18px 55px rgba(16, 24, 32, 0.14)",
      },
    },
  },
  plugins: [],
} satisfies Config;
