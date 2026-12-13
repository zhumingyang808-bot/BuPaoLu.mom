import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const artDir = path.resolve(process.cwd(), 'src/assets/art');
const outDir = path.resolve(process.cwd(), 'public/images');
fs.mkdirSync(outDir, { recursive: true });

const srcLighthouse = path.join(artDir, 'cover-avoid-pitfalls.jpg');
const srcSunrise = path.join(artDir, 'banner-2027-sunrise.jpg');
const srcHarbor = path.join(artDir, 'cover-troubleshooting.jpg');

// 1. Desktop Hero (1920x1080): flop lighthouse to right, subtle dark left atmospheric veil for crisp headline contrast
const leftVeilSvg = Buffer.from(`
<svg width="1920" height="1080" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="lv" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#0B2034" stop-opacity="0.72"/>
      <stop offset="40%" stop-color="#0B2034" stop-opacity="0.45"/>
      <stop offset="68%" stop-color="#0B2034" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#0B2034" stop-opacity="0.12"/>
    </linearGradient>
    <linearGradient id="bv" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0B2034" stop-opacity="0.38"/>
      <stop offset="55%" stop-color="#0B2034" stop-opacity="0"/>
      <stop offset="100%" stop-color="#0B2034" stop-opacity="0.62"/>
    </linearGradient>
  </defs>
  <rect width="1920" height="1080" fill="url(#lv)"/>
  <rect width="1920" height="1080" fill="url(#bv)"/>
</svg>`);

await sharp(srcLighthouse)
  .flop()
  .resize(1920, 1080, { fit: 'cover', position: 'center' })
  .modulate({ brightness: 0.96, saturation: 1.06 })
  .composite([{ input: leftVeilSvg, blend: 'over' }])
  .webp({ quality: 84 })
  .toFile(path.join(outDir, 'hero-desktop.webp'));

await sharp(srcLighthouse)
  .flop()
  .resize(1280, 720, { fit: 'cover', position: 'center' })
  .modulate({ brightness: 0.96, saturation: 1.06 })
  .webp({ quality: 82 })
  .toFile(path.join(outDir, 'hero-desktop-1280.webp'));

// 2. Mobile Hero (780x1386 vertical): extended starry deep-navy sky at top + lighthouse placed cleanly in lower region
const mobileSkyBg = Buffer.from(`
<svg width="780" height="1386" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#081726"/>
      <stop offset="42%" stop-color="#0B2034"/>
      <stop offset="68%" stop-color="#17344A"/>
      <stop offset="100%" stop-color="#0B2034"/>
    </linearGradient>
    <radialGradient id="aur" cx="65%" cy="32%" r="55%">
      <stop offset="0%" stop-color="#43C7B6" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#43C7B6" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="780" height="1386" fill="url(#sky)"/>
  <rect width="780" height="1386" fill="url(#aur)"/>
  <circle cx="120" cy="95" r="1.4" fill="#FBFAF6" fill-opacity="0.65"/>
  <circle cx="240" cy="180" r="1.2" fill="#D5E9EF" fill-opacity="0.5"/>
  <circle cx="480" cy="110" r="1.8" fill="#FBFAF6" fill-opacity="0.72"/>
  <circle cx="660" cy="210" r="1.3" fill="#43C7B6" fill-opacity="0.65"/>
  <circle cx="380" cy="290" r="1.1" fill="#FBFAF6" fill-opacity="0.45"/>
  <circle cx="160" cy="340" r="1.6" fill="#FBFAF6" fill-opacity="0.55"/>
</svg>`);

const lighthouseSlice = await sharp(srcLighthouse)
  .flop()
  .resize(1380, 776, { fit: 'cover' })
  .extract({ left: 520, top: 0, width: 780, height: 776 })
  .composite([
    {
      input: Buffer.from(`
        <svg width="780" height="776" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#0B2034" stop-opacity="1"/>
              <stop offset="22%" stop-color="#0B2034" stop-opacity="0"/>
              <stop offset="86%" stop-color="#0B2034" stop-opacity="0"/>
              <stop offset="100%" stop-color="#0B2034" stop-opacity="0.75"/>
            </linearGradient>
          </defs>
          <rect width="780" height="776" fill="url(#fade)"/>
        </svg>`),
      blend: 'over',
    },
  ])
  .toBuffer();

await sharp(mobileSkyBg)
  .composite([{ input: lighthouseSlice, top: 560, left: 0 }])
  .webp({ quality: 82 })
  .toFile(path.join(outDir, 'hero-mobile.webp'));

// 3. Optimized WebP topic banners
await sharp(srcSunrise)
  .resize(1600, 900, { fit: 'cover' })
  .webp({ quality: 82 })
  .toFile(path.join(outDir, 'banner-2027-sunrise.webp'));

await sharp(srcLighthouse)
  .resize(1400, 788, { fit: 'cover' })
  .webp({ quality: 82 })
  .toFile(path.join(outDir, 'cover-avoid-pitfalls.webp'));

await sharp(srcHarbor)
  .resize(1400, 788, { fit: 'cover' })
  .webp({ quality: 82 })
  .toFile(path.join(outDir, 'cover-troubleshooting.webp'));

// 4. OG Share image (1200x630)
await sharp(srcLighthouse)
  .flop()
  .resize(1200, 630, { fit: 'cover', position: 'center' })
  .composite([
    {
      input: Buffer.from(`
        <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="og" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#0B2034" stop-opacity="0.88"/>
              <stop offset="56%" stop-color="#0B2034" stop-opacity="0.52"/>
              <stop offset="100%" stop-color="#0B2034" stop-opacity="0.1"/>
            </linearGradient>
          </defs>
          <rect width="1200" height="630" fill="url(#og)"/>
          <rect x="64" y="176" width="56" height="4" rx="2" fill="#F4B95F"/>
          <text x="64" y="256" fill="#FBFAF6" font-family="Microsoft YaHei, sans-serif" font-size="76" font-weight="700" letter-spacing="8">不跑路</text>
          <text x="64" y="324" fill="#43C7B6" font-family="Microsoft YaHei, sans-serif" font-size="30" font-weight="600">选得安心 · 用得长久</text>
          <text x="64" y="388" fill="#D5E9EF" font-family="Microsoft YaHei, sans-serif" font-size="24">稳定机场推荐 · 品牌观察档案 · 长期选购与避坑指南</text>
          <text x="64" y="458" fill="#F4B95F" font-family="Consolas, monospace" font-size="22">https://bupaolu.mom</text>
        </svg>`),
      blend: 'over',
    },
  ])
  .jpeg({ quality: 88 })
  .toFile(path.join(outDir, 'og-share.jpg'));

// 5. Apple Touch Icon (180x180 PNG from SVG mark)
const markSvg = fs.readFileSync(path.resolve(process.cwd(), 'public/logo-mark.svg'));
await sharp(markSvg).resize(180, 180).png().toFile(path.resolve(process.cwd(), 'public/apple-touch-icon.png'));

console.log('[assets] Generated optimized hero, banners, OG share card, and apple-touch-icon.');
