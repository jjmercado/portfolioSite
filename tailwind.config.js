import typography from '@tailwindcss/typography'

/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
      // Farben und Schrift aus dem Blackbird-Trailer: Dorf in der Dämmerung, goldene Titel
      colors: {
        ink: '#0e1613',
        panel: '#17221d',
        line: '#31423a',
        mist: '#d0d6cb',
        gold: '#ffd384',
      },
      fontFamily: {
        display: ['"IM Fell English SC"', 'Georgia', 'serif'],
        sans: ['"Alegreya Sans"', '"Segoe UI"', 'sans-serif'],
      },
    },
  },
  plugins: [typography],
}
