import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#111827",
        clay: "#B86B4B",
        mint: "#2A9D8F",
        linen: "#F7F2EA"
      },
      boxShadow: {
        soft: "0 20px 70px rgba(17,24,39,0.12)"
      }
    }
  },
  plugins: []
};

export default config;
