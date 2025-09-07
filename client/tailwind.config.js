/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Scan all JS, JSX, TS, TSX files in src
  ],
  theme: {
    extend: {
      // Custom colors, fonts, spacing etc. can be added here
      colors: {
        primary: {
          light: '#60a5fa', // Blue-400
          DEFAULT: '#3b82f6', // Blue-500
          dark: '#2563eb', // Blue-600
        },
        secondary: {
          light: '#f87171', // Red-400
          DEFAULT: '#ef4444', // Red-500
          dark: '#dc2626', // Red-600
        },
        accent: { // For highlight elements or specific UI parts
          DEFAULT: '#10b981', // Emerald-500
        },
        background: {
          DEFAULT: '#f3f4f6', // Gray-100 for overall background
          paper: '#ffffff', // White for cards/containers
        },
        text: {
          DEFAULT: '#1f2937', // Gray-900
          secondary: '#6b7280', // Gray-500
        },
      },
      fontFamily: {
        sans: ['Roboto', 'sans-serif'], // Or your preferred font
      },
    },
  },
  plugins: [],
}