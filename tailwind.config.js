/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./js/**/*.js"
  ],
  theme: {
    extend: {
      colors: {
        'bg-dark': '#0d0221',
        'bg-card': '#150734',
        'neon-pink': '#ff2a6d',
        'neon-cyan': '#05d9e8',
        'neon-magenta': '#d300c5',
        'neon-violet': '#7700ff',
        'text-primary': '#f9f0e3',
        'text-secondary': '#b8b8d1',
        'grid-lines': '#1a1a3e',
      },
      fontFamily: {
        'orbitron': ['Orbitron', 'sans-serif'],
        'mono-tech': ['Share Tech Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}