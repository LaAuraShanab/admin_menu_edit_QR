/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Extracted from public/logo.png: deep forest ink (#152213), moss green
        // (#444D40), sage cream (#E5EDDE), muted gold-tan (#988E5F).
        "surface": "#F7F4EC",
        "primary": "#1E3620",
        "surface-container-highest": "#DBD7C7",
        "forest-deep": "#152213",
        "primary-container": "#24421F",
        "sage-muted": "#444D40",
        "primary-fixed": "#D9E6D0",
        "on-surface-variant": "#3F463C",
        "on-secondary-fixed-variant": "#5C5330",
        "secondary": "#6E6238",
        "gold-accent": "#927F52",
        "outline-variant": "#C9CDBE",
        "on-primary-fixed-variant": "#2C4A2A",
        "surface-container": "#EAE6D9",
        "cream-surface": "#FDFCF8",
        "error-container": "#F9DEDC",
        "surface-container-low": "#F0EDE3",
        "error": "#B3261E",
        "on-primary-fixed": "#152213",
        "surface-container-high": "#E3E0D2",
        "on-surface": "#1B1C19",
        "on-error": "#ffffff",
        "secondary-fixed": "#ECE4CD",
        "surface-bright": "#F7F4EC",
        "surface-container-lowest": "#ffffff",
        "primary-fixed-dim": "#C3D6B7",
      },
      fontFamily: {
        display: ["EB Garamond", "serif"],
        body: ["DM Sans", "sans-serif"],
        heading: ["Cormorant Garamond", "serif"],
      },
      borderRadius: {
        organic: "2rem 0.5rem 2rem 0.5rem",
      },
    },
  },
  plugins: [],
};
