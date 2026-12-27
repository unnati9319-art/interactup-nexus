/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Plus Jakarta Sans"', '"Space Grotesk"', 'system-ui', 'sans-serif'],
        serif: ['"Newsreader"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        ink: {
          950: '#09090b',
          900: '#111827',
          700: '#374151',
          500: '#6b7280',
        },
        paper: {
          50: '#faf9f6',
          100: '#f3f1ec',
        },
        brand: {
          violet: '#5b21b6',
          indigo: '#4338ca',
          emerald: '#047857',
          amber: '#d97706',
          coral: '#e11d48',
        },
      },
    },
  },
  plugins: [],
};
