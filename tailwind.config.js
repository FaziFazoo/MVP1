/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#F1F5F9',
          100: '#E2E8F0',
          500: '#334155',
          700: '#1E293B',
          800: '#172033',
          900: '#0F172A',
        },
        aero: {
          sky: '#0284C7',
          skyLight: '#E0F2FE',
          emerald: '#10B981',
          coral: '#EF4444',
          gold: '#F59E0B',
        },
      },
      fontFamily: {
        sans: ['Nunito', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Nunito', 'ui-sans-serif', 'sans-serif'],
      },
      boxShadow: {
        card: '0 18px 45px -24px rgba(15, 23, 42, 0.28)',
        soft: '0 10px 25px -16px rgba(15, 23, 42, 0.25)',
        node: '0 7px 0 0 rgba(15, 23, 42, 0.16)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-5px)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%': { transform: 'translateX(-5px) rotate(-3deg)' },
          '40%': { transform: 'translateX(5px) rotate(3deg)' },
          '60%': { transform: 'translateX(-3px) rotate(-2deg)' },
          '80%': { transform: 'translateX(3px) rotate(2deg)' },
        },
        cardIn: {
          '0%': { opacity: '0', transform: 'translateY(12px) scale(0.99)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        pop: {
          '0%': { opacity: '0', transform: 'scale(0.8)' },
          '70%': { transform: 'scale(1.04)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        dash: {
          to: { strokeDashoffset: '-200' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
      },
      animation: {
        float: 'float 4s ease-in-out infinite',
        'heart-shake': 'shake 0.45s ease-in-out',
        'card-in': 'cardIn 0.35s ease-out both',
        pop: 'pop 0.4s cubic-bezier(0.22, 1, 0.36, 1) both',
        dash: 'dash 1s linear infinite',
        shimmer: 'shimmer 3s linear infinite',
      },
    },
  },
  plugins: [],
}
