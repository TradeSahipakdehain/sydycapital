/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0f1011',
        carbon: '#090a0b',
        graphite: '#2e2e2e',
        slate: '#3f4041',
        mist: '#6a6b6b',
        frost: '#9f9fa0',
        pearl: '#cacaca',
        bone: '#f5f5f7',
        'paper-white': '#ffffff',
        amethyst: '#847dff',
        'cyan-spark': '#00b3dd',
        orchid: '#dd90d8',
        'sky-wash': '#90b8f0',
        'deep-iris': '#4b49aa',
        lavender: '#d1c9ff',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};