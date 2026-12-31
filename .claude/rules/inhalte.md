---
paths:
  - "src/pages/**/*.astro"
  - "src/site.ts"
---

# Inhalte und SEO

- Keine Zahlen, Kunden, Zitate, Zertifikate, Preise oder Reaktionszeiten erfinden. Fehlt eine Angabe, nachfragen.
- Rechtliche Angaben an der Primärquelle prüfen (Gesetzestext, Rentenversicherung, Bundesagentur für Arbeit, EU-Kommission, EDSA) und verlinken.
- Neue Zusagen an Kunden, etwa zur Arbeitsweise, vor dem Commit nennen.
- Sie-Form, „wir“ für Alderis. Aktive Sätze. Vermeiden: Werbefloskeln, Dreierketten, Geviertstriche, Ausrufezeichen.
- Titel höchstens 65 Zeichen, Beschreibung höchstens 175, beide einmalig. Genau eine H1. Der Vorspann beantwortet die Frage der Seite in zwei bis drei Sätzen.
- Vergleiche als Tabelle mit Klasse `stack` und `data-l` an den Zellen.
- Leistungsseiten bekommen `Service` als JSON-LD, Ratgeber `Article` über das Layout.
- Neuer Ratgeber: Datei in `src/pages/ratgeber/` mit Layout `Guide`, Eintrag in `guides` in `src/site.ts`. Bei inhaltlicher Überarbeitung `updated` setzen.
