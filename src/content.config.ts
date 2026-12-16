import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum([
      'core',
      'review',
      'comparison',
      'budget',
      'device',
      'wiki',
      'troubleshoot',
      'ai-media',
      'risk',
    ]),
    categoryLabel: z.string(),
    publishedAt: z.string(),
    updatedAt: z.string(),
    featured: z.boolean().default(false),
    brandId: z.string().optional(),
    minChars: z.number().default(3500),
    keywords: z.array(z.string()).default([]),
    faqs: z
      .array(
        z.object({
          q: z.string(),
          a: z.string(),
        })
      )
      .default([]),
  }),
});

export const collections = { articles };
