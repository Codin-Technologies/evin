import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { evin: { blue: "#1F4F9E", navy: "#14284B", orange: "#F4A64B", tint: "#F4F7FC", tint2: "#EAF0FA", line: "#DDE3EE", ink: "#1C2A44", muted: "#3D4B66", soft: "#5A6A86", amber: "#8A5A00" } },
    fontFamily: { display: ["Poppins", "Arial", "sans-serif"], sans: ["Inter", "Arial", "sans-serif"] },
  } },
  plugins: [],
};
export default config;
