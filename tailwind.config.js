import typography from '@tailwindcss/typography'

/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
      colors: {
        ink: '#0d0b13',
        panel: '#171421',
        line: '#302a40',
        mist: '#c9c4d6',
      },
    },
  },
  plugins: [typography],
}
