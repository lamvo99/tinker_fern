/** Builds the local search index shared by the search page and homepage suggestions. */
import { getCollection } from 'astro:content';
import { PUBLISHED_TOOLS } from '../tools/registry';
import { CATEGORIES } from '../data/categories';
import { VERIFIED_APPS } from '../data/apps';
import type { SearchEntry } from './search';

export async function buildSearchIndex(): Promise<SearchEntry[]> {
  const [guides, comparisons] = await Promise.all([
    getCollection('guides').then((entries) => entries.filter((entry) => !entry.data.draft)),
    getCollection('compare').then((entries) => entries.filter((entry) => !entry.data.draft)),
  ]);

  return [
    ...VERIFIED_APPS.map((app) => ({
      id: `app-${app.slug}`,
      type: 'app' as const,
      title: app.name,
      description: app.tagline,
      url: `/apps/${app.slug}`,
      keywords: ['windows app', 'batch file renamer', 'rename files', 'namerly', 'software'],
      category: 'App',
    })),
    ...PUBLISHED_TOOLS.map((tool) => ({
      id: tool.id,
      type: 'tool' as const,
      title: tool.name,
      description: tool.shortDescription,
      url: `/tools/${tool.slug}`,
      keywords: [...tool.keywords, tool.category],
      category: CATEGORIES.find((category) => category.id === tool.category)?.name ?? '',
    })),
    ...guides.map((guide) => ({
      id: guide.id,
      type: 'guide' as const,
      title: guide.data.title,
      description: guide.data.description,
      url: `/guides/${guide.id}`,
      keywords: [guide.data.category, 'guide', 'article', ...(guide.data.keywords ?? [])],
      category: 'Guide',
    })),
    ...comparisons.map((entry) => ({
      id: entry.id,
      type: 'compare' as const,
      title: entry.data.title,
      description: entry.data.description,
      url: `/compare/${entry.id}`,
      keywords: ['comparison', 'alternative', 'batch file renamer', 'software'],
      category: 'Comparison',
    })),
    ...CATEGORIES.map((category) => ({
      id: category.id,
      type: 'category' as const,
      title: `${category.name} tools`,
      description: category.description,
      url: `/category/${category.slug}`,
      keywords: [category.name, 'category'],
      category: 'Category',
    })),
    {
      id: 'all-tools',
      type: 'page' as const,
      title: 'All tools',
      description: 'Browse the complete tool directory with category filters.',
      url: '/tools',
      keywords: ['directory', 'index', 'list'],
      category: 'Page',
    },
    {
      id: 'guides-index',
      type: 'page' as const,
      title: 'Guides',
      description: 'Practical explanations about image formats, data and design.',
      url: '/guides',
      keywords: ['articles', 'resources', 'learn'],
      category: 'Page',
    },
  ];
}
