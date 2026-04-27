/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        fraunces: ['Fraunces', 'serif'],
        dm: ['DM Sans', 'sans-serif'],
      },
      colors: {
        olive: {
          DEFAULT: '#3d5a1e',
          light: '#5a7a2e',
        },
        cream: {
          DEFAULT: '#f5f2e8',
          dark: '#ede9d8',
        },
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease both',
        'fade-up-slow': 'fadeUp 0.9s ease 0.3s both',
      },
    },
  },
  plugins: [],
}

