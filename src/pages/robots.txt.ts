import type { APIRoute } from 'astro';
import { IS_INDEXABLE, SITE } from '../data/site';

export const GET: APIRoute = () => {
  const body = IS_INDEXABLE
    ? `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap-index.xml\n`
    : `User-agent: *\nAllow: /\n\n# Preview build: pages serve meta noindex,follow\nSitemap: ${SITE.url}/sitemap-index.xml\n`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
