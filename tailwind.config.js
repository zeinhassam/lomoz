/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2A9D8F",
        secondary: "#E9C46A",
        accent: "#F4A261",
        danger: "#E76F51",
        background: "#264653",
        light: "#E0FBFC",
      },
    },
  },
  plugins: [],
}