import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Replica brand (from Figma screenshots): indigo-blue -> teal gradient
        indigo: { brand: "#2B2E83" },
        royal: { brand: "#2B4C9B" },
        teal: { brand: "#159B9B", light: "#1CB4B0" },
        brand: {
          DEFAULT: "#2B4C9B",
          deep: "#2B2E83",
          teal: "#159B9B",
        },
        ink: {
          DEFAULT: "#1A1A1A",
          80: "#4B5563",
          60: "#6B7280",
          40: "#9CA3AF",
        },
        warn: "#F2C14E",
        critical: { DEFAULT: "#FF4D4F", 10: "#FEF6F6" },
      },
      fontFamily: {
        display: ["var(--font-sora)", "ui-sans-serif", "system-ui", "sans-serif"],
        body: ["var(--font-jakarta)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        // The signature full-app gradient
        "app-gradient": "linear-gradient(130deg, #2B2E83 0%, #27509B 46%, #159B9B 100%)",
        "btn-gradient": "linear-gradient(90deg, #17A6A6 0%, #2E4FA2 100%)",
        "btn-gradient-r": "linear-gradient(90deg, #2E4FA2 0%, #17A6A6 100%)",
      },
      boxShadow: {
        soft: "0 10px 40px rgba(0,0,0,0.12)",
        glass: "0 8px 32px rgba(0,0,0,0.18)",
        card: "0 12px 40px rgba(8,20,60,0.18)",
      },
      borderRadius: { xl2: "20px", xl3: "28px" },
      keyframes: {
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-10px)" } },
        shimmer: { "100%": { transform: "translateX(100%)" } },
      },
      animation: { float: "float 6s ease-in-out infinite", shimmer: "shimmer 1.6s infinite" },
    },
  },
  plugins: [],
};
export default config;
