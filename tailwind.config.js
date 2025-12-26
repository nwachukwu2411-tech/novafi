/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class", // <--- Enables the Dark/Light toggle
  theme: {
    extend: {
      colors: {
        primary: "#2563EB", // Electric Blue (for buttons)
        dark: "#0F172A", // Deep Navy (for dark mode bg)
        light: "#F8FAFC", // Crisp White (for light mode bg)
        accent: "#10B981", // Success Green
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"], // Clean, modern font
      },
    },
  },
  plugins: [],
};
