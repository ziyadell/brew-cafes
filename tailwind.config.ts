import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#F5F0E5",
        "deep-matcha": "#344C38",
        matcha: "#78936A",
        sage: "#B5C4A5",
        espresso: "#493329",
        mocha: "#80604B",
        beige: "#E8DDCA",
      },
      fontFamily: {
        sans: ["Thmanyah Sans", "system-ui", "sans-serif"],
      },
      letterSpacing: { tightest: "-0.04em" },
      boxShadow: {
        card: "0 1px 0 rgba(73,51,41,.06), 0 12px 32px -12px rgba(73,51,41,.22)",
        lift: "0 2px 0 rgba(73,51,41,.05), 0 24px 48px -16px rgba(52,76,56,.35)",
      },
      transitionTimingFunction: { brew: "cubic-bezier(.22,1,.36,1)" },
    },
  },
  plugins: [],
} satisfies Config;
