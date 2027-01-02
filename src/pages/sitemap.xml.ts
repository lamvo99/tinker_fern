import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../config/site';
import { CATEGORIES } from '../data/categories';
import { VERIFIED_APPS } from '../data/apps';
import { PUBLISHED_TOOLS } from '../tools/registry';
import { LOCALES, localizedPath } from '../i18n/config';
import { AHATROVE_LOCALE_ORDER, AHATROVE_POLICY_PATHS, getAhatroveAlternates } from '../data/ahatrove-privacy';

interface SitemapEntry {
  path: string;
  lastmod: string;
  alternates?: Array<{ hreflang: string; href: string }>;
}

function escapeXml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export const GET: APIRoute = async () => {
  const guides = (await getCollection('guides')).filter((guide) => !guide.data.draft);
  const comparisons = (await getCollection('compare')).filter((entry) => !entry.data.draft);
  const latestAppVerified = VERIFIED_APPS.map((app) => app.verifiedAt ?? SITE.contentReviewedAt)
    .sort()
    .at(-1);
  const homeAlternates = [
    ...LOCALES.map((locale) => ({ hreflang: locale.hreflang, href: `${SITE.url}${localizedPath(locale.code)}` })),
    { hreflang: 'x-default', href: `${SITE.url}/` },
  ];
  const civimorphPolicyAlternates = [
    { hreflang: 'en', href: `${SITE.url}/privacy/civimorph` },
    { hreflang: 'vi', href: `${SITE.url}/vi/privacy/civimorph` },
    { hreflang: 'x-default', href: `${SITE.url}/privacy/civimorph` },
  ];
  const ahatrovePolicyAlternates = getAhatroveAlternates();
  const entries: SitemapEntry[] = [
    { path: '/', lastmod: SITE.contentReviewedAt, alternates: homeAlternates },
    ...LOCALES.filter((locale) => locale.code !== 'en').map((locale) => ({
      path: `/${locale.path}`,
      lastmod: SITE.contentReviewedAt,
      alternates: homeAlternates,
    })),
    { path: '/tools', lastmod: SITE.contentReviewedAt },
    { path: '/pdf-tools', lastmod: '2026-12-28' },
    { path: '/private-tools', lastmod: '2026-12-07' },
    { path: '/namerly-privacy-policy', lastmod: '2026-12-15' },
    { path: '/privacy/apps', lastmod: '2027-01-02' },
    ...AHATROVE_LOCALE_ORDER.map((locale) => ({
      path: AHATROVE_POLICY_PATHS[locale],
      lastmod: '2027-01-02',
      alternates: ahatrovePolicyAlternates,
    })),
    { path: '/privacy/aquamonitor', lastmod: '2027-01-02' },
    { path: '/privacy/batchlume', lastmod: '2026-12-21' },
    { path: '/privacy/bioterralab', lastmod: '2027-01-01' },
    { path: '/privacy/bodhipath', lastmod: '2027-01-02' },
    { path: '/privacy/brewery-logbook', lastmod: '2027-01-02' },
    { path: '/privacy/depositproof', lastmod: '2027-01-02' },
    { path: '/privacy/firstaidnow', lastmod: '2027-01-02' },
    { path: '/privacy/life-explorer', lastmod: '2027-01-02' },
    { path: '/privacy/movekit', lastmod: '2027-01-02' },
    { path: '/privacy/reeflens', lastmod: '2027-01-02' },
    { path: '/privacy/sdsstation', lastmod: '2027-01-02' },
    { path: '/privacy/sheetneat', lastmod: '2027-01-02' },
    { path: '/privacy/skillcheck', lastmod: '2027-01-02' },
    {
      path: '/privacy/civimorph',
      lastmod: '2026-12-30',
      alternates: civimorphPolicyAlternates,
    },
    {
      path: '/vi/privacy/civimorph',
      lastmod: '2026-12-30',
      alternates: civimorphPolicyAlternates,
    },
    ...CATEGORIES.map((category) => ({
      path: `/category/${category.slug}`,
      lastmod:
        PUBLISHED_TOOLS.filter((tool) => tool.category === category.id)
          .map((tool) => tool.reviewedAt)
          .sort()
          .at(-1) ?? SITE.contentReviewedAt,
    })),
    ...PUBLISHED_TOOLS.map((tool) => ({ path: `/tools/${tool.slug}`, lastmod: tool.reviewedAt })),
    { path: '/tools/image-compressor/100kb', lastmod: '2026-12-07' },
    { path: '/tools/image-compressor/200kb', lastmod: '2026-12-07' },
    { path: '/tools/image-compressor/500kb', lastmod: '2026-12-07' },
    {
      path: '/guides',
      lastmod:
        guides
          .map((guide) => guide.data.reviewed ?? SITE.contentReviewedAt)
          .sort()
          .at(-1) ?? SITE.contentReviewedAt,
    },
    ...guides.map((guide) => ({
      path: `/guides/${guide.id}`,
      lastmod: guide.data.reviewed ?? SITE.contentReviewedAt,
    })),
    ...comparisons.map((entry) => ({
      path: `/compare/${entry.id}`,
      lastmod: entry.data.reviewed ?? SITE.contentReviewedAt,
    })),
    { path: '/about', lastmod: SITE.contentReviewedAt },
    { path: '/contact', lastmod: SITE.contentReviewedAt },
    { path: '/privacy', lastmod: '2027-01-02' },
    { path: '/terms', lastmod: SITE.contentReviewedAt },
    ...(VERIFIED_APPS.length > 0
      ? [
          { path: '/apps', lastmod: latestAppVerified ?? SITE.contentReviewedAt },
          ...VERIFIED_APPS.map((app) => ({
            path: `/apps/${app.slug}`,
            lastmod: app.verifiedAt ?? SITE.contentReviewedAt,
          })),
        ]
      : []),
  ];

  const seen = new Set<string>();
  const unique = entries.filter((entry) => {
    if (seen.has(entry.path)) return false;
    seen.add(entry.path);
    return true;
  });

  const urls = unique
    .map(
      (entry) => `  <url>
    <loc>${escapeXml(`${SITE.url}${entry.path === '/' ? '/' : entry.path}`)}</loc>
    <lastmod>${entry.lastmod}</lastmod>
${(entry.alternates ?? [])
  .map(
    (alternate) =>
      `    <xhtml:link rel="alternate" hreflang="${escapeXml(alternate.hreflang)}" href="${escapeXml(alternate.href)}" />`,
  )
  .join('\n')}
  </url>`,
    )
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
