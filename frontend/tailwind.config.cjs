/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0b0f1a",
        obsidian: "#0f141f",
        midnight: "#121826",
        ember: "#d7a23a",
        emberSoft: "#f1c96d",
        brass: "#b8862b",
        moss: "#2a5a3f",
        berry: "#4b1d2b",
        parchment: "#f7e6b4",
        royal: "#171f31"
      },
      boxShadow: {
        glow: "0 0 35px rgba(215, 162, 58, 0.25)",
        rune: "0 18px 40px rgba(15, 23, 42, 0.55)"
      }
    },
    fontFamily: {
      display: ["Cinzel", "serif"],
      body: ["Space Grotesk", "sans-serif"]
    }
  },
  plugins: []
};
