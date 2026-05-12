import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#fbf7ef",
        champagne: "#d8b56d",
        charcoal: "#252121",
        blush: "#f4dfe0",
        pearl: "#fffdfa",
        taupe: "#756b61",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        luxury: "0 24px 80px rgba(37, 33, 33, 0.12)",
        glow: "0 18px 70px rgba(216, 181, 109, 0.24)",
      },
      backgroundImage: {
        "gold-radial":
          "radial-gradient(circle at top left, rgba(216, 181, 109, 0.28), transparent 34%), radial-gradient(circle at bottom right, rgba(244, 223, 224, 0.34), transparent 30%)",
      },
    },
  },
  plugins: [],
};

export default config;
