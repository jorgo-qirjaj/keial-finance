/**
 * Runs after `vite build`. For every route in src/lib/routes.ts it writes a static HTML file with the full
 * page content and that page's own head tags, so search engines and link previews read everything without
 * running JavaScript and visitors see the page at once. It also writes:
 *
 *   dist/sitemap.xml               every page, with hreflang alternates
 *   dist/afatet-tatimore.ics       deadline calendar (Albanian)
 *   dist/en/tax-deadlines.ics      deadline calendar (English)
 *   dist/404.html                  not-found page
 *
 * Uses the server bundle built by `vite build --ssr src/entry-server.tsx --outDir dist-ssr`.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');
const { render, ROUTES, absoluteUrl, alternates, deadlinesCalendar } = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
);
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const LOCALE = { sq: 'sq_AL', en: 'en_US' };

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Replace the attribute value of the one tag matching `tagPattern`, failing loudly if it is missing. */
function setAttr(html, tagPattern, attr, value) {
  const re = new RegExp(`(<${tagPattern}[^>]*\\s${attr}=")[^"]*(")`);
  if (!re.test(html)) throw new Error(`prerender: tag not found: ${tagPattern}`);
  return html.replace(re, `$1${esc(value)}$2`);
}

function page(route) {
  const url = absoluteUrl(route);
  const alts = alternates(route);
  const translated = alts.some((a) => a.hreflang !== route.lang && a.hreflang !== 'x-default');

  let html = template.replace('<!--app-html-->', render(route));
  html = html.replace(/<html lang="[^"]*"/, `<html lang="${route.lang}"`);
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(route.title)}</title>`);
  html = setAttr(html, 'meta name="description"', 'content', route.description);
  html = setAttr(html, 'link rel="canonical"', 'href', url);
  html = setAttr(html, 'meta property="og:title"', 'content', route.title);
  html = setAttr(html, 'meta property="og:description"', 'content', route.description);
  html = setAttr(html, 'meta property="og:url"', 'content', url);
  html = setAttr(html, 'meta property="og:locale"', 'content', LOCALE[route.lang]);

  // hreflang: this page's own set of translations (an untranslated page lists only itself).
  html = html.replace(/\s*<link rel="alternate" hreflang="[^"]*" href="[^"]*" \/>/g, '');
  const altTags = alts.map((a) => `\n    <link rel="alternate" hreflang="${a.hreflang}" href="${esc(a.href)}" />`).join('');
  html = html.replace(/(<link rel="canonical"[^>]*>)/, `$1${altTags}`);

  if (translated) {
    html = setAttr(html, 'meta property="og:locale:alternate"', 'content', LOCALE[route.lang === 'sq' ? 'en' : 'sq']);
  } else {
    html = html.replace(/\s*<meta property="og:locale:alternate"[^>]*>/, '');
  }
  if (html.includes('<!--app-html-->')) throw new Error(`prerender: app HTML was not inserted for ${route.path}`);
  return html;
}

function write(rel, data) {
  const file = path.join(dist, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, data);
  console.log(`prerender: ${rel} (${(Buffer.byteLength(data) / 1024).toFixed(1)} kB)`);
}

for (const route of ROUTES) {
  write(path.join(route.path, 'index.html').replace(/^\//, ''), page(route));
}

// Sitemap: one <url> per page, each listing its translations.
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${ROUTES.map((r) => `  <url>
    <loc>${absoluteUrl(r)}</loc>
${alternates(r).map((a) => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}"/>`).join('\n')}
  </url>`).join('\n')}
</urlset>
`;
write('sitemap.xml', sitemap);

write('afatet-tatimore.ics', deadlinesCalendar('sq'));
write('en/tax-deadlines.ics', deadlinesCalendar('en'));

// Not-found page: plain HTML, not indexed, links back home in both languages.
write('404.html', `<!doctype html>
<html lang="sq"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>Faqja nuk u gjet | KEI-AL Auditing</title>
<link rel="icon" href="/favicon.ico" sizes="any">
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;font:16px/1.6 system-ui,sans-serif;color:#14213D;background:#F4F6F9}
main{text-align:center;padding:24px}h1{font-size:28px;margin:0 0 8px}a{color:#14213D;font-weight:600}</style></head>
<body><main><h1>Faqja nuk u gjet</h1><p>Page not found.</p><p><a href="/">Kthehu te kreu</a> · <a href="/en/">Back to home</a></p></main></body></html>
`);

fs.rmSync(ssrDir, { recursive: true, force: true });
