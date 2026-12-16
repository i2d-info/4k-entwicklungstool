// Baut das 4K-Entwicklungstool als EINE HTML-Datei: `npm run build`
// 1. Tailwind-CSS aus src/app.html und src/app.js übersetzen (nur die benutzten Klassen)
// 2. CSS, Oberfläche, Programmcode und i2d-Logo/-Banner in src/shell.html einsetzen
// Ergebnis: 4K-Entwicklungstool.html (läuft offline, ohne CDN und ohne Installation)
const fs = require('fs');
const { execFileSync } = require('child_process');
const R = (f) => fs.readFileSync(f, 'utf8');
const b64 = (f) => fs.readFileSync(f).toString('base64');
const must = (s, a, b) => { if (!s.includes(a)) throw new Error('nicht gefunden: ' + a); return s.split(a).join(b); };

const tmp = 'node_modules/.tailwind-out.css';
execFileSync(process.execPath, [require.resolve('tailwindcss/lib/cli.js'), '-c', 'tailwind.config.js', '-i', 'src/input.css', '-o', tmp, '--minify'], { stdio: 'inherit' });
const css = R(tmp) + '\n' + R('src/app.css');

let h = R('src/shell.html');
h = must(h, '/*__CSS__*/', css.replace(/<\/style/gi, '<\\/style'));
h = must(h, '<!--__HTML__-->', R('src/app.html'));
h = must(h, '/*__JS__*/', R('src/app.js').replace(/<\/script/gi, '<\\/script'));
h = must(h, '__I2DLOGO__', 'data:image/png;base64,' + b64('src/i2d_logo.png'));
h = must(h, '__I2DBANNER__', 'data:image/jpeg;base64,' + b64('src/i2d_banner.jpg'));
fs.writeFileSync('4K-Entwicklungstool.html', h);
console.log('4K-Entwicklungstool.html', (h.length / 1024).toFixed(0), 'KB');
