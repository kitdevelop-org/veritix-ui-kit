/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        veritix: {
          50: '#f0f4ff',
          100: '#e1e9ff',
          200: '#c2d2ff',
          300: '#99b2ff',
          400: '#6684ff',
          50: '#3d5afe',
          600: '#2a41f3',
          700: '#1e2ee0',
          800: '#1a27b8',
          900: '#1b2691',
          950: '#111756',
        },
      },
    },
  },
  plugins: [],
}
