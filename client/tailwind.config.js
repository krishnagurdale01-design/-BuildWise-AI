/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#040714', // Ultra deep luxury background
        surface: 'rgba(11, 15, 25, 0.7)', // Sleek card surface
        primary: {
          DEFAULT: '#C5A880', // Elegant champagne gold
          light: '#E6D5C3',
          dark: '#9A7D56',
        },
        gold: {
          DEFAULT: '#D4AF37', // Pure luxury gold
          light: '#F3E5AB',
          dark: '#AA7C11',
        },
        navy: {
          DEFAULT: '#0A1128',
          dark: '#020617',
          light: '#111E45',
        },
        accent: '#D4AF37', // Gold accent
      },
      fontFamily: {
        sans: ['Montserrat', 'Outfit', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-up': 'slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'pulse-slow': 'pulseSlow 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        pulseSlow: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
