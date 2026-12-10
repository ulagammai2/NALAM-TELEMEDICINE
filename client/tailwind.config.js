/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        nalam: {
          primary: "#2E8B57",   // Sea Green / Emerald Green
          secondary: "#4DB6AC", // Teal
          dark: "#1b4d3e",      // Deep Forest Green
          light: "#E8F5E9",     // Soft Mint Tint
          accent: "#FF7043",    // Alert / Action Warm Coral
          surface: "#F7FAF9"    // Off-white Clean Canvas
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        tamil: ['Noto Sans Tamil', 'Inter', 'sans-serif']
      }
    },
  },
  plugins: [],
}
