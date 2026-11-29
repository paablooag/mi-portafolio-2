/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        paper: '#f8fafc',
        'paper-2': '#eef2f7',
        ink: '#0f172a',
        // Un solo color de acento (azul) sobre base blanca/gris frío
        primary: '#2563eb',
        secondary: '#1d4ed8',
        accent: '#16a34a',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
