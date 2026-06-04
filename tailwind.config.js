/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#4A3D8F',
          dark: '#3A2F72',
          light: '#5C4DA8',
          ink: '#2E2558',
        },
        cream: {
          DEFAULT: '#F7F4EF',
          deep: '#EDE8E0',
          card: '#FFFCF8',
        },
        ink: {
          DEFAULT: '#2E2558',
          muted: '#5C5478',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Outfit"', 'system-ui', 'sans-serif'],
        script: ['"Caveat"', 'cursive'],
      },
      boxShadow: {
        brand: '0 8px 32px -8px rgba(46, 37, 88, 0.22)',
        'brand-lg': '0 20px 50px -12px rgba(46, 37, 88, 0.28)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-up-delay': 'fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.12s forwards',
        'fade-up-delay-2': 'fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.22s forwards',
      },
    },
  },
  plugins: [],
};
