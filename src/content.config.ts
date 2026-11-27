import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    lang: z.enum(['en', 'es']),
    translationKey: z.string().optional(),
    tags: z.array(z.string()).max(3).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { writing };
