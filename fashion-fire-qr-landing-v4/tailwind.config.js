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
      keyframes: {
        haloBreath: {
          '0%, 100%': { transform: 'scale(0.96)', opacity: '0.45' },
          '50%': { transform: 'scale(1.06)', opacity: '0.85' },
        },
        orbitBadgePulse: {
          '0%, 100%': {
            transform: 'translate(-50%, -50%) scale(1)',
            borderColor: 'rgba(63, 63, 70, 0.7)',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.4)',
          },
          '50%': {
            transform: 'translate(-50%, -50%) scale(1.08)',
            borderColor: 'rgba(212, 175, 55, 0.65)',
            boxShadow: '0 0 16px rgba(212, 175, 55, 0.2)',
          },
        },
      },
      animation: {
        'halo-breath': 'haloBreath 3.5s ease-in-out infinite',
        'orbit-badge': 'orbitBadgePulse 4.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
