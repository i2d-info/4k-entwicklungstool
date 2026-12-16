# Weiterentwickeln

Diese Anleitung ist für alle, die den Code ändern oder eine eigene Fassung bauen wollen. Zum reinen **Benutzen** reicht die [README](README.md).

## Grundidee
Das Tool ist **eine einzige HTML-Datei**, in die alles eingebaut ist: Oberfläche, Programmcode, fertig übersetztes CSS, i2d-Logo und -Banner. Diese Datei (`4K-Entwicklungstool.html`) wird aus den Quellen in `src/` zusammengebaut. Wer etwas ändert, baut danach neu.

## Was ist npm (und Node.js)?
- **Node.js** führt JavaScript auf dem eigenen Rechner aus. Das Bau-Skript `build.js` ist so ein Programm.
- **npm** gehört zu Node.js und lädt Bausteine („Pakete“). Gebraucht wird nur **Tailwind CSS** (Version 3.4.17), und zwar nur beim Bauen: Es sucht die in `src/app.html` und `src/app.js` benutzten Klassen heraus und erzeugt daraus normales CSS. In der fertigen Datei ist kein Tailwind-Programm und kein CDN mehr enthalten.
- Installieren: Node.js von https://nodejs.org (LTS-Version), npm ist dann dabei.

## Bauen
Im Hauptordner des Repositorys:
```bash
npm install     # einmalig: lädt Tailwind in den Ordner node_modules
npm run build   # baut 4K-Entwicklungstool.html
```

## Aufbau
| Datei | Inhalt |
|---|---|
| `src/shell.html` | Grundgerüst der Datei (Kopf, Platzhalter für CSS, Oberfläche und Code) |
| `src/app.html` | Oberfläche: Kopfzeile, Anmeldung, Kontextleiste, Bewertungsbogen, Lehrkraft-Bereich, Druckvorschau |
| `src/app.js` | gesamter Programmcode: Kompetenzmodelle und Stufentexte (`COMPETENCIES`), Methoden, Beispieldatenbank, Speichern, Kompass (SVG), Termine, Passwörter, Export/Import, Druckbogen |
| `src/app.css` | eigene Stile (Kompass, Druck, i2d-Kopfzeile, Namensnennung) |
| `src/input.css` | Einstieg für Tailwind |
| `tailwind.config.js` | Schriften und i2d-Farben: Die Tailwind-Farbskalen `orange`, `indigo` und `emerald` sind auf i2d-Orange, -Blau und -Teal umgestellt |
| `src/i2d_logo.png`, `src/i2d_banner.jpg` | Logo und Banner von Innovation2Didactics |
| `build.js` | baut die Datei |
| `index.html` | Startseite für GitHub Pages |

Speicherschlüssel im Browser: `i2d_4k_entwicklungstool_db_v1` (localStorage). Wer das Datenformat ändert, sollte den Schlüssel hochzählen oder eine Umwandlung einbauen.

## Herkunft
Die erste Fassung lief als HTML-Einbettung in Google Sites (Tailwind und Schriften aus dem Internet). Der erste Commit enthält sie unverändert, aufgeteilt in `src/`. Danach umgestellt: offline ohne CDN, i2d-Erscheinungsbild wie im [Zeugnis-Tool V7](https://github.com/andi-i2d/zeugnis-tool-v7), Namensnennung in der Oberfläche, und der Passwortschutz lässt sich ohne Lehrkraft-Anmeldung nicht mehr per Klick auf „Vorführversion“ aufheben.

## Wichtig: keine echten Daten
- Ins Repository kommen nur erfundene Beispieldaten. Keine echten Namen, JSON-Exporte, Druckbögen oder Bildschirmfotos mit echten Schüler:innen.
- `.gitignore` sperrt vorsorglich JSON-Dateien und gespeicherte Druckbögen.

## Arbeiten mit Branches
`main` enthält immer eine funktionierende, gebaute Fassung. Neue Funktionen in einem eigenen Branch entwickeln, testen, per Pull Request nach `main` zusammenführen und `npm run build` ausführen.

## Lizenz
AGPL-3.0-or-later mit Pflicht zur Namensnennung, siehe [`NOTICE.md`](NOTICE.md).
