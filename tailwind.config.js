// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./App.{js,jsx,ts,tsx}" // Adicionado para incluir o App.tsx principal
  ],
  // A linha abaixo é a que estava faltando e causa o erro:
  presets: [require("nativewind/preset")],
  theme: {
    extend: {},
  },
  plugins: [],
};