/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        blush: {
          50: '#fff0f5',
          100: '#ffe0ec',
          200: '#ffc2d9',
          300: '#F8BBD9',
          400: '#ff85ac',
          500: '#FF4F87',
          600: '#e0306a',
          700: '#c83372',
          800: '#a8255c',
          900: '#751e43',
        },
        noir: {
          DEFAULT: '#111111',
          50: '#1e1a22',
          100: '#181520',
          200: '#14111a',
          300: '#111111',
        },
        champagne: {
          DEFAULT: '#e8d5b0',
          light: '#f5ede0',
          dark: '#c4a882',
        },
        pink: {
          400: '#FF4F87',
          500: '#e0306a',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
        accent: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      letterSpacing: {
        widest2: '0.25em',
        widest3: '0.35em',
      },
      borderRadius: {
        xl: '0.875rem',
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
    },
  },
  plugins: [],
}
