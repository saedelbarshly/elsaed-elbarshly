/** @type {import('tailwindcss').Config} */
const colors = require("tailwindcss/colors");
module.exports = {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue",
  ],
  darkMode: "class",
  theme: {
    colors: {
      // Redesign palette ("request trace"): pine greens, signal amber, cool paper
      paper: "#F4F6F3",
      surface: "#FFFFFF",
      ink: "#172026",
      slate: "#56636B",
      mist: "#DDE4E0",
      pine: "#1E5B4F",
      "pine-deep": "#0F3A33",
      mint: "#A8D5C2",
      amber: "#E9A23B",

      // Legacy keys kept so older markup still compiles
      primary: "#1E5B4F",
      desc: "#73758C",
      secondary: "#9498B6",
      border: "#999999",
      dark: "#333333",
      error: "#ED1B24",
      white: colors.white,
      black: colors.black,
      yellow: colors.yellow,
      gray: colors.gray,
      green: colors.green,
      red: colors.red,
      blue: colors.blue,
      transparent: "transparent",
      current: "currentColor",
    },
    extend: {},
    screens: {
      sm: "576px",
      md: "768px",
      lg: "992px",
      xl: "1200px",
      "2xl": "1400px",
    },
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        md: "2rem",
      },
    },
    fontFamily: {
      display: ['"Bricolage Grotesque"', "Figtree", "sans-serif"],
      body: ["Figtree", "sans-serif"],
    },
  },
  plugins: [],
};
