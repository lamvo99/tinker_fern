import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import sharp from 'sharp';
import { CATEGORIES } from '../../data/categories';
import { VERIFIED_APPS } from '../../data/apps';
import { PUBLISHED_TOOLS } from '../../tools/registry';
import { ogSvg, type OgTemplate } from '../../lib/og';

interface OgProps extends OgTemplate {
  slug: string;
}

export const getStaticPaths: GetStaticPaths = async () => {
  const guides = (await getCollection('guides')).filter((guide) => !guide.data.draft);
  const comparisons = (await getCollection('compare')).filter((entry) => !entry.data.draft);
  return [
    ...VERIFIED_APPS.map((app) => ({
      params: { slug: `app-${app.slug}` },
      props: { title: app.name, subtitle: app.tagline, kind: 'App' as const },
    })),
    ...comparisons.map((entry) => ({
      params: { slug: `compare-${entry.id}` },
      props: {
        title: entry.data.seoTitle ?? entry.data.title,
        subtitle: entry.data.description,
        kind: 'Compare' as const,
      },
    })),
    ...PUBLISHED_TOOLS.map((tool) => ({
      params: { slug: `tool-${tool.slug}` },
      props: { title: tool.name, subtitle: tool.shortDescription, kind: 'Tool' as const },
    })),
    ...CATEGORIES.map((category) => ({
      params: { slug: `category-${category.slug}` },
      props: { title: `${category.name} tools`, subtitle: category.description, kind: 'Category' as const },
    })),
    ...guides.map((guide) => ({
      params: { slug: `guide-${guide.id}` },
      props: {
        title: guide.data.seoTitle ?? guide.data.title,
        subtitle: guide.data.description,
        kind: 'Guide' as const,
      },
    })),
  ];
};

export const GET: APIRoute = async ({ props }) => {
  const { title, subtitle, kind } = props as OgProps;
  const svg = ogSvg({ title, subtitle, kind });
  const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
  return new Response(new Uint8Array(png), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=604800',
    },
  });
};
