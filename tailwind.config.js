/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FFC83D',
        'primary-hover': '#FFBE1A',
        'primary-soft': '#FFF4CC',
        background: '#F7F8FA',
        'card-bg': '#FFFFFF',
        border: '#ECEEF2',
        'text-main': '#1F2329',
        'text-secondary': '#6B7280',
        success: '#34D399',
      },
      borderRadius: {
        'card': '16px',
        'tag': '999px',
      },
      maxWidth: {
        'app': '480px',
      },
      spacing: {
        '4.5': '18px',
        '11': '44px',
        '12': '48px',
      },
    },
  },
  plugins: [],
}
