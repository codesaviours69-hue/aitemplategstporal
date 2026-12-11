import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SSR_DIR = path.join(ROOT_DIR, 'dist-ssr');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const SITE_URL = 'https://aitemplate.in';

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function injectMetadata(template, html, seo) {
  let out = template;

  const escapedTitle = escapeHtml(seo.title);
  const escapedDesc = escapeHtml(seo.description);
  const escapedCanonical = escapeHtml(seo.canonical);
  const escapedRobots = escapeHtml(seo.robots);
  const escapedOgType = escapeHtml(seo.ogType || 'website');

  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapedTitle}</title>`);
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapedDesc}" />`
  );
  out = out.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="robots" content="${escapedRobots}" />`
  );
  out = out.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapedCanonical}" />`
  );
  out = out.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapedTitle}" />`
  );
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapedDesc}" />`
  );
  out = out.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapedCanonical}" />`
  );
  out = out.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:type" content="${escapedOgType}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapedTitle}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapedDesc}" />`
  );

  const extraHead = seo.jsonLd
    ? `<script type="application/ld+json">${JSON.stringify(seo.jsonLd)}</script>`
    : '';

  out = out.replace('<!--app-head-->', extraHead);
  out = out.replace('<!--app-html-->', html);

  return out;
}

function buildSitemapXml(routes) {
  const today = new Date().toISOString().split('T')[0];
  const urls = routes.map((route) => {
    const loc = route === '/' ? `${SITE_URL}/` : `${SITE_URL}${route}`;
    const priority =
      route === '/'
        ? '1.0'
        : route.startsWith('/blog/') || route.startsWith('/country/')
        ? '0.9'
        : route === '/tools' || route === '/blog' || route === '/countries' || route === '/guides'
        ? '0.85'
        : '0.7';
    const changefreq =
      route === '/' || route === '/blog' || route === '/tools' ? 'weekly' : 'monthly';
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
  });

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

async function main() {
  const ssrEntryPath = path.join(SSR_DIR, 'entry-server.js');
  if (!fs.existsSync(ssrEntryPath)) {
    throw new Error(`SSR entry not found at ${ssrEntryPath}. Run vite build --ssr first.`);
  }

  const templatePath = path.join(DIST_DIR, 'index.html');
  const template = fs.readFileSync(templatePath, 'utf-8');

  const { getPrerenderRoutes, renderRoute } = await import(pathToFileURL(ssrEntryPath).href);
  const routes = getPrerenderRoutes();

  console.log(`Prerendering ${routes.length} static SEO routes...`);

  for (const route of routes) {
    const { html, seo } = renderRoute(route);
    const fullHtml = injectMetadata(template, html, seo);

    if (route === '/') {
      fs.writeFileSync(path.join(DIST_DIR, 'index.html'), fullHtml, 'utf-8');
    } else {
      const cleanRoute = route.replace(/^\/+/, '');
      const targetFile = path.join(DIST_DIR, `${cleanRoute}.html`);
      fs.mkdirSync(path.dirname(targetFile), { recursive: true });
      fs.writeFileSync(targetFile, fullHtml, 'utf-8');
    }
  }

  // Generate clean, verified sitemap.xml in both dist/ and public/
  const sitemapXml = buildSitemapXml(routes);
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');

  // Remove temporary SSR bundle directory
  fs.rmSync(SSR_DIR, { recursive: true, force: true });

  console.log(`Successfully prerendered ${routes.length} HTML pages and updated sitemap.xml.`);
}

main().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
