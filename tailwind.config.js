/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        institutional: {
          950: '#0d1f33',
          900: '#1a2e4a',
          800: '#1e3a5f',
          700: '#2a4d7a',
          600: '#345e95',
          400: '#5d8fc4',
          100: '#dbeafe',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
