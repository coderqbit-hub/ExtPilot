/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        vcard: {
          blue: '#1A1F71',
          gold: '#F7B600',
          dark: '#15195A', // A slightly darker blue for hover states
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'], // Using Inter as a modern fallback
      }
    },
  },
  plugins: [],
}
