/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#102A43',
          dark: '#0A1C2E',
          light: '#1B3E60',
        },
        skybrand: {
          DEFAULT: '#2196F3',
          dark: '#1976D2',
          light: '#E3F2FD',
        },
        accent: {
          orange: '#FF8C32',
          orangeDark: '#E6731A',
          red: '#D32F2F',
        },
        surface: '#F4F7FA',
        charcoal: '#263238',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 20px -2px rgba(16, 42, 67, 0.08)',
        cardHover: '0 14px 32px -4px rgba(16, 42, 67, 0.14)',
      },
    },
  },
  plugins: [],
};
