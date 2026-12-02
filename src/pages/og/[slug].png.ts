import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import sharp from 'sharp';
import { CATEGORIES } from '../../data/categories';
import { PUBLISHED_TOOLS } from '../../tools/registry';
import { ogSvg, type OgTemplate } from '../../lib/og';

interface OgProps extends OgTemplate {
  slug: string;
}

export const getStaticPaths: GetStaticPaths = async () => {
  const guides = (await getCollection('guides')).filter((guide) => !guide.data.draft);
  return [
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
