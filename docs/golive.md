# Livegang

Stand 31.12.2026: Die Seite ist gebaut, aber nicht veröffentlicht. `site.live` ist `false`.

## Von Richard zu prüfen

- [ ] E-Mail-Adresse `info@alderis.de`: Postfach anlegen oder andere Adresse nennen (`src/site.ts`)
- [ ] Telefonnummer: dieselbe wie bei Arnold IT, oder eigene?
- [ ] Zusagen zur Arbeitsweise freigeben:
  - Arbeit im Repository des Kunden ab dem ersten Tag
  - Kunde lernt die Entwickler vor dem Start kennen und erhält Profile
  - kurzer Stand jede Woche, Stundennachweis jeden Monat
  - Code-Review im Team vor der Übergabe
  - Vertretung und Einarbeitung bei Ausfall durch die Projektleitung
  - Vertraulichkeit mit jedem Entwickler vereinbart
  - Zugriff auf Produktivdaten nur nach Freigabe, sonst Testdaten
  - kein Festpreis ohne klaren Umfang, stattdessen Klärungsetappe
  - Projektleitung kommt für Auftakt oder Workshop zum Kunden
- [ ] Technische Schwerpunkte bestätigen: .NET und C#, Azure, AWS, Web- und Mobile-Oberflächen
- [ ] Aussage „Entwickler arbeiten über unser Partnerunternehmen in Serbien“ bestätigen
- [ ] Verweis auf arnold-it-consulting.com auf der Startseite gewünscht?
- [ ] Referenzen in `entwuerfe/referenzen.md` einzeln freigeben
- [ ] Ratgeber und Hinweise zur rechtlichen Einordnung von einer Anwältin oder einem Anwalt prüfen lassen
- [ ] Ratgeber Freelancer: Angaben zur Prognoseentscheidung an der Seite der Rentenversicherung nachprüfen (war am 31.12.2026 wegen Wartung nicht erreichbar) und klären, ob die Regelung befristet ist
- [ ] Impressum und Datenschutzerklärung prüfen lassen
- [ ] Englische Texte gegenlesen

## Technik

1. - [ ] GitHub-Environment „Website Prod“ mit `CLOUDFLARE_API_TOKEN` und `CLOUDFLARE_ACCOUNT_ID` anlegen
2. - [ ] Workflow von Hand starten, Seite unter der `workers.dev`-Adresse prüfen (trägt `noindex`)
3. - [ ] Klären, wohin alderis.de heute zeigt (bisheriger Entwurf: alderis-8fh.pages.dev) und ob E-Mail-Einträge unberührt bleiben
4. - [ ] Zum Livegang: `site.live` auf `true`, in `wrangler.jsonc` `workers_dev` auf `false` und die Route `alderis.de/*` eintragen, altes Pages-Projekt von der Domain lösen
5. - [ ] Umleitung von `www.alderis.de` auf `alderis.de` in Cloudflare
6. - [ ] Alte Adressen der bisherigen Seite prüfen und bei Bedarf in `public/_redirects` eintragen

## Danach

- [ ] `sitemap-index.xml` in Google Search Console und Bing Webmaster Tools einreichen
- [ ] Von arnold-it-consulting.com auf alderis.de verweisen, wo es um Nearshore geht
