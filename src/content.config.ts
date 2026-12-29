import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    context: z.string(),
    summary: z.string(),
    tech: z.string(),
    order: z.number(),
    code: z.string().optional(),
    // true = the project gets its own page and is shown on the homepage
    page: z.boolean().default(false),
  }),
});

export const collections = { projects };
