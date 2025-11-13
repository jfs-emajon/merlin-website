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
        merlin: {
          dark: "#0A0F1C",
          darker: "#050A14",
          teal: "#4DD0E1",
          cyan: "#00BCD4",
          blue: "#1E3A5F",
          gold: "#FFD700",
          amber: "#FFC107",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Inter", "system-ui", "sans-serif"],
      },
      animation: {
        "glow": "glow 2s ease-in-out infinite alternate",
        "float": "float 3s ease-in-out infinite",
        "pulse-slow": "pulse 3s ease-in-out infinite",
      },
      keyframes: {
        glow: {
          "from": { textShadow: "0 0 10px #4DD0E1, 0 0 20px #4DD0E1" },
          "to": { textShadow: "0 0 20px #4DD0E1, 0 0 30px #4DD0E1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;