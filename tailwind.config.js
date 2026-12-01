/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF9F3',
        ivory: '#FFFDFA',
        blush: '#FBE8E6',
        rose: '#E9A9A3',
        peach: '#F7CDB8',
        sand: '#F5E7DC',
        cocoa: '#4A2E29',
        chocolate: '#70483B',
        taupe: '#987A6F',
      },
      fontFamily: {
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 24px 60px -30px rgba(74, 46, 41, 0.45)',
        card: '0 16px 40px -24px rgba(74, 46, 41, 0.4)',
        float: '0 30px 70px -30px rgba(74, 46, 41, 0.5)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.75rem',
      },
      keyframes: {
        bob: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        bob: 'bob 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
