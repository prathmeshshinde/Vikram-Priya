/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        sage: {
          50: '#F1F3EC',
          100: '#DDE3D3',
          200: '#BFC8B2',
          300: '#A3AF95',
          400: '#7C8B70',
          500: '#5F6E56',
          600: '#4E5D46',
          700: '#3F4D38',
          800: '#323D2C',
          900: '#262F21',
        },
        parchment: { DEFAULT: '#F7F2E8', 200: '#EFE8DA' },
        champagne: '#E6D8C3',
        gold: { DEFAULT: '#C8A97E', light: '#E2CDA8', deep: '#A68650' },
        ink: { DEFAULT: '#24211E', soft: '#5A534B' },
        blush: '#E9C9BD',
        haldi: '#E8B33A',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        script: ['"Pinyon Script"', '"Cormorant Garamond"', 'cursive'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        deva: ['"Noto Serif Devanagari"', '"Tiro Devanagari Marathi"', 'serif'],
        devaDisplay: ['"Tiro Devanagari Marathi"', '"Noto Serif Devanagari"', 'serif'],
      },
      boxShadow: {
        card: '0 1px 0 rgba(255,255,255,.7) inset, 0 18px 40px -24px rgba(36,33,30,.35)',
        emblem: '0 10px 30px -8px rgba(20,24,16,.55), 0 0 0 1px rgba(200,169,126,.5)',
      },
    },
  },
  plugins: [],
}
