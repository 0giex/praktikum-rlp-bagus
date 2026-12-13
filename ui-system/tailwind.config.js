/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        tech: {
          primary: '#8b5cf6', // Normal
          warning: '#f59e0b', // Anomali / Baterai
          danger: '#ef4444',  // Kritis
          bg: '#f8fafc',      // Surface
        }
      },
      spacing: {
        'safe-area': '1.25rem', // Padding responsif
      }
    },
  },
  plugins: [],
}