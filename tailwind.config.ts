import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B0E14",
        surface: "#131822",
        raised: "#1A2130",
        line: "#242D3D",
        fg: "#E9EEF6",
        muted: "#8C97AA",
        accent: "rgb(var(--accent) / <alpha-value>)",
        good: "#3DDC97",
        bad: "#FF6B6B",
      },
      fontFamily: {
        mono: ["ui-monospace", "SFMono-Regular", "JetBrains Mono", "Menlo", "Consolas", "monospace"],
        sans: ["-apple-system", "BlinkMacSystemFont", "Segoe UI", "Inter", "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;