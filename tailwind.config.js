/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      colors: {
        brand: {
          lavender: '#bca6ff',
          iris: '#6342eb',
          coral: '#FF4757',
          tangerine: '#FF7A59',
          crimson: '#D4193C',
          plum: '#A81D5C',
          silver: '#dce2eb',
          silverLight: '#f3f6fa',
          silverDeep: '#b4becf',
          ink: '#12151f',
          card: 'rgba(255, 255, 255, 0.45)',
          border: 'rgba(255, 255, 255, 0.65)',
        }
      }
    }
  },
  plugins: [],
};
