import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: {
            light: "#E8775A",
            DEFAULT: "#D85330",
            dark: "#A53A1D",
          },
          teal: {
            light: "#2C5D59",
            DEFAULT: "#1A4340",
            dark: "#0D2C2A",
          },
          sand: {
            light: "#FAF7F2",
            DEFAULT: "#F3ECE0",
            dark: "#E3D5BE",
          },
          earth: {
            DEFAULT: "#8C5638",
            dark: "#5E3821",
          },
          gold: {
            light: "#ECD39B",
            DEFAULT: "#E2B65C",
            dark: "#BFA04C",
          },
          dark: "#0D2C2A",
        },
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Playfair Display", "serif"],
      },
      borderRadius: {
        'large': '1.25rem',
      }
    },
  },
  plugins: [],
};
export default config;
