import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(process.cwd(), 'dist-prod');
const walk = (d, list = []) => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const f = path.join(d, e.name);
    if (e.isDirectory() && e.name !== 'pagefind') walk(f, list);
    else if (e.name.endsWith('.html')) list.push(f);
  }
  return list;
};

const files = walk(root);
const titles = new Map();
const descs = new Map();
const duplicates = [];
let jsonLdErrors = 0;

for (const f of files) {
  const rel = path.relative(root, f).replace(/\\/g, '/');
  const html = fs.readFileSync(f, 'utf-8');
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : '';
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  const desc = descMatch ? descMatch[1].trim() : '';
  const h1Matches = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)];

  if (titles.has(title)) duplicates.push({ type: 'title', value: title, a: titles.get(title), b: rel });
  else titles.set(title, rel);

  if (desc && descs.has(desc)) duplicates.push({ type: 'description', value: desc, a: descs.get(desc), b: rel });
  else if (desc) descs.set(desc, rel);

  // Check JSON-LD validity
  for (const m of html.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    try { JSON.parse(m[1]); } catch { jsonLdErrors++; }
  }

  if (rel === 'index.html' || rel === '2027/index.html' || rel === 'ladder-recommend/index.html' || rel === 'airport-recommend/index.html' || rel === 'rankings/index.html') {
    const canon = (html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i) || [])[1];
    const h1Text = h1Matches.map((m) => m[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim());
    console.log(`\n[${rel}]`);
    console.log(`  Title (${title.length}): ${title}`);
    console.log(`  H1 count: ${h1Matches.length} -> ${JSON.stringify(h1Text)}`);
    console.log(`  Desc: ${desc}`);
    console.log(`  Canonical: ${canon}`);
  }
}

console.log(`\nTotal HTML scanned: ${files.length}`);
console.log(`Duplicate titles/descriptions: ${duplicates.length}`);
if (duplicates.length) console.log(duplicates);
console.log(`JSON-LD parse errors: ${jsonLdErrors}`);
if (duplicates.length || jsonLdErrors) process.exitCode = 1;
