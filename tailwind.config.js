/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['Space Mono', 'monospace'],
      },
      colors: {
        black: '#000000',
        white: '#ffffff',
      },
      animation: {
        'glitch-1': 'glitch-1 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) both',
        'glitch-2': 'glitch-2 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) both reverse',
      },
      keyframes: {
        'glitch-1': {
          '0%':   { clipPath: 'inset(20% 0 80% 0)', transform: 'translate(-2px, 1px)' },
          '20%':  { clipPath: 'inset(60% 0 10% 0)', transform: 'translate(2px, -1px)' },
          '40%':  { clipPath: 'inset(40% 0 50% 0)', transform: 'translate(-2px, 2px)' },
          '60%':  { clipPath: 'inset(80% 0 5% 0)',  transform: 'translate(2px, -2px)' },
          '80%':  { clipPath: 'inset(10% 0 70% 0)', transform: 'translate(-1px, 1px)' },
          '100%': { clipPath: 'inset(100% 0 0 0)',  transform: 'translate(0)', opacity: '0' },
        },
        'glitch-2': {
          '0%':   { clipPath: 'inset(10% 0 60% 0)', transform: 'translate(2px, -1px)' },
          '20%':  { clipPath: 'inset(80% 0 5% 0)',  transform: 'translate(-2px, 1px)' },
          '40%':  { clipPath: 'inset(30% 0 20% 0)', transform: 'translate(2px, -2px)' },
          '60%':  { clipPath: 'inset(10% 0 80% 0)', transform: 'translate(-2px, 2px)' },
          '80%':  { clipPath: 'inset(50% 0 30% 0)', transform: 'translate(1px, -1px)' },
          '100%': { clipPath: 'inset(100% 0 0 0)',  transform: 'translate(0)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}
