/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class', // enables 'dark' class for dark mode
  content: [
    "./index.html",
    "./src/**/*.{html,js}",
  ],
  theme: {
    extend: {
      colors: {
        // custom brand colors using CSS variables
        orangevine: {
          light: 'var(--color-orange-light)',
          DEFAULT: 'var(--color-orange)',
          dark: 'var(--color-orange-dark)',
        },
      },

      fontFamily: {
        sans: ['Poppins', 'sans-serif'], // use with Tailwind's 'font-sans'
        heading: ['"Playfair Display"', 'serif'], // custom font
      },

      spacing: {
        '128': '32rem',
        '144': '36rem',
      },

      borderRadius: {
        'xl': '1.5rem',
      },

      boxShadow: {
        'green': '0 4px 6px -1px rgba(16, 185, 129, 0.5)',
        'eco': '0 4px 6px -1px rgba(132, 204, 22, 0.5)',
      },

      screens: {
        'fold': '280px', // for foldable devices (extra small)
      },

      animation: {
        'fade-in': 'fadeIn 1.5s ease-in forwards',
      },

      keyframes: {
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
      },
    },
  },
  plugins: [],
};

