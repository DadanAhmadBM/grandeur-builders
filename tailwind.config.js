/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary-navy": "#0a192f",
        "accent-gold": "#c5a059",
        "secondary": "#735c00",
        "primary": "#000000",
        "on-primary": "#ffffff",
        "primary-container": "#0d1c32",
        "on-surface": "#191c1d",
        "on-surface-variant": "#44474d",
        "surface": "#f8f9fa",
        "background": "#f8f9fa",
        "outline-variant": "#c5c6cd",
        "outline": "#75777e",
        "inverse-primary": "#b9c7e4",
        "secondary-fixed": "#ffe088",
        "surface-container": "#edeeef",
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px",
      },
      spacing: {
        unit: "8px",
        gutter: "24px",
        "margin-desktop": "64px",
        "margin-mobile": "20px",
        "container-max": "1440px",
      },
      fontFamily: {
        anton: ["Anton", "sans-serif"],
        inter: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
        playfair: ["Playfair Display", "serif"],
      },
      fontSize: {
        "display-xl": ["120px", { lineHeight: "110px", letterSpacing: "-0.02em", fontWeight: "400" }],
        "display-xl-mobile": ["72px", { lineHeight: "68px", fontWeight: "400" }],
        "headline-lg": ["64px", { lineHeight: "72px", letterSpacing: "0.01em", fontWeight: "400" }],
        "headline-md": ["48px", { lineHeight: "52px", fontWeight: "400" }],
        "body-lg": ["18px", { lineHeight: "28px", fontWeight: "400" }],
        "body-md": ["16px", { lineHeight: "24px", fontWeight: "400" }],
        "label-caps": ["12px", { lineHeight: "16px", letterSpacing: "0.1em", fontWeight: "700" }],
      },
      maxWidth: {
        "container-max": "1440px",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "slide-in-left": {
          "0%": { opacity: "0", transform: "translateX(-40px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s ease-out forwards",
        "fade-in": "fade-in 0.5s ease-out forwards",
        "slide-in-left": "slide-in-left 0.7s ease-out forwards",
      },
    },
  },
  plugins: [],
};
