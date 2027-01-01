import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/posts',
    generateId: ({ entry }) => entry.replace(/\.md$/, '').replace(/[\\/]/g, '__'),
  }),
  schema: z.object({
    postSlug: z.string(),
    lang: z.enum(['en', 'fa', 'ar', 'ckb']),
    title: z.string(),
    excerpt: z.string(),
    date: z.coerce.date(),
    shift: z.enum(['news', 'tool']).default('news'),
    category: z.enum(['model', 'tool', 'research', 'ecosystem']),
    readingTime: z.number().int().min(1).default(3),
    cover: z.string(),
    featured: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
    tldr: z.array(z.string()).min(1).max(5),
    whyItMatters: z.string(),
    sourceName: z.string(),
    sourceUrl: z.string().url(),
    sources: z
      .array(
        z.object({
          label: z.string(),
          url: z.string().url(),
        })
      )
      .default([]),
    toolMeta: z
      .object({
        pricing: z.enum(['open-source', 'free', 'freemium', 'paid']),
        difficulty: z.enum(['beginner', 'intermediate', 'advanced']),
        bestFor: z.string(),
        demoUrl: z.string().url().optional(),
        repoUrl: z.string().url().optional(),
      })
      .optional(),
  }),
});

export const collections = { posts };
