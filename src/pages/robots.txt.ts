import { site } from '../site';
// Vor dem Livegang sperrt robots.txt alle Suchmaschinen.
export const GET = () =>
  new Response(site.live ? `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap-index.xml\n` : 'User-agent: *\nDisallow: /\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
