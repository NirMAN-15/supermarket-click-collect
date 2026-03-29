/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50:  "#f0f7f2",
          100: "#dceee0",
          200: "#bbddc4",
          300: "#8ec5a0",
          400: "#5ea87a",
          500: "#3d8d5e",
          600: "#2D5A3D",
          700: "#265a37",
          800: "#21482e",
          900: "#1c3b26",
        },
        coral: {
          50:  "#fff3f0",
          100: "#ffe3dc",
          200: "#ffcabd",
          300: "#ffa48e",
          400: "#FF6B4A",
          500: "#f04a26",
          600: "#dd3518",
          700: "#b82a13",
          800: "#972615",
          900: "#7d2518",
        },
        cream: {
          50:  "#FFFDF8",
          100: "#FFF9ED",
          200: "#FFF3DD",
          300: "#FFEBC7",
        },
      },
      fontFamily: {
        display: ["Playfair Display", "Georgia", "serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
