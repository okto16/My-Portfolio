/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#0E1B1A", raised: "#152725", line: "#2E4541" },
        fog: { DEFAULT: "#EAF0EC", muted: "#A6B8B3" },
        paper: { DEFAULT: "#DCE6E1", line: "#AFC0B9", ink: "#10201E", muted: "#3F524E" },
        signal: { DEFAULT: "#FF7443", deep: "#A8350B" },
      },
      fontFamily: {
        sans: ["Archivo Variable", "Archivo", "system-ui", "sans-serif"],
      },
      maxWidth: { page: "85rem" },
    },
  },
  plugins: [],
};
