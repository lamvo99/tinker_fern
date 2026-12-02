import { countStatistics, DEFAULT_LIMITS, formatSummary, limitStatus, type TextStatistics } from './logic';
import { copyTextToClipboard } from '../../lib/download';
import { debounce, el, formatBytes, required, setStatus, showToast } from '../../lib/tool-ui';

const SAMPLE =
  'The quick brown fox jumps over the lazy dog. This sample shows how word, character and reading-time counts update as you type.\n\nPaste your own text, or load a .txt file, to check whether it fits a social post, an SMS or a meta description.';

export function mountWordCounter(): void {
  const root = document.querySelector<HTMLElement>('[data-tool="word-counter"]');
  if (!root) return;

  const input = required<HTMLTextAreaElement>('#wc-input', root);
  const status = required<HTMLElement>('#wc-status', root);
  const empty = required<HTMLElement>('#wc-empty', root);
  const results = required<HTMLElement>('#wc-results', root);
  const copyButton = required<HTMLButtonElement>('#wc-copy', root);
  const clearButton = required<HTMLButtonElement>('#wc-clear', root);
  const sampleButton = required<HTMLButtonElement>('#wc-sample', root);
  const fileInput = el<HTMLInputElement>('#wc-file', root);
  const topWords = required<HTMLElement>('#wc-top-words', root);
  const limitRows = required<HTMLElement>('#wc-limits', root);
  const customLimit = required<HTMLInputElement>('#wc-custom-limit', root);
  const fileMeta = required<HTMLElement>('#wc-file-meta', root);

  const fields = {
    words: required<HTMLElement>('#wc-words', root),
    characters: required<HTMLElement>('#wc-characters', root),
    charactersNoSpaces: required<HTMLElement>('#wc-characters-no-spaces', root),
    sentences: required<HTMLElement>('#wc-sentences', root),
    paragraphs: required<HTMLElement>('#wc-paragraphs', root),
    lines: required<HTMLElement>('#wc-lines', root),
    reading: required<HTMLElement>('#wc-reading', root),
    speaking: required<HTMLElement>('#wc-speaking', root),
    longest: required<HTMLElement>('#wc-longest', root),
    average: required<HTMLElement>('#wc-average', root),
  };

  let stats: TextStatistics | null = null;

  const limitDefinitions = [...DEFAULT_LIMITS];

  const renderLimits = (): void => {
    const custom = Number(customLimit.value);
    const definitions = [...limitDefinitions];
    if (Number.isInteger(custom) && custom > 0) definitions.push({ id: 'custom', label: 'Custom limit', max: custom });

    limitRows.textContent = '';
    const characters = stats?.characters ?? 0;
    for (const limit of definitions) {
      const state = limitStatus(characters, limit.max);
      const row = document.createElement('div');
      row.className = 'limit-row';
      row.dataset.over = String(state.over);

      const header = document.createElement('div');
      header.className = 'limit-head';
      const label = document.createElement('span');
      label.textContent = limit.label;
      const count = document.createElement('span');
      count.className = state.over ? 'text-danger' : 'text-muted';
      count.textContent = state.over
        ? `${Math.abs(state.remaining)} over`
        : `${characters} / ${limit.max} · ${state.remaining} left`;
      header.append(label, count);

      const track = document.createElement('div');
      track.className = 'limit-track';
      const bar = document.createElement('div');
      bar.className = `limit-fill${state.over ? ' limit-fill--over' : ''}`;
      bar.style.width = `${state.percent}%`;
      track.append(bar);

      row.append(header, track);
      limitRows.append(row);
    }
  };

  const render = (): void => {
    const value = input.value;
    stats = countStatistics(value);
    const isEmpty = value.trim().length === 0;
    empty.hidden = !isEmpty;
    results.hidden = isEmpty;
    copyButton.disabled = isEmpty;

    fields.words.textContent = stats.words.toLocaleString();
    fields.characters.textContent = stats.characters.toLocaleString();
    fields.charactersNoSpaces.textContent = stats.charactersNoSpaces.toLocaleString();
    fields.sentences.textContent = stats.sentences.toLocaleString();
    fields.paragraphs.textContent = stats.paragraphs.toLocaleString();
    fields.lines.textContent = stats.lines.toLocaleString();
    fields.reading.textContent = `${stats.readingMinutes} min`;
    fields.speaking.textContent = `${stats.speakingMinutes} min`;
    fields.longest.textContent = stats.longestWord || '—';
    fields.average.textContent = `${stats.averageWordLength} chars`;

    topWords.textContent = '';
    if (stats.topWords.length === 0) {
      const note = document.createElement('p');
      note.className = 'hint mb-0';
      note.textContent = 'No repeated keywords yet.';
      topWords.append(note);
    } else {
      const list = document.createElement('ol');
      list.className = 'keyword-list';
      for (const entry of stats.topWords) {
        const item = document.createElement('li');
        const word = document.createElement('span');
        word.textContent = entry.word;
        const count = document.createElement('span');
        count.className = 'text-muted';
        count.textContent = `${entry.count}×`;
        item.append(word, count);
        list.append(item);
      }
      topWords.append(list);
    }

    renderLimits();
    setStatus(
      status,
      isEmpty
        ? 'Paste or type text to count words and characters.'
        : 'Counts updated. Everything stays in this browser.',
      isEmpty ? 'info' : 'success',
    );
  };

  const debouncedRender = debounce(render, 100);
  input.addEventListener('input', debouncedRender);
  customLimit.addEventListener('input', renderLimits);

  copyButton.addEventListener('click', async () => {
    if (!stats) return;
    const summary = formatSummary(stats);
    const ok = await copyTextToClipboard(summary);
    if (ok) showToast('Counts copied');
    else setStatus(status, 'Copy failed. Select the summary and copy it manually.', 'error');
  });

  sampleButton.addEventListener('click', () => {
    input.value = SAMPLE;
    render();
    input.focus();
  });

  clearButton.addEventListener('click', () => {
    input.value = '';
    fileMeta.textContent = '';
    if (fileInput) fileInput.value = '';
    render();
    input.focus();
  });

  fileInput?.addEventListener('change', async () => {
    const file = fileInput.files?.[0];
    if (!file) return;
    if (file.size > 1024 * 1024) {
      setStatus(status, 'That file is larger than the 1 MiB limit.', 'error');
      fileInput.value = '';
      return;
    }
    try {
      input.value = await file.text();
      fileMeta.textContent = `${file.name} · ${formatBytes(file.size)}`;
      render();
    } catch {
      setStatus(status, 'That file could not be read as text.', 'error');
    }
    fileInput.value = '';
  });

  render();
}
