/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#050507',
        obsidian: '#0A0B0F',
        charcoal: '#11131A',
        graphite: '#191C26',
        ash: '#252A38',
        ivory: '#F3F5FA',
        mist: '#949BA8',
        acid: '#7DD3FC', // Cool Glacial Cyan Showroom Accent
        'acid-dim': '#38BDF8',
        indigoGlow: '#818CF8',
      },
      fontFamily: {
        display: ['"Syne"', 'sans-serif'],
        sans: ['"Space Grotesk"', 'sans-serif'],
        serif: ['"Instrument Serif"', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'radial-acid':
          'radial-gradient(circle, rgba(125,211,252,0.16) 0%, rgba(129,140,248,0.06) 40%, rgba(5,5,7,0) 72%)',
      },
    },
  },
  plugins: [],
};
