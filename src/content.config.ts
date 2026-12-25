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
    category: z.enum(['images', 'data', 'design', 'workflow', 'software']),
    relatedTools: z.array(z.string()).default([]),
    /** Verified app IDs whose product page should be shown with this guide. */
    relatedApps: z.array(z.string()).default([]),
    /** Primary/secondary search terms exposed in structured data and site search. */
    keywords: z.array(z.string().min(2)).max(12).optional(),
    /** Software profiled by a launch or review article, used in Article JSON-LD. */
    subject: z.object({ name: z.string().min(2), url: z.string().url() }).optional(),
    order: z.number().int().nonnegative().optional(),
  }),
});

const compare = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/compare' }),
  schema: z.object({
    title: z.string().min(10),
    /** Short SEO title (<= 47 chars); the H1 uses the full title. */
    seoTitle: z.string().max(47).optional(),
    description: z.string().min(40),
    draft: z.boolean().optional(),
    reviewed: z.string().optional(),
    relatedTools: z.array(z.string()).default([]),
    relatedApps: z.array(z.string()).default([]),
  }),
});

export const collections = { guides, compare };
