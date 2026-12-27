/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Mona Sans', 'system-ui', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      // The cloth colours are CSS variables so the "Cloth" switch can change them.
      colors: {
        cloth: 'rgb(var(--cloth) / <alpha-value>)',
        deep: 'rgb(var(--deep) / <alpha-value>)',
        tint: 'rgb(var(--tint) / <alpha-value>)',
        gold: '#e6b84f',
        bronze: '#d79a6b',
        silk: '#fbf9fc',
        ink: '#211a24',
        muted: '#5f5663',
      },
    },
  },
  plugins: [],
};
