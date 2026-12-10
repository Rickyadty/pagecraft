import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0D1B2A",
        brand: { DEFAULT: "#2F4BFF", dark: "#2339D6", soft: "#EDF0FF" },
        mist: "#F5F7FA",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(13,27,42,.04), 0 12px 32px -12px rgba(13,27,42,.14)",
        lift: "0 2px 4px rgba(13,27,42,.05), 0 24px 48px -16px rgba(13,27,42,.22)",
      },
      keyframes: {
        rise: { from: { opacity: "0", transform: "translateY(24px)" }, to: { opacity: "1", transform: "none" } },
        drift: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-8px)" } },
      },
      animation: { rise: "rise .8s cubic-bezier(.2,.7,.2,1) both", drift: "drift 6s ease-in-out infinite" },
    },
  },
  plugins: [],
};
export default config;
