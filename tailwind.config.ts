import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sky: {
          50: "#EBF5FB",
          100: "#D6EAF8",
          200: "#AED6F1",
          300: "#85C1E9",
          400: "#5DADE2",
          500: "#42A5F5",
          600: "#2196F3",
          700: "#1976D2",
          800: "#1565C0",
          900: "#0D47A1",
        },
        earth: {
          50: "#FAF6F0",
          100: "#F5F0E8",
          200: "#EDE0CC",
          300: "#D4B896",
          400: "#C4A265",
          500: "#A67C52",
          600: "#8B6914",
          700: "#6D5310",
          800: "#4E3C0C",
          900: "#2E2307",
        },
        forest: {
          50: "#F1F8E9",
          100: "#DCEDC8",
          200: "#C5E1A5",
          300: "#AED581",
          400: "#9CCC65",
          500: "#66BB6A",
          600: "#43A047",
          700: "#388E3C",
          800: "#2E7D32",
          900: "#1B5E20",
        },
        warrior: {
          blue: "#42A5F5",
          earth: "#C4A265",
          green: "#66BB6A",
          cream: "#F5F0E8",
          dark: "#2C3E50",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-outfit)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(135deg, #EBF5FB 0%, #F5F0E8 50%, #F1F8E9 100%)",
        "card-gradient":
          "linear-gradient(180deg, rgba(235,245,251,0.8) 0%, rgba(245,240,232,0.8) 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
