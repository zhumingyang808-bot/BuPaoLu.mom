import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const USER_DIR = path.join(process.env.TEMP || '.', 'chrome-cdp-bpl');
const PORT = 9223;
const URL = 'http://127.0.0.1:4321/';
const WIDTHS = [320, 360, 375, 390, 414, 430, 768, 1024, 1280, 1366, 1440, 1920];

fs.mkdirSync(USER_DIR, { recursive: true });
const chrome = spawn(CHROME, [
  '--headless=new',
  '--no-sandbox',
  '--disable-gpu',
  `--user-data-dir=${USER_DIR}`,
  `--remote-debugging-port=${PORT}`,
  URL,
]);

await new Promise((r) => setTimeout(r, 2000));

async function main() {
  const listRes = await fetch(`http://127.0.0.1:${PORT}/json/list`);
  const targets = await listRes.json();
  const page = targets.find((t) => t.type === 'page');
  if (!page) throw new Error('No page target found');

  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((res, rej) => {
    ws.addEventListener('open', res);
    ws.addEventListener('error', rej);
  });

  let id = 1;
  const send = (method, params = {}) =>
    new Promise((res) => {
      const myId = id++;
      const handler = (ev) => {
        const data = JSON.parse(ev.data);
        if (data.id === myId) {
          ws.removeEventListener('message', handler);
          res(data.result);
        }
      };
      ws.addEventListener('message', handler);
      ws.send(JSON.stringify({ id: myId, method, params }));
    });

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Page.navigate', { url: URL });
  await new Promise((r) => setTimeout(r, 1500));

  console.log('WIDTH\tSCROLL\tOVERFLOW\tCULPRIT');
  for (const w of WIDTHS) {
    const h = w < 768 ? 844 : 900;
    await send('Emulation.setDeviceMetricsOverride', {
      width: w,
      height: h,
      deviceScaleFactor: 1,
      mobile: w < 768,
    });
    await new Promise((r) => setTimeout(r, 250));
    const evalRes = await send('Runtime.evaluate', {
      expression: `(() => {
        const sw = document.documentElement.scrollWidth;
        const iw = window.innerWidth;
        let culprits = [];
        if (sw > iw) {
          for (const el of document.querySelectorAll('*')) {
            const rect = el.getBoundingClientRect();
            if (rect.right > iw + 1) {
              const s = getComputedStyle(el);
              if (s.position === 'fixed' || s.position === 'absolute') continue;
              culprits.push(el.tagName + '.' + (el.className?.toString?.().split(' ').slice(0,2).join('.') || '') + '(' + Math.round(rect.right) + ')');
              if (culprits.length >= 3) break;
            }
          }
        }
        return JSON.stringify({ sw, iw, diff: sw - iw, culprits });
      })()`,
      returnByValue: true,
    });
    const info = JSON.parse(evalRes.result.value);
    console.log(`${w}px\t${info.sw}px\t${info.diff > 0 ? 'YES (+' + info.diff + ')' : 'NO'}\t${info.culprits.join(', ')}`);
  }

  ws.close();
}

try {
  await main();
} finally {
  chrome.kill();
}
