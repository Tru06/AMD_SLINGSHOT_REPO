/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // enable dark mode specifically
  theme: {
    extend: {
      colors: {
        background: '#0B0F19', // deep dark blue/black
        panel: '#1A1F2E', // slightly lighter for cards
        primary: '#3B82F6', // bright blue
        accent: '#10B981', // green for healthy
        warning: '#F59E0B',
        danger: '#EF4444',
        textMain: '#F8FAFC',
        textMuted: '#94A3B8'
      },
      fontFamily: {
        sans: ['Inter', 'SF Pro Display', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
