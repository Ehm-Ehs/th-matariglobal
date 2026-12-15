/**
 * Runs after `vite build`: writes a complete HTML file for every page (dist/about.html, ...), a 404 page,
 * sitemap.xml and robots.txt, so search engines and link previews see real content and per-page tags
 * without running JavaScript.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');
const { render, headHtml, SEO, SITE_URL, absUrl, PATHS, ROUTES } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const page = (url, route) =>
  template.replace('<!--app-head-->', headHtml(route)).replace('<!--app-html-->', render(url));

for (const r of ROUTES) {
  const p = PATHS[r];
  const file = p === '/' ? 'index.html' : `${p.slice(1)}.html`;
  fs.writeFileSync(path.join(dist, file), page(p, r));
  console.log('prerendered', p, '->', file);
}
fs.writeFileSync(path.join(dist, '404.html'), page('/404', undefined));
console.log('prerendered 404.html');

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map((r) => `  <url><loc>${absUrl(PATHS[r])}</loc><lastmod>${today}</lastmod><changefreq>${SEO[r].changefreq}</changefreq><priority>${SEO[r].priority.toFixed(1)}</priority></url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
console.log('wrote sitemap.xml and robots.txt');

fs.rmSync(ssrDir, { recursive: true, force: true });
