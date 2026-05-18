import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      boxShadow: {
        glow: "0 20px 60px -20px rgba(15, 23, 42, 0.45)",
      },
      backgroundImage: {
        "hero-radial":
          "radial-gradient(circle at top left, rgba(14, 165, 233, 0.22), transparent 34%), radial-gradient(circle at right center, rgba(244, 114, 182, 0.14), transparent 24%), linear-gradient(135deg, rgba(248, 250, 252, 1), rgba(226, 232, 240, 1))",
      },
    },
  },
  plugins: [],
};

export default config;
