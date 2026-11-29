/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        paper: '#f7f3ec',
        'paper-2': '#eee8db',
        ink: '#1c1917',
        // Un solo color de acento (óxido) y un verde discreto solo para "disponible"
        primary: '#b4420f',
        secondary: '#8f330b',
        accent: '#2f6b4f',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
