import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bloom: "#EF3D8B",
        "bloom-dark": "#D12474",
        cream: "#FFFEF3",
        butter: "#FFE26F",
        mist: "#E0E8FA",
        sky: "#61D0F0",
        mint: "#E8F7D0",
        leaf: "#B5ED79",
        ink: "#2B1B26",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(97, 208, 240, 0.45)",
      },
    },
  },
  plugins: [],
};
export default config;
