import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../config/site';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = async () => {
  const guides = (await getCollection('guides'))
    .filter((guide) => !guide.data.draft)
    .sort((a, b) => (a.data.order ?? 99) - (b.data.order ?? 99));

  const items = guides
    .map((guide) => {
      const url = `${SITE.url}/guides/${guide.id}`;
      const published = guide.data.reviewed ? new Date(`${guide.data.reviewed}T00:00:00Z`) : null;
      return [
        '    <item>',
        `      <title>${escapeXml(guide.data.title)}</title>`,
        `      <link>${escapeXml(url)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(url)}</guid>`,
        `      <description>${escapeXml(guide.data.description)}</description>`,
        published ? `      <pubDate>${published.toUTCString()}</pubDate>` : '',
        '    </item>',
      ]
        .filter(Boolean)
        .join('\n');
    })
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`${SITE.name} guides`)}</title>
    <link>${escapeXml(`${SITE.url}/guides`)}</link>
    <description>${escapeXml('Practical, original guides about images, data, design and everyday digital tasks.')}</description>
    <language>en</language>
    <atom:link href="${escapeXml(`${SITE.url}/rss.xml`)}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
