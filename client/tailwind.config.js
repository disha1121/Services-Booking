/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#4F46E5', // Indigo-600 - Modern primary
        primaryDark: '#4338ca', // Indigo-700
        secondary: '#EC4899', // Pink-500 - For gradients
        accent: '#8B5CF6', // Violet-500
        dark: '#1F2937', // Gray-800
        light: '#F3F4F6', // Gray-100
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Assuming Inter is available or fallback to sans-serif
      },
      backgroundImage: {
        'hero-pattern': "url('/src/assets/hero-bg.svg')", // Placeholder if we had one
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      }
    },
  },
  plugins: [],
}