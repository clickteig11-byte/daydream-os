/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        fraunces: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        skyazure: '#4A90D9',
        skymist: '#DCEBFA',
        tangerine: '#FF5A1F',
        ink: '#121821',
        sunlight: '#F7FAFC',
      },
    },
  },
  plugins: [],
};
