import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { guides } from './src/site.ts';

// Änderungsdatum nur für Ratgeber, weil es dort gepflegt wird.
const stand = Object.fromEntries(guides.map((g) => [g.href, g.date]));

export default defineConfig({
  site: 'https://alderis.de',
  trailingSlash: 'always',
  // CSS steht direkt im HTML, das spart eine Anfrage vor dem ersten Bild.
  build: { format: 'directory', inlineStylesheets: 'always' },
  // Skripte als eigene Dateien ausliefern, weil die CSP keine Inline-Skripte erlaubt.
  vite: { build: { assetsInlineLimit: 0 } },
  integrations: [
    sitemap({
      filter: (p) => !/(impressum|datenschutz)/.test(p),
      serialize: (e) => {
        const d = stand[new URL(e.url).pathname];
        return d ? { ...e, lastmod: d } : e;
      },
    }),
  ],
});
