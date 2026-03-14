/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dojo: {
          bg: {
            primary: '#0B1020',
            secondary: '#111827',
          },
          surface: {
            DEFAULT: '#162033',
            elevated: '#1B2940',
          },
          neon: {
            emerald: '#22E67A',
            glow: '#3CFF95',
            cyan: '#29C7FF',
          },
          text: {
            primary: '#EAF2FF',
            secondary: '#9FB3C8',
          },
          divider: 'rgba(120, 180, 160, 0.18)',
          warning: '#F5B942',
          error: '#FF6B6B',
          success: '#22E67A',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['Fira Code', 'monospace'],
      }
    },
  },
  plugins: [],
}
