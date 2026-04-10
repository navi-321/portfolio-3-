/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'sand-white': '#F8FAFC',
        'soft-cream': '#FFFFFF',
        'charcoal': '#0F172A',
        'deep-navy': '#1E293B',
        'sage-green': '#2563EB',
        'sage-hover': '#1D4ED8',
        'slate-gray': '#64748B',
        'warm-stone': '#94A3B8',
        'light-border': '#E2E8F0',
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      letterSpacing: {
        'widest-2': '0.14em',
        'widest-3': '0.18em',
      },
      gridTemplateColumns: {
        'asymmetric': '60fr 40fr',
        'asymmetric-reverse': '40fr 60fr',
      },
      transitionTimingFunction: {
        'spring': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      aspectRatio: {
        '16/9': '16 / 9',
        '3/4': '3 / 4',
        '4/3': '4 / 3',
        '1/1': '1 / 1',
      },
    },
  },
  plugins: [],
};