import type { Config } from "tailwindcss";

/**
 * Evin design tokens. Colours come from the official logo (blue, red, orange) set on warm paper.
 * The legacy token names (blue, navy, orange, tint, line, ink, muted, soft, amber) are kept
 * because the portal screens use them directly.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        evin: {
          blue: "#0B4F9C",
          deep: "#0A3A75",
          navy: "#0C1F3D",
          red: "#C8323A",
          orange: "#E2962F",
          amber: "#8A5300",
          paper: "#F8F6F1",
          stone: "#EFEBE3",
          tint: "#F3F1EB",
          tint2: "#E9EEF6",
          line: "#DCD6CA",
          ink: "#13203A",
          muted: "#434D63",
          soft: "#5D6679",
        },
      },
      fontFamily: {
        display: ["var(--font-heading)", "Arial", "sans-serif"],
        sans: ["var(--font-body)", "Arial", "sans-serif"],
        condensed: ["var(--font-condensed)", "Arial Narrow", "sans-serif"],
      },
      maxWidth: { site: "1320px" },
    },
  },
  plugins: [],
};
export default config;
