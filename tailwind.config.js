/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Calm, supportive palette
        calm: {
          50: '#f0f9f7',
          100: '#d9f0eb',
          200: '#b5e1d9',
          300: '#84cbc0',
          400: '#57b0a4',
          500: '#3d958a',
          600: '#2f7770',
          700: '#29605b',
          800: '#254d4a',
          900: '#23413f',
        },
        warm: {
          50: '#fdf8f6',
          100: '#f9ede7',
          200: '#f5ddd2',
          300: '#edc5b3',
          400: '#e3a48b',
          500: '#d68568',
          600: '#c46a4d',
          700: '#a4543d',
          800: '#874736',
          900: '#6f3d30',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-source-serif)', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
