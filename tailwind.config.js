/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "duolingo-green": "#58CC02",
        "duolingo-blue": "#1CB0F6",
        "duolingo-yellow": "#FFC800",
        "duolingo-red": "#FF4B4B",
      },
    },
  },
  plugins: [],
};
