import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

const isProdIndexable = process.env.PUBLIC_INDEXABLE === 'true';
const outDir = process.env.ASTRO_OUT_DIR || './dist';

// Excluded non-indexable paths from XML sitemap
const EXCLUDED_SITEMAP_PATHS = [
  '/search/',
  '/404/',
  '/404.html',
  '/sitemap/',
];

export default defineConfig({
  site: 'https://bupaolu.mom',
  output: 'static',
  outDir,
  trailingSlash: 'always',
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto',
  },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname;
        return !EXCLUDED_SITEMAP_PATHS.some((excluded) => pathname === excluded || pathname.startsWith(excluded));
      },
      changefreq: 'weekly',
      priority: 0.7,
      serialize(item) {
        if (item.url === 'https://bupaolu.mom/') {
          item.priority = 1.0;
          item.changefreq = 'daily';
        } else if (
          item.url.includes('/airport-recommend/') ||
          item.url.includes('/ladder-recommend/') ||
          item.url.includes('/long-term/') ||
          item.url.includes('/avoid-pitfalls/') ||
          item.url.includes('/2027/') ||
          item.url.includes('/service-status/')
        ) {
          item.priority = 0.9;
        }
        if (isProdIndexable) {
          item.lastmod = '2026-12-13';
        }
        return item;
      },
    }),
  ],
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
      wrap: true,
    },
  },
});
