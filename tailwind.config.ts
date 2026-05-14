import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        oudex: {
          blue: "#071f49",
          navy: "#041126",
          gold: "#f7bd36",
          red: "#c8212c",
          cream: "#fff8e8",
          ink: "#08111f",
        },
      },
      boxShadow: {
        glow: "0 24px 80px rgba(247, 189, 54, 0.22)",
        blueglass: "0 28px 90px rgba(3, 18, 47, 0.38)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
