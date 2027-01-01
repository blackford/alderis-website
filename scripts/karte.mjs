import { readFileSync, writeFileSync } from 'node:fs';
import { geoConicConformal, geoContains, geoInterpolate } from 'd3-geo';
import { feature } from 'topojson-client';
const landT = JSON.parse(readFileSync('node_modules/world-atlas/land-50m.json'));
const cT = JSON.parse(readFileSync('node_modules/world-atlas/countries-50m.json'));
const land = feature(landT, landT.objects.land);
const cs = feature(cT, cT.objects.countries).features;
const de = cs.find((c) => c.id === '276'), rs = cs.find((c) => c.id === '688');
const W = 1600, H = 900, S = 10;
// Europa sitzt in der rechten Bildhälfte, links bleibt Platz für die Überschrift.
const p = geoConicConformal().parallels([40, 56]).rotate([-14, 0]).center([0, 50]).scale(1750).translate([W * 0.66, H * 0.5]);
const d = { land: '', de: '', rs: '' }; let n = 0;
for (let y = S / 2; y < H; y += S) for (let x = S / 2 + ((Math.round(y / S) % 2) * S) / 2; x < W; x += S) {
  const ll = p.invert([x, y]); if (!ll || ll[1] > 72 || ll[1] < 28 || ll[0] < -26 || ll[0] > 52) continue;
  if (!geoContains(land, ll)) continue;
  const k = geoContains(de, ll) ? 'de' : geoContains(rs, ll) ? 'rs' : 'land';
  d[k] += `M${x} ${y}h0`; n++;
}
const a = p([10.3, 51.4]), b = p([20.6, 44.2]);
const ip = geoInterpolate([10.3, 51.4], [20.6, 44.2]);
const mid = p(ip(0.5)); const c = [mid[0] + 40, mid[1] - 60];
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice"><rect width="${W}" height="${H}" fill="#13233a"/><g fill="none" stroke-linecap="round"><path d="${d.land}" stroke="#2f4666" stroke-width="4.4"/><path d="${d.de}" stroke="#e9edf2" stroke-width="4.6"/><path d="${d.rs}" stroke="#c9b48a" stroke-width="4.6"/><path d="M${a[0].toFixed(0)} ${a[1].toFixed(0)}Q${c[0].toFixed(0)} ${c[1].toFixed(0)} ${b[0].toFixed(0)} ${b[1].toFixed(0)}" stroke="#c9b48a" stroke-width="2" stroke-dasharray="2 7"/></g></svg>`;
writeFileSync('hero.svg', svg); console.log(n, svg.length);
