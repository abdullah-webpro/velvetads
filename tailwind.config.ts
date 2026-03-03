import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}","./components/**/*.{ts,tsx}","./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Inter'","sans-serif"],
        ui:      ["'Inter'","sans-serif"],
        mono:    ["'JetBrains Mono'","monospace"],
        cinzel:  ["'Inter'","sans-serif"],
      },
      colors: {
        brand: "#ff1f4e",
        "brand-dark": "#c4002f",
      },
    },
  },
  plugins: [],
};
export default config;
