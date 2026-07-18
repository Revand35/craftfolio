/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--color-bg) / <alpha-value>)",
        "bg-alt": "rgb(var(--color-bg-alt) / <alpha-value>)",
        surface: "rgb(var(--color-surface) / <alpha-value>)",
        "surface-hover": "rgb(var(--color-surface-hover) / <alpha-value>)",
        primary: "rgb(var(--color-primary) / <alpha-value>)",
        secondary: "rgb(var(--color-secondary) / <alpha-value>)",
        ink: "rgb(var(--color-text) / <alpha-value>)",
        muted: "rgb(var(--color-muted) / <alpha-value>)",
        border: "rgb(var(--color-border) / <alpha-value>)",
        grass: "rgb(var(--color-grass) / <alpha-value>)",
        dirt: "rgb(var(--color-dirt) / <alpha-value>)",
        stone: "rgb(var(--color-stone) / <alpha-value>)",
        sky: "rgb(var(--color-sky) / <alpha-value>)",
        sun: "rgb(var(--color-sun) / <alpha-value>)",
      },
      fontFamily: {
        display: ["'Press Start 2P'", "cursive"],
        body: ["'VT323'", "monospace"],
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "glow-pulse": {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "1" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "bob": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "glow-pulse": "glow-pulse 4s ease-in-out infinite",
        "fade-up": "fade-up 0.8s ease forwards",
        marquee: "marquee 24s linear infinite",
        bob: "bob 1.4s ease-in-out infinite",
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, transparent, rgb(var(--color-bg)) 90%)",
        "radial-glow":
          "radial-gradient(circle at center, rgb(var(--color-grass) / 0.25), transparent 70%)",
        "sky-gradient":
          "linear-gradient(180deg, rgb(var(--color-sky)) 0%, rgb(var(--color-sky-light)) 100%)",
      },
      boxShadow: {
        glow: "0 0 40px -10px rgb(var(--color-grass) / 0.5)",
        card: "0 12px 0 0 rgb(0 0 0 / 0.35)",
        pixel: "4px 4px 0 0 rgb(var(--color-border))",
        "pixel-sm": "2px 2px 0 0 rgb(var(--color-border))",
        bevel:
          "inset 3px 3px 0 0 rgb(var(--color-bevel-light) / 0.9), inset -3px -3px 0 0 rgb(var(--color-bevel-dark) / 0.9)",
      },
      borderRadius: {
        pixel: "2px",
      },
    },
  },
  plugins: [],
};
