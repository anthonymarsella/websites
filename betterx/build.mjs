// Static site generator for simplybetterx.com. No dependencies.
// Usage: node build.mjs            (optional: FORM_ENDPOINT=https://formspree.io/f/xxxx node build.mjs)
import fs from 'node:fs';
import path from 'node:path';
import { layout, SITE } from './src/layout.mjs';
import { pages } from './src/pages.mjs';

const OUT = path.join(path.dirname(new URL(import.meta.url).pathname), 'site');
const write = (rel, content) => { const f = path.join(OUT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, content); };

for (const [p, pg] of Object.entries(pages)) {
  write(pg.file, layout({ path: p, title: pg.title, description: pg.description, body: pg.body(), schema: pg.schema, solidHeader: pg.solidHeader, noindex: pg.noindex }));
}

const today = new Date().toISOString().slice(0, 10);
const urls = Object.keys(pages).filter((p) => p !== '/404');
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE.url}${u === '/' ? '/' : u}</loc><lastmod>${today}</lastmod><priority>${u === '/' ? '1.0' : '0.7'}</priority></url>`).join('\n')}
</urlset>
`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);
write('site.webmanifest', JSON.stringify({ name: 'BetteRx', short_name: 'BetteRx', start_url: '/', display: 'standalone', background_color: '#FFFFFF', theme_color: '#333D4E', icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }, { src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' }] }, null, 2));

// Netlify + Cloudflare Pages redirects (Vercel uses ../vercel.json)
write('_redirects', `/vitae-survey  /contact  301\n/vitae-survey/  /contact  301\n`);
write('_headers', `/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n`);

console.log(`Built ${Object.keys(pages).length} pages → ${OUT}`);
