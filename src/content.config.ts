import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const microtrends = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/microtrends' }),
  schema: z.object({
    title: z.string(),
    signal: z.string(),
    category: z.string(),
    confidence: z.enum(['emerging', 'growing', 'accelerating']),
    timeHorizon: z.string(),
    date: z.coerce.date(),
    evidence: z.string(),
    counter: z.string(),
    implication: z.string(),
    sources: z.array(z.string()),
  }),
});

export const collections = { microtrends };
