/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
      colors: {
        brand: {
          gold: '#D4AF37',
          ember: '#E25822',
          dark: '#0E0E10',
          card: '#18181B',
        },
      },
    },
  },
  plugins: [],
};
