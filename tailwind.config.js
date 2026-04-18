/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--color-cream)',
        foreground: 'var(--color-black)',
        muted: {
          foreground: 'var(--color-text-secondary)'
        }
      }
    },
  },
  plugins: [],
}
