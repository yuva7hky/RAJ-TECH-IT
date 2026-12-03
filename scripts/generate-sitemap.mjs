import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SITE_CONFIG_PATH = path.join(ROOT, 'src', 'config', 'siteConfig.ts');
const GUIDES_DIR = path.join(ROOT, 'src', 'data', 'guides');
const PUBLIC_DIR = path.join(ROOT, 'public');

function readSiteUrl() {
  const envUrl = process.env.VITE_SITE_URL?.trim();
  if (envUrl) return envUrl.replace(/\/+$/, '');

  const content = fs.readFileSync(SITE_CONFIG_PATH, 'utf8');
  const match = content.match(/SITE_URL:\s*ENV_SITE_URL\s*\|\|\s*'([^']+)'/);
  if (match && match[1]) {
    return match[1].replace(/\/+$/, '');
  }
  return 'https://rajtechit.in';
}

function readGuideEntries() {
  const files = fs
    .readdirSync(GUIDES_DIR)
    .filter((file) => file.endsWith('Guides.ts'));

  const entries = [];
  for (const file of files) {
    const content = fs.readFileSync(path.join(GUIDES_DIR, file), 'utf8');
    const blocks = content.split(/id:\s*'guide-/).slice(1);
    for (const block of blocks) {
      const slugMatch = block.match(/slug:\s*'([^']+)'/);
      const updatedMatch = block.match(/updatedAt:\s*'([^']+)'/);
      const orderMatch = block.match(/order:\s*(\d+)/);
      if (slugMatch) {
        entries.push({
          order: orderMatch ? Number(orderMatch[1]) : 999,
          slug: slugMatch[1],
          lastmod: updatedMatch ? updatedMatch[1] : '2026-12-03',
        });
      }
    }
  }

  return entries.sort((a, b) => a.order - b.order);
}

function main() {
  const siteUrl = readSiteUrl();
  const guides = readGuideEntries();
  const today = '2026-12-03';

  const staticRoutes = [
    { path: '/', priority: '1.0', changefreq: 'weekly', lastmod: today },
    { path: '/about', priority: '0.8', changefreq: 'monthly', lastmod: today },
    { path: '/services', priority: '0.8', changefreq: 'monthly', lastmod: today },
    { path: '/projects', priority: '0.9', changefreq: 'weekly', lastmod: today },
    { path: '/guides', priority: '0.9', changefreq: 'weekly', lastmod: today },
    { path: '/process', priority: '0.7', changefreq: 'monthly', lastmod: today },
    { path: '/tech-stack', priority: '0.7', changefreq: 'monthly', lastmod: today },
    { path: '/founder', priority: '0.7', changefreq: 'monthly', lastmod: today },
    { path: '/pricing', priority: '0.8', changefreq: 'monthly', lastmod: today },
    { path: '/contact', priority: '0.8', changefreq: 'monthly', lastmod: today },
    { path: '/privacy-policy', priority: '0.5', changefreq: 'yearly', lastmod: today },
    { path: '/terms', priority: '0.5', changefreq: 'yearly', lastmod: today },
  ];

  const guideRoutes = guides.map((g) => ({
    path: `/guides/${g.slug}`,
    priority: '0.8',
    changefreq: 'monthly',
    lastmod: g.lastmod,
  }));

  const allUrls = [...staticRoutes, ...guideRoutes];

  const xmlItems = allUrls
    .map(
      (item) => `  <url>
    <loc>${siteUrl}${item.path}</loc>
    <lastmod>${item.lastmod}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
  </url>`
    )
    .join('\n');

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${xmlItems}
</urlset>
`;

  const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;

  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'robots.txt'), robotsTxt, 'utf8');

  console.log(`Generated sitemap.xml (${allUrls.length} URLs) and robots.txt for ${siteUrl}`);
}

main();
