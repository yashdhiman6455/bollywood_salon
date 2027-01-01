export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Marcellus', 'Georgia', 'serif'],
        body: ['Figtree', 'system-ui', 'sans-serif']
      },
      colors: {
        // Cream palette
        cream: '#FDFBD4',
        creamDark: '#F5F3C0',
        parchment: '#FDFBD4',
        cocoa: '#5C4033',
        amber: '#D4A817',
        // Dark palette
        obsidian: '#0A0A0A',
        onyx: '#0D0D0D',
        charcoal: '#1A1A1A',
        graphite: '#151515',
        // Gold accent
        gold: '#D4A817',
        goldLight: '#E8C547',
        goldDark: '#A67C00',
        // Text colors
        ink: '#1A1A1A',
        inkLight: '#2D2D2D',
        muted: '#6B6B6B',
        line: '#3D3D3D',
        // Card description on dark
        cardDesc: 'rgba(253, 251, 212, 0.82)',
        // Scroll bar
        scrollBg: 'rgba(13, 13, 13, 0.95)'
      },
      boxShadow: {
        'glass-light': '0 18px 50px rgba(26, 26, 26, 0.08)',
        'glass-dark': '0 24px 70px rgba(0, 0, 0, 0.7)',
        accent: '0 0 30px rgba(212, 168, 23, 0.35)'
      },
      backgroundImage: {
        'gold-button': 'linear-gradient(135deg, #E8C547 0%, #D4A817 100%)',
        'gold-button-hover': 'linear-gradient(135deg, #F5D86E 0%, #E8C547 100%)',
        'hero-gradient': 'linear-gradient(135deg, #0A0A0A 0%, #1A1A1A 50%, #0D0D0D 100%)',
        'hero-gradient-light': 'linear-gradient(135deg, #FDFBD4 0%, #F5F3C0 50%, #EDE9B8 100%)'
      },
      transitionTimingFunction: {
        luxe: 'cubic-bezier(0.22, 1, 0.36, 1)'
      },
      keyframes: {
        'accent-reveal': {
          '0%': { width: '0%' },
          '100%': { width: '100%' }
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' }
        }
      },
      animation: {
        'accent-reveal': 'accent-reveal 0.4s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        marquee: 'marquee 20s linear infinite'
      }
    }
  },
  plugins: []
};