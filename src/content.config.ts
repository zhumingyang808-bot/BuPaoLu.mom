import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articleSchema = z.object({
  title: z.string(),
  seoTitle: z.string().optional(),
  description: z.string(),
  pubDate: z.string(),
  updatedDate: z.string(),
  category: z.enum(['pillar', 'review', 'decision', 'knowledge', 'client', 'troubleshooting']),
  categoryLabel: z.string(),
  coverImage: z.string().optional(),
  coverAlt: z.string().optional(),
  brandId: z.string().optional(),
  readingTime: z.string().default('10 分钟'),
  targetKeywords: z.array(z.string()).default([]),
  faqs: z
    .array(
      z.object({
        q: z.string(),
        a: z.string(),
      })
    )
    .default([]),
  relatedLinks: z
    .array(
      z.object({
        title: z.string(),
        href: z.string(),
        desc: z.string().optional(),
      })
    )
    .default([]),
  summaryAnswer: z.string().optional(),
  order: z.number().default(100),
});

const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
  schema: articleSchema,
});

export const collections = { articles };
