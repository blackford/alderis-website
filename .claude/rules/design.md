---
paths:
  - "src/styles/**"
  - "src/layouts/**"
  - "src/components/**"
---

# Gestaltung

- Farben nur über die Variablen in `global.css`: kühles Weiß als Grundfläche, Dunkelblau für Text, Schaltflächen und dunkle Flächen, Bronze nur als kleiner Akzent (Linien, Aufzählungspunkte, Zeichen). Gedeckt und ruhig, keine kräftigen Farbflächen (Richard, 31.12.2026).
- Kein Bildzeichen (Richard, 31.12.2026). Die Marke ist die Wortmarke ALDERIS in Versalien, Archivo breit, gesperrt. Favicon: weißes A auf Dunkelblau.
- Schriften: Archivo (breit gesetzt) für Überschriften, Instrument Sans für Fließtext. Lokal über Fontsource.
- Struktur entsteht durch Linien und Abstand. Keine Kartenraster mit Schatten, keine Verläufe, keine Einblendeffekte beim Scrollen.
- Kopf der Startseite: großes Hintergrundbild `public/hero.svg` (Punktkarte Europas, Deutschland hell, Serbien in Bronze) und darauf nur die eine Überschrift mit Schaltfläche (Richard, 1.1.2027). Das Bild entsteht mit `scripts/karte.mjs`; das Skript braucht `world-atlas`, `d3-geo` und `topojson-client` und läuft nur von Hand außerhalb des Builds. Der Vorspann und das Schaubild `Aufbau` stehen im Abschnitt darunter. Andere Seiten bleiben ohne Bild.
- Nummern nur für echte Abfolgen.
- Bei 375 px Breite prüfen: kein seitliches Scrollen, Text im Schaubild lesbar.
- Ändert sich die H1 der Startseite, `public/og.png` (1200 × 630) neu erzeugen.
