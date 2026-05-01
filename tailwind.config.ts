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
        navy: {
          50: "#eef3fb",
          100: "#d6e1f3",
          200: "#aec3e8",
          300: "#7e9ed7",
          400: "#4f78c2",
          500: "#2f5aa6",
          600: "#244888",
          700: "#1c3a6e",
          800: "#152a52",
          900: "#0c1f3d",
          950: "#081429",
        },
        accent: {
          DEFAULT: "#F97316",
          50: "#FFF4EC",
          100: "#FFE3CF",
          200: "#FFC79E",
          300: "#FFA86A",
          400: "#FB8C3F",
          500: "#F97316",
          600: "#D85F0B",
          700: "#A8480A",
          800: "#7A340A",
          900: "#4F2308",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -10px rgba(8, 20, 41, 0.25)",
      },
      backgroundImage: {
        "navy-gradient":
          "linear-gradient(135deg, #081429 0%, #0c1f3d 50%, #152a52 100%)",
        "grid-pattern":
          "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
export default config;
