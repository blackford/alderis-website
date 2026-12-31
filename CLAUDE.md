# Website von Alderis

Website für alderis.de. Alderis ist die Nearshore-Marke der Arnold IT-Consulting GmbH. Ziel: Anfragen von Softwarefirmen und IT-Abteilungen, die Entwickler oder ein ganzes Projekt suchen.

## Befehle

- `npm run dev`: lokale Vorschau
- `npm run build`: erzeugt `dist/`
- `npm run check`: prüft den Build (Links, Titel, Canonicals, JSON-LD, Sprachverweise)

Vor jedem Commit `npm run build && npm run check` ausführen. Beides muss fehlerfrei sein.

## Aufbau

- `src/site.ts`: Firmendaten, Menüs je Sprache, feste Texte, Ratgeberliste. Einzige Quelle dafür.
- `src/layouts/Base.astro`: Kopf, Fuß, Metadaten, JSON-LD, hreflang
- `src/layouts/Guide.astro`: Ratgeberartikel mit Stand und Quellen
- `src/pages/`: deutsche Seiten, `src/pages/en/`: englische Seiten
- `src/components/Aufbau.astro`: Schaubild der Startseite
- `entwuerfe/`: Texte, die noch nicht freigegeben sind

## Technische Grenzen

- Astro, rein statisch, kein JavaScript im Browser. Die CSP erlaubt nur `script-src 'self'`.
- Keine Cookies, keine Analysedienste, keine externen Schriften, Skripte oder Einbettungen. Die Datenschutzerklärung sagt das zu.
- Interne Links absolut und mit Schrägstrich am Ende.
- `site.live` in `src/site.ts` ist bis zum Livegang `false`: alle Seiten tragen `noindex`, `robots.txt` sperrt alles.
- Neue Abhängigkeiten nur nach Rückfrage.

## Entscheidungen (Richard, 31.12.2026)

- Ausrichtung: nur Nearshore. Zwei Modelle: Guided Team Extension und Project Delivery.
- Zielgruppe: Softwarefirmen und IT-Abteilungen mit eigener fachlicher Leitung. Mittelstand ohne eigene IT wird auf arnold-it-consulting.com verwiesen. KI-Lösungen, Modernisierung und Betriebspakete gehören dorthin.
- Hauptzeile der Startseite: „Deutsche Projektleitung. European Engineering.“ (Richards Wunsch, aus dem ersten Entwurf übernommen). Serbien wird direkt darunter im Vorspann und im Schaubild offen genannt. Das Partnerunternehmen wird nicht mit Namen genannt.
- Richard erscheint nur im Impressum, ohne Foto. Die Projektleitung wird als Rolle beschrieben.
- Keine rechtlichen Zusagen. Nie „rechtssicher“, „statusfest“ oder „garantiert“. Der Hinweis zur rechtlichen Einordnung steht einmal auf der Seite Team Extension und in den Ratgebern.
- Referenzen stehen nicht auf der Website. Entwürfe liegen in `entwuerfe/referenzen.md`. Jedes Projekt erst nach ausdrücklicher Freigabe durch Richard einbauen, auch keine Andeutungen an anderer Stelle.
- Deutsch und Englisch. Englisch hat Start, beide Modelle, Zusammenarbeit und Kontakt. Ratgeber und Rechtstexte nur auf Deutsch.
- Keine Preise, Teamgrößen, Kundennamen oder Jahreszahlen, solange Richard sie nicht nennt.

## Bei Änderungen

- Jede deutsche Seite mit englischem Gegenstück wird in beiden Sprachen geändert. `alt` im Layout verbindet die beiden.
- Texte und SEO: `.claude/rules/inhalte.md`. Gestaltung: `.claude/rules/design.md`. Livegang: `docs/golive.md`.
