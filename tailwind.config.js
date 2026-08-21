/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        heading: ["'Instrument Serif'", "serif"],
        body: ["'Barlow'", "sans-serif"],
      },
      colors: {
        ink: "#1B0F22",
        plum: "#2B1735",
        "plum-light": "#3B2249",
        "plum-soft": "#4A2C5B",
        gold: "#C9A227",
        "gold-soft": "#E4C878",
        "gold-deep": "#9C7A1C",
        rice: "#F7F2E7",
        cream: "#FBF7EF",
        taupe: "#C3B2CC",
        mauve: "#8E6A9E",
      },
      boxShadow: {
        soft: "0 20px 60px -20px rgba(20, 8, 28, 0.55)",
        card: "0 14px 34px -14px rgba(20, 8, 28, 0.45)",
      },
      borderRadius: {
        xl2: "1.75rem",
      },
    },
  },
  plugins: [],
}
