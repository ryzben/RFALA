import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#071426",
        midnight: "#0b1726",
        ocean: "#102c3b",
        emerald: "#2fb284",
        mint: "#72dfbd",
        gold: "#d7a847",
        sky: "#6dc8ff",
        "studio-ink": "#0e1a2b",
        // Home page redesign; keep in step with the @theme block in app/globals.css.
        "rf-ink": "#0b1220",
        "rf-deep": "#0f1726",
        "rf-panel": "#121a2a",
        "rf-line": "#243047",
        "rf-rule": "#1e2738",
        "rf-ivory": "#f7f5f0",
        "rf-sand": "#e4dfd3",
        "rf-muted": "#c7ccd6",
        "rf-subtle": "#8a93a3",
        "rf-slate": "#4a5263",
        "rf-gold": "#c9a45c",
        "rf-gold-light": "#e2c285",
        "rf-gold-deep": "#8a6a20"
      },
      fontFamily: {
        times: ['"Times New Roman"', "var(--font-tinos)", "Times", "serif"]
      },
      boxShadow: {
        glow: "0 0 60px rgba(47, 178, 132, 0.25)",
        soft: "0 24px 80px rgba(7, 20, 38, 0.16)"
      }
    }
  },
  plugins: []
};

export default config;
