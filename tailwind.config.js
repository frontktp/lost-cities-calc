/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        base: {
          900: "#0d1117",
          800: "#121826",
          700: "#1c2432",
          200: "#d9e2ef",
        },
      },
      boxShadow: {
        soft: "0 20px 40px rgba(10, 10, 10, 0.15)",
      },
    },
  },
  plugins: [],
};
