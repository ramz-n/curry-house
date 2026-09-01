/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#C1440E", // warm terracotta - restaurant brand color
          50: "#FCEDE6",
          100: "#F8D6C4",
          200: "#F0AD89",
          300: "#E8844E",
          400: "#D45E24",
          500: "#C1440E",
          600: "#9A360B",
          700: "#732808",
          800: "#4D1B06",
          900: "#260D03",
        },
        surface: "#FFFFFF",
        background: "#FAF7F5",
        muted: "#8A7F7A",
        border: "#EDE6E2",
        success: "#2E7D32",
        danger: "#C62828",
        warning: "#B8860B",
      },
      fontFamily: {
        sans: ["System"],
      },
    },
  },
  plugins: [],
};
