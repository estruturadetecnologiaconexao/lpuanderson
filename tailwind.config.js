/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        creme: '#FAF7F0',
        mata: '#1F2A1C',      // verde-escuro (seções alternadas)
        pomar: '#2F5E26',     // cor principal
        manga: '#F4A91F',     // acento: só botões e destaques
        madura: '#D9482B',    // apoio, uso pontual
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', 'system-ui', 'sans-serif'],
        sans: ['"Inter Variable"', 'system-ui', 'sans-serif'],
      },
      maxWidth: { page: '76rem' },
      keyframes: {
        shimmer: { '0%, 78%': { transform: 'translateX(-120%) skewX(-20deg)' }, '100%': { transform: 'translateX(320%) skewX(-20deg)' } },
        'check-draw': { to: { strokeDashoffset: '0' } },
        'pop-in': { '0%': { transform: 'scale(.6)', opacity: 0 }, '70%': { transform: 'scale(1.06)' }, '100%': { transform: 'scale(1)', opacity: 1 } },
      },
      animation: {
        shimmer: 'shimmer 4.5s ease-in-out infinite',
        'check-draw': 'check-draw .5s .25s ease-out forwards',
        'pop-in': 'pop-in .45s cubic-bezier(.2,.8,.2,1) both',
      },
    },
  },
  plugins: [],
}
