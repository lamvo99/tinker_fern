import { searchEntries, type SearchEntry } from './search';
import { createSearchKindBadge, searchKindFor } from './search-kind';

export interface SearchAutocompleteOptions {
  form: HTMLFormElement;
  input: HTMLInputElement;
  entries: SearchEntry[];
  limit?: number;
  minChars?: number;
  /** Show a "Search for …" fallback when no direct match exists. */
  fallback?: boolean;
}

export interface SearchAutocompleteController {
  close: () => void;
  refresh: () => void;
}

let autocompleteCounter = 0;

/** Accessible local search suggestions with mouse + keyboard navigation. */
export function mountSearchAutocomplete(options: SearchAutocompleteOptions): SearchAutocompleteController {
  const { form, input, entries, limit = 6, minChars = 2, fallback = true } = options;
  const list = document.createElement('div');
  list.className = 'search-autocomplete';
  list.id = `search-autocomplete-${(autocompleteCounter += 1)}`;
  list.setAttribute('role', 'listbox');
  list.setAttribute('aria-label', 'Search suggestions');
  list.hidden = true;
  form.append(list);

  input.setAttribute('role', 'combobox');
  input.setAttribute('aria-autocomplete', 'list');
  input.setAttribute('aria-expanded', 'false');
  input.setAttribute('aria-controls', list.id);
  input.setAttribute('aria-haspopup', 'listbox');

  let current: SearchEntry[] = [];
  let activeIndex = -1;

  const optionLinks = (): HTMLAnchorElement[] =>
    Array.from(list.querySelectorAll<HTMLAnchorElement>('[data-search-suggestion]'));

  const setExpanded = (open: boolean): void => {
    input.setAttribute('aria-expanded', String(open));
  };

  const close = (): void => {
    list.hidden = true;
    list.textContent = '';
    current = [];
    activeIndex = -1;
    setExpanded(false);
    input.removeAttribute('aria-activedescendant');
  };

  const setActive = (index: number): void => {
    const links = optionLinks();
    if (links.length === 0) return;
    activeIndex = Math.max(0, Math.min(links.length - 1, index));
    links.forEach((link, linkIndex) => {
      const active = linkIndex === activeIndex;
      link.classList.toggle('is-active', active);
      link.setAttribute('aria-selected', String(active));
    });
    const activeLink = links[activeIndex];
    if (activeLink) {
      input.setAttribute('aria-activedescendant', activeLink.id);
      activeLink.scrollIntoView({ block: 'nearest' });
    }
  };

  const render = (query: string): void => {
    const matches = searchEntries(entries, query, limit);
    activeIndex = -1;
    input.removeAttribute('aria-activedescendant');
    list.textContent = '';
    if (matches.length === 0 && !fallback) {
      current = [];
      list.hidden = true;
      setExpanded(false);
      return;
    }
    current =
      matches.length > 0
        ? matches
        : [
            {
              id: `search-${query}`,
              type: 'page',
              title: `Search for “${query}”`,
              description: 'See all matching tools, guides and categories.',
              url: `/search?q=${encodeURIComponent(query)}`,
              category: 'Search',
            },
          ];
    const optionsId = list.id;
    current.forEach((entry, index) => {
      const meta = searchKindFor(entry.type);
      const link = document.createElement('a');
      link.className = `search-autocomplete-item search-kind--${meta.tone}`;
      link.href = entry.url;
      link.id = `${optionsId}-option-${index}`;
      link.dataset.searchSuggestion = 'true';
      link.setAttribute('role', 'option');
      link.setAttribute('aria-selected', 'false');
      link.tabIndex = -1;

      const copy = document.createElement('span');
      copy.className = 'search-autocomplete-copy';
      const title = document.createElement('span');
      title.className = 'search-autocomplete-title';
      title.textContent = entry.title;
      const description = document.createElement('span');
      description.className = 'search-autocomplete-desc';
      description.textContent = entry.description;
      copy.append(title, description);
      link.append(createSearchKindBadge(entry.type), copy);

      link.addEventListener('mousedown', (event) => event.preventDefault());
      link.addEventListener('click', () => close());
      list.append(link);
    });
    list.hidden = false;
    setExpanded(true);
  };

  const update = (): void => {
    const query = input.value.trim();
    if (query.length < minChars) {
      close();
      return;
    }
    render(query);
  };

  input.addEventListener('input', update);

  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      if (list.hidden || current.length === 0) {
        const query = input.value.trim();
        if (query.length < minChars) return;
        render(query);
      }
      if (current.length === 0) return;
      event.preventDefault();
      if (event.key === 'ArrowDown') {
        setActive(activeIndex < 0 ? 0 : (activeIndex + 1) % current.length);
      } else {
        setActive(activeIndex <= 0 ? current.length - 1 : activeIndex - 1);
      }
      return;
    }
    if (event.key === 'Escape') {
      if (!list.hidden) {
        event.preventDefault();
        close();
      }
      return;
    }
    if (event.key === 'Enter' && activeIndex >= 0) {
      const selected = current[activeIndex];
      if (selected) {
        event.preventDefault();
        window.location.href = selected.url;
      }
    }
  });

  form.addEventListener('submit', () => close());

  input.addEventListener('blur', () => {
    window.setTimeout(() => {
      if (!form.contains(document.activeElement)) close();
    }, 80);
  });

  document.addEventListener('pointerdown', (event) => {
    if (!form.contains(event.target as Node)) close();
  });

  return { close, refresh: update };
}
