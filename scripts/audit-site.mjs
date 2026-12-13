import fs from 'node:fs';
import path from 'node:path';

const distDir = process.argv.includes('--prod') ? 'dist-prod' : 'dist';
const root = path.resolve(process.cwd(), distDir);
const SITE_URL = 'https://bupaolu.mom';

if (!fs.existsSync(root)) {
  console.error(`[audit:site] Directory not found: ${root}`);
  process.exit(1);
}

function walkHtml(dir, list = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'pagefind') continue;
      walkHtml(full, list);
    } else if (entry.name.endsWith('.html')) {
      list.push(full);
    }
  }
  return list;
}

const htmlFiles = walkHtml(root);
const urlSet = new Set();
const indexableUrls = new Set();
const noindexUrls = new Set();
const brokenLinks = [];

for (const file of htmlFiles) {
  const rel = path.relative(root, file).replace(/\\/g, '/');
  let urlPath = '/';
  if (rel === 'index.html') urlPath = '/';
  else if (rel === '404.html') urlPath = '/404.html';
  else if (rel.endsWith('/index.html')) urlPath = '/' + rel.replace(/index\.html$/, '');
  else urlPath = '/' + rel;

  urlSet.add(urlPath);
  const html = fs.readFileSync(file, 'utf-8');
  const robotsMatch = html.match(/<meta[^>]+name=["']robots["'][^>]+content=["']([^"']+)["']/i);
  const robots = robotsMatch ? robotsMatch[1].toLowerCase() : '';
  if (urlPath !== '/404.html' && robots.includes('index') && !robots.includes('noindex')) {
    indexableUrls.add(`${SITE_URL}${urlPath}`);
  } else {
    noindexUrls.add(`${SITE_URL}${urlPath}`);
  }
}

// Check internal links
for (const file of htmlFiles) {
  const rel = path.relative(root, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf-8');
  const hrefRegex = /href=["'](\/[^"'#?]*)["']/g;
  let m;
  while ((m = hrefRegex.exec(html)) !== null) {
    const href = m[1];
    if (href.startsWith('//') || href.startsWith('/pagefind/') || href.startsWith('/images/') || href.endsWith('.svg') || href.endsWith('.png') || href.endsWith('.xml') || href.endsWith('.css') || href.endsWith('.js')) continue;
    const normalized = href.endsWith('/') || href.endsWith('.html') ? href : `${href}/`;
    if (!urlSet.has(normalized) && !urlSet.has(href)) {
      brokenLinks.push({ from: rel, href });
    }
  }
}

// Parse sitemap-index.xml & child sitemaps
const sitemapIndexPath = path.join(root, 'sitemap-index.xml');
let sitemapUrls = new Set();
let sitemapErrors = [];

if (fs.existsSync(sitemapIndexPath)) {
  const idxXml = fs.readFileSync(sitemapIndexPath, 'utf-8');
  const childLocs = [...idxXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  for (const loc of childLocs) {
    const fileName = loc.replace(`${SITE_URL}/`, '');
    const childPath = path.join(root, fileName);
    if (!fs.existsSync(childPath)) {
      sitemapErrors.push(`Missing child sitemap: ${fileName}`);
      continue;
    }
    const childXml = fs.readFileSync(childPath, 'utf-8');
    const urls = [...childXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    for (const u of urls) {
      if (sitemapUrls.has(u)) sitemapErrors.push(`Duplicate sitemap URL: ${u}`);
      if (!u.startsWith(SITE_URL)) sitemapErrors.push(`Wrong host in sitemap: ${u}`);
      sitemapUrls.add(u);
    }
  }
} else {
  sitemapErrors.push('Missing sitemap-index.xml');
}

const missingInSitemap = [...indexableUrls].filter((u) => !sitemapUrls.has(u));
const extraInSitemap = [...sitemapUrls].filter((u) => !indexableUrls.has(u));

const pagefindOk = fs.existsSync(path.join(root, 'pagefind', 'pagefind.js'));
const robotsOk = fs.existsSync(path.join(root, 'robots.txt'));
const rssOk = fs.existsSync(path.join(root, 'rss.xml'));
const notFoundOk = fs.existsSync(path.join(root, '404.html'));

console.log(`\n=== 不跑路 站点构建验收报告 (${distDir}) ===\n`);
console.log(`HTML 总页数: ${htmlFiles.length}`);
console.log(`可索引页数: ${indexableUrls.size} | noindex 页数: ${noindexUrls.size}`);
console.log(`Sitemap URL 数: ${sitemapUrls.size}`);
console.log(`双向差集 (应索引但地图缺失): ${missingInSitemap.length}`);
console.log(`双向差集 (地图包含但不应索引): ${extraInSitemap.length}`);
console.log(`内部断链数: ${brokenLinks.length}`);
console.log(`Pagefind 索引: ${pagefindOk ? 'OK' : 'MISSING'}`);
console.log(`robots.txt: ${robotsOk ? 'OK' : 'MISSING'} | rss.xml: ${rssOk ? 'OK' : 'MISSING'} | 404.html: ${notFoundOk ? 'OK' : 'MISSING'}`);

if (missingInSitemap.length > 0) console.log('Missing in sitemap:', missingInSitemap);
if (extraInSitemap.length > 0) console.log('Extra in sitemap:', extraInSitemap);
if (brokenLinks.length > 0) console.log('Broken internal links:', brokenLinks.slice(0, 20));
if (sitemapErrors.length > 0) console.log('Sitemap errors:', sitemapErrors);

const isProd = distDir === 'dist-prod';
const hasErrors =
  brokenLinks.length > 0 ||
  sitemapErrors.length > 0 ||
  !pagefindOk ||
  !robotsOk ||
  !rssOk ||
  !notFoundOk ||
  (isProd && (missingInSitemap.length > 0 || extraInSitemap.length > 0));

fs.mkdirSync(path.resolve(process.cwd(), 'internal'), { recursive: true });
fs.writeFileSync(
  path.resolve(process.cwd(), `internal/site-audit-${distDir}.json`),
  JSON.stringify({
    distDir,
    htmlCount: htmlFiles.length,
    indexableCount: indexableUrls.size,
    noindexCount: noindexUrls.size,
    sitemapCount: sitemapUrls.size,
    missingInSitemap,
    extraInSitemap,
    brokenLinks,
    sitemapErrors,
    pagefindOk,
    robotsOk,
    rssOk,
    notFoundOk,
  }, null, 2)
);

if (hasErrors) {
  process.exitCode = 1;
}
