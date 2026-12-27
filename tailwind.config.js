/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: 'var(--bg-canvas)',
        surface: 'var(--bg-surface)',
        ink: 'var(--text-primary)',
        muted: 'var(--text-muted)',
        hairline: 'var(--border-hairline)',
        emerald: {
          pitch: '#10B981',
          accessible: 'var(--accent-text)',
        },
      },
      fontFamily: {
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        drawer: 'var(--shadow-drawer)',
      },
    },
  },
  plugins: [],
};
