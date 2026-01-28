export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          start: '#3b82f6',
          end: '#8b5cf6',
        },
      },
      backgroundImage: {
        'gradient-app': 'linear-gradient(to bottom right, #3b82f6, #7c3aed, #8b5cf6)',
      },
    },
  },
  plugins: [],
} satisfies import('tailwindcss').Config