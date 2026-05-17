/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#003087",
          dark: "#002361",
        },
        accent: {
          DEFAULT: "#F2A900",
          dark: "#D19200",
        },
      },
    },
  },
  plugins: [],
}
