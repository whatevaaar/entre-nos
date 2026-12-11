import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/app/**/*.{ts,tsx}", "./src/components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          900: "#0F0D0F",
          800: "#171317",
          700: "#241E24",
          600: "#3A313A",
        },
        hueso: "#F7EFE1",
        // crema/cremaSuave/tinta usan variables para invertir en modo oscuro.
        crema: "rgb(var(--c-crema) / <alpha-value>)", // fondo app
        cremaSuave: "rgb(var(--c-crema-suave) / <alpha-value>)", // islas/paneles
        tinta: "rgb(var(--c-tinta) / <alpha-value>)", // texto principal
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        carta: "22px",
      },
      boxShadow: {
        carta:
          "0 1px 1px rgba(0,0,0,0.35), 0 10px 20px -8px rgba(0,0,0,0.55), 0 30px 50px -20px rgba(0,0,0,0.6)",
        "carta-lift":
          "0 2px 2px rgba(0,0,0,0.4), 0 20px 35px -10px rgba(0,0,0,0.6), 0 45px 70px -25px rgba(0,0,0,0.7)",
      },
      transitionTimingFunction: {
        carta: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
