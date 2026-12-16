// Tailwind wird beim Bauen einmal übersetzt und als fertiges CSS in die HTML-Datei eingebaut
// (kein CDN, läuft offline). Die Farbskalen orange, indigo und emerald sind auf die
// i2d-Farben umgestellt, wie im Zeugnis-Tool V7: Orange #FC6933/#E85A24, Blau #245A89, Teal #4D888E.
const sans = ['Inter', '"Segoe UI"', 'system-ui', '-apple-system', 'Arial', 'sans-serif'];
module.exports = {
  content: ['./src/app.html', './src/app.js'],
  theme: {
    extend: {
      fontFamily: { sans, display: sans },
      colors: {
        orange: { 50: '#fff4ee', 100: '#ffe4d6', 200: '#fec5aa', 300: '#fda27a', 400: '#fc8556', 500: '#FC6933', 600: '#E85A24', 700: '#c4461a', 800: '#9c3916', 900: '#7d3115', 950: '#44170a' },
        indigo: { 50: '#eef4fa', 100: '#d9e6f2', 200: '#b6cde4', 300: '#88aed1', 400: '#5b8bba', 500: '#3a6fa0', 600: '#245A89', 700: '#1f4c74', 800: '#1c405f', 900: '#1a364f', 950: '#0f2133' },
        emerald: { 50: '#f0f7f7', 100: '#e3f0ef', 200: '#c4dfdd', 300: '#9cc6c3', 400: '#6fa8a9', 500: '#4D888E', 600: '#3f7378', 700: '#355e63', 800: '#2e4d51', 900: '#284144', 950: '#15282a' },
      },
      backdropBlur: { xs: '2px' },
    },
  },
};
