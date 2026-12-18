import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const dist = join(root, 'dist');
const serverBundle = join(root, '.prerender', 'entry-server.js');
const template = await readFile(join(dist, 'index.html'), 'utf8');
const { render, prerenderPaths } = await import(pathToFileURL(serverBundle).href);
const originRaw = process.env.VITE_SITE_URL?.trim();
let origin = '';
if (originRaw) {
  try {
    const parsed = new URL(originRaw);
    if (parsed.protocol === 'https:' || parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1') origin = parsed.origin;
    else console.warn('VITE_SITE_URL must use HTTPS for production metadata; canonical URLs and sitemap were skipped.');
  } catch {
    console.warn('VITE_SITE_URL is not a valid absolute URL; canonical URLs and sitemap were skipped.');
  }
}

const esc = (value = '') => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const tagsFor = (path, meta) => {
  const url = origin ? new URL(path, origin).toString() : '';
  const tags = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    `<meta property="og:site_name" content="Banny Guruji" />`,
    `<meta property="og:type" content="${esc(meta.type || 'website')}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
  ];
  if (meta.noindex) tags.push('<meta name="robots" content="noindex,follow" />');
  if (url) {
    tags.push(`<link rel="canonical" href="${esc(url)}" />`);
    tags.push(`<meta property="og:url" content="${esc(url)}" />`);
    const image = new URL(meta.image, origin).toString();
    tags.push(`<meta property="og:image" content="${esc(image)}" />`);
    tags.push(`<meta name="twitter:image" content="${esc(image)}" />`);
  }
  return tags.join('\n    ');
};

const outputHtml = (path, appHtml, meta) => template.replace(/<head>([\s\S]*?)<\/head>/i, (_whole, head) => {
  const cleanedHead = head
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace(/<meta\s+name="description"[^>]*\/?\s*>/i, '')
    .replace(/<meta\s+name="keywords"[^>]*\/?\s*>/i, '')
    .replace(/<meta\s+property="og:[^"]+"[^>]*\/?\s*>/gi, '')
    .replace(/<meta\s+name="twitter:[^"]+"[^>]*\/?\s*>/gi, '')
    .replace(/<meta\s+name="robots"[^>]*\/?\s*>/gi, '')
    .replace(/<link\s+rel="canonical"[^>]*\/?\s*>/i, '');
  return `<head>${cleanedHead}\n    ${tagsFor(path, meta)}\n  </head>`;
}).replace(/<div id="root">[\s\S]*?<\/div>/i, `<div id="root">${appHtml}</div>`);

for (const path of prerenderPaths) {
  const result = render(path);
  const output = path === '/' ? join(dist, 'index.html') : join(dist, path.replace(/^\//, ''), 'index.html');
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, outputHtml(path, result.appHtml, result.meta), 'utf8');
}

const robots = ['User-agent: *', 'Allow: /'];
if (origin) {
  const locations = [...new Set(prerenderPaths)].map((path) => `  <url><loc>${esc(new URL(path, origin).toString())}</loc></url>`).join('\n');
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${locations}\n</urlset>\n`;
  await writeFile(join(dist, 'sitemap.xml'), sitemap, 'utf8');
  robots.push(`Sitemap: ${origin}/sitemap.xml`);
} else {
  console.warn('No verified VITE_SITE_URL supplied: route HTML includes titles/descriptions and Open Graph text, but absolute canonical/share URLs and sitemap.xml will be emitted only after a public origin is configured.');
}
await writeFile(join(dist, 'robots.txt'), `${robots.join('\n')}\n`, 'utf8');
await rm(join(root, '.prerender'), { recursive: true, force: true });
console.log(`Prerendered ${prerenderPaths.length} static routes.`);
