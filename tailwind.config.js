/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1A2332',
        secondary: '#2C3E50',
        accent: {
          DEFAULT: '#D4AF37',
          dark: '#C19B2E',
        },
        background: '#FAFAF9',
        surface: '#F5F3F0',
        'text-primary': '#1A1A1A',
        'text-muted': '#6B6B6B',
        border: '#E5E2DD',
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      letterSpacing: {
        tighter: '-0.02em',
      },
      lineHeight: {
        relaxed: '1.7',
      },
      boxShadow: {
        'soft': '0 10px 30px rgba(26, 35, 50, 0.08)',
      },
    },
  },
  plugins: [],
}
