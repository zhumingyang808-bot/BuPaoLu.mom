import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const articles = await getCollection('articles');
  const urlOf = (a: (typeof articles)[number]) => {
    if (a.data.category === 'pillar') return `/${a.id === '2027-guide' ? '2027' : a.id}/`;
    if (a.id === 'service-status') return '/service-status/';
    if (a.data.category === 'review') return `/reviews/${a.id}/`;
    if (a.data.category === 'client') return `/clients/${a.id}/`;
    if (a.data.category === 'troubleshooting') return `/troubleshooting/${a.id}/`;
    return `/knowledge/${a.id}/`;
  };

  return rss({
    title: `${SITE.name}｜稳定机场推荐与长期使用指南`,
    description: SITE.description,
    site: context.site || SITE.url,
    items: articles
      .sort((a, b) => a.data.order - b.data.order)
      .map((post) => ({
        title: post.data.title,
        pubDate: new Date(post.data.pubDate),
        description: post.data.description,
        link: urlOf(post),
      })),
  });
}
