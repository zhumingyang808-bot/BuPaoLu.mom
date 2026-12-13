import fs from 'node:fs';
import path from 'node:path';

const HOST = 'bupaolu.mom';
const KEY = '896baab1025640df58f2d3abc016f741';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_PATH = path.resolve(process.cwd(), 'dist-prod/sitemap-0.xml');

if (!fs.existsSync(SITEMAP_PATH)) {
  console.error('[indexnow] dist-prod/sitemap-0.xml not found. Run npm run build:prod first.');
  process.exit(1);
}

const xml = fs.readFileSync(SITEMAP_PATH, 'utf-8');
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList,
};

console.log(`[indexnow] Submitting ${urlList.length} URLs for ${HOST} ...`);
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

console.log(`[indexnow] HTTP ${res.status} ${res.statusText}`);
if (!res.ok) {
  console.log(await res.text());
  process.exitCode = 1;
}
