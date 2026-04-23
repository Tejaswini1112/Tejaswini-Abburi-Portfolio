/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Cormorant Garamond', 'serif'],
        mono: ['Space Mono', 'monospace'],
        body: ['Outfit', 'sans-serif'],
        pixel: ['VT323', 'monospace'],
        arcade: ['Press Start 2P', 'monospace'],
      },
      colors: {
        void: '#050505',
        dark: '#0a0a0a',
        cyan: '#22d3ee',
        'cyan-glow': '#67e8f9',
        gold: '#fbbf24',
        amber: '#f59e0b',
        'red-string': '#dc2626',
      },
    },
  },
  plugins: [],
}
