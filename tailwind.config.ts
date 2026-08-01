import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bestie: {
          primary: "#FF8FAB",
          secondary: "#FFD6E0",
          accent: "#FFE66D",
          bg: "#FFF8FC",
          text: "#3D3D3D",
          mint: "#B8F2E6",
          lilac: "#C8B6FF",
        },
      },
      fontFamily: {
        display: ["var(--font-poppins)", "sans-serif"],
        body: ["var(--font-nunito)", "sans-serif"],
      },
      backgroundImage: {
        "bestie-gradient":
          "linear-gradient(120deg, #FFD6E0 0%, #FFF8FC 35%, #C8B6FF 70%, #B8F2E6 100%)",
      },
      animation: {
        "gradient-shift": "gradientShift 18s ease infinite",
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        wiggle: "wiggle 1.2s ease-in-out infinite",
        "pop-in": "popIn 0.4s cubic-bezier(0.34,1.56,0.64,1) forwards",
      },
      keyframes: {
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-16px) rotate(4deg)" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        popIn: {
          "0%": { transform: "scale(0.85)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(255, 143, 171, 0.25)",
        stamp: "0 2px 8px rgba(61,61,61,0.15)",
      },
    },
  },
  plugins: [],
};
export default config;
