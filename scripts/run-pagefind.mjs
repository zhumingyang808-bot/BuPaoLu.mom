import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const outDir = process.env.ASTRO_OUT_DIR || 'dist';
const target = path.resolve(process.cwd(), outDir);

if (!fs.existsSync(target)) {
  console.error(`[pagefind] output dir not found: ${target}`);
  process.exit(1);
}

const npx = process.platform === 'win32' ? 'npx.cmd' : 'npx';
console.log(`[pagefind] Indexing ${target} ...`);
execSync(`${npx} pagefind --site "${outDir}"`, { stdio: 'inherit' });
console.log('[pagefind] Done.');
