import { execSync } from 'node:child_process';

console.log('[build:prod] Building production candidate into dist-prod with PUBLIC_INDEXABLE=true ...');
const env = {
  ...process.env,
  ASTRO_TELEMETRY_DISABLED: '1',
  PUBLIC_INDEXABLE: 'true',
  ASTRO_OUT_DIR: 'dist-prod',
};

const npx = process.platform === 'win32' ? 'npx.cmd' : 'npx';
execSync(`${npx} astro build`, { stdio: 'inherit', env });
execSync('node scripts/run-pagefind.mjs', { stdio: 'inherit', env });
console.log('[build:prod] Production candidate complete in dist-prod/');
