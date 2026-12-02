import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string().min(10),
    /** Short SEO title (<= 47 chars); the H1 uses the full title. */
    seoTitle: z.string().max(47).optional(),
    description: z.string().min(40),
    /** Draft guides are not generated, listed, searched or added to the sitemap. */
    draft: z.boolean().optional(),
    /** Only set when a human actually reviewed the article. */
    reviewed: z.string().optional(),
    category: z.enum(['images', 'data', 'design', 'workflow']),
    relatedTools: z.array(z.string()).min(1),
    order: z.number().int().nonnegative().optional(),
  }),
});

export const collections = { guides };
