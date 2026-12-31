// Prüft den Build: interne Links, Titel, Beschreibungen, H1, JSON-LD, Canonical, Sprachverweise. Aufruf nach "npm run build": npm run check
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : f.endsWith('.html') ? [join(d, f)] : []));
let bad = 0;
const fail = (f, m) => { bad++; console.log('FEHLER', f, m); };
const seen = {};
for (const f of walk('dist')) {
  const h = readFileSync(f, 'utf8');
  const t = h.match(/<title>(.*?)<\/title>/)?.[1].replace(/&amp;/g, '&') ?? '';
  const d = h.match(/name="description" content="(.*?)"/)?.[1] ?? '';
  if (seen[t]) fail(f, 'Titel doppelt'); seen[t] = 1;
  if (!t || t.length > 65) fail(f, `Titel ${t.length} Zeichen`);
  if (!d || d.length > 175) fail(f, `Beschreibung ${d.length} Zeichen`);
  if ((h.match(/<h1/g) ?? []).length !== 1) fail(f, 'H1-Anzahl');
  if (!/rel="canonical"/.test(h) && !/404/.test(f)) fail(f, 'Canonical fehlt');
  try { JSON.parse(h.match(/ld\+json">(.*?)<\/script>/s)[1]); } catch { fail(f, 'JSON-LD ungültig'); }
  for (const [, u] of h.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) if (!existsSync(join('dist', u, u.endsWith('/') ? 'index.html' : ''))) fail(f, `Link ${u}`);
  for (const [, u] of h.matchAll(/hreflang="[^"]+" href="https:\/\/alderis\.de(\/[^"]*)"/g)) if (!existsSync(join('dist', u, 'index.html'))) fail(f, `hreflang ${u}`);
  if (/https?:\/\/(fonts\.g|www\.google)/.test(h)) fail(f, 'externer Dienst');
  if (/TODO|Lorem/.test(h)) fail(f, 'Platzhalter im Text');
}
console.log(bad ? `${bad} Fehler` : 'Alles in Ordnung');
process.exit(bad ? 1 : 0);
