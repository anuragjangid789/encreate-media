/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FAF6F0',
        sand: '#EFE9DF',
        beige: '#EAE2D6',
        charcoal: '#181818',
        muted: '#5A5550',
        coral: {
          DEFAULT: '#E63946',
          hover: '#C92A37',
        },
        ochre: {
          DEFAULT: '#B89362',
          hover: '#A37E4F',
        },
        cinema: '#121212',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif'],
      },
      maxWidth: {
        container: '1280px',
      },
      borderRadius: {
        card: '20px',
        hero: '28px',
      },
    },
  },
  plugins: [],
};
