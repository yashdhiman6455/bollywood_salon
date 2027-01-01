export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Anek Latin Variable"', 'system-ui', 'sans-serif']
      },
      colors: {
        // Fixed: one colour world per chapter
        night: '#071c20',
        petrol: '#0b3b41',
        tomato: '#f0623a',
        ice: '#dfe9e7',
        sky: '#9cc6de',
        mehndi: '#1f4f30',
        // Themed: see :root and .dark in index.css
        page: 'rgb(var(--page) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        soft: 'rgb(var(--soft) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)'
      },
      transitionTimingFunction: {
        luxe: 'cubic-bezier(0.22, 1, 0.36, 1)'
      }
    }
  },
  plugins: []
};
