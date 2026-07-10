/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0F6CBD',
          foreground: '#FFFFFF',
        },
        secondary: {
          DEFAULT: '#00B8A9',
          foreground: '#FFFFFF',
        },
        accent: {
          DEFAULT: '#2ECC71',
          foreground: '#FFFFFF',
        },
        background: '#F8FAFC',
        text: '#1F2937',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
        'card': '0 10px 30px -5px rgba(0, 0, 0, 0.08)',
      }
    },
  },
  plugins: [],
}
