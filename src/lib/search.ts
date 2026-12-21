/** Deterministic local search and tool filtering (no network, no fuzzy magic). */
import type { ToolDefinition } from '../tools/registry';
import type { CategoryId } from '../data/categories';

export interface SearchEntry {
  id: string;
  type: 'tool' | 'guide' | 'category' | 'page' | 'app' | 'compare';
  title: string;
  description: string;
  url: string;
  keywords?: string[];
  category?: string;
}

export function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function scoreEntry(entry: SearchEntry, terms: string[]): number {
  const title = normalize(entry.title);
  const description = normalize(entry.description);
  const keywords = (entry.keywords ?? []).map(normalize).join(' ');
  const category = normalize(entry.category ?? '');
  const haystack = `${title} ${description} ${keywords} ${category}`;
  if (!terms.every((term) => haystack.includes(term))) return 0;

  let score = 1;
  for (const term of terms) {
    if (title === term) score += 12;
    else if (title.startsWith(term)) score += 8;
    else if (title.includes(term)) score += 5;
    if (keywords.includes(term)) score += 3;
    if (description.includes(term)) score += 1;
  }
  return score;
}

export function searchEntries(entries: SearchEntry[], query: string, limit = 30): SearchEntry[] {
  const trimmed = normalize(query);
  if (!trimmed) return [];
  const terms = trimmed.split(' ').filter(Boolean);
  if (terms.length === 0) return [];

  return entries
    .map((entry) => ({ entry, score: scoreEntry(entry, terms) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title))
    .slice(0, limit)
    .map(({ entry }) => entry);
}

export interface ToolFilterOptions {
  query?: string;
  category?: CategoryId | 'all';
  sort?: 'popular' | 'name';
}

export function filterTools(tools: ToolDefinition[], options: ToolFilterOptions = {}): ToolDefinition[] {
  const { query = '', category = 'all', sort = 'popular' } = options;
  const normalizedQuery = normalize(query);

  const filtered = tools.filter((tool) => {
    if (category !== 'all' && tool.category !== category) return false;
    if (!normalizedQuery) return true;
    const haystack = normalize(
      `${tool.name} ${tool.shortDescription} ${tool.keywords.join(' ')} ${tool.category} ${tool.seo.description}`,
    );
    return normalizedQuery.split(' ').every((term) => haystack.includes(term));
  });

  return filtered.sort((a, b) => {
    if (sort === 'name') return a.name.localeCompare(b.name);
    return a.popularity - b.popularity;
  });
}
