import {
  contrastLabel,
  contrastRatio,
  generatePalette,
  normalizeHex,
  paletteToCssVariables,
  paletteToJson,
  type PaletteMode,
} from '../../lib/color';
import { copyTextToClipboard, downloadText } from '../../lib/download';
import { required, setFieldError, setStatus, showToast } from '../../lib/tool-ui';

const TEXT_DARK = '#111827';
const TEXT_LIGHT = '#FFFFFF';

export function mountColorPalette(): void {
  const root = document.querySelector<HTMLElement>('[data-tool="color-palette"]');
  if (!root) return;

  const seedText = required<HTMLInputElement>('#cp-seed', root);
  const seedPicker = required<HTMLInputElement>('#cp-seed-picker', root);
  const modeSelect = required<HTMLSelectElement>('#cp-mode', root);
  const countSelect = required<HTMLSelectElement>('#cp-count', root);
  const generateButton = required<HTMLButtonElement>('#cp-generate', root);
  const resetButton = required<HTMLButtonElement>('#cp-reset', root);
  const exportCss = required<HTMLButtonElement>('#cp-export-css', root);
  const exportJson = required<HTMLButtonElement>('#cp-export-json', root);
  const grid = required<HTMLElement>('#cp-swatches', root);
  const empty = required<HTMLElement>('#cp-empty', root);
  const status = required<HTMLElement>('#cp-status', root);
  const errorText = required<HTMLElement>('#cp-error', root);

  let palette: string[] = [];

  const render = (): void => {
    grid.textContent = '';
    empty.hidden = palette.length > 0;
    exportCss.disabled = palette.length === 0;
    exportJson.disabled = palette.length === 0;

    for (const color of palette) {
      const swatch = document.createElement('div');
      swatch.className = 'swatch';

      const block = document.createElement('div');
      block.className = 'swatch-color';
      block.style.background = color;
      block.setAttribute('role', 'img');
      block.setAttribute('aria-label', `Color swatch ${color}`);

      const meta = document.createElement('div');
      meta.className = 'swatch-meta';

      const hex = document.createElement('span');
      hex.className = 'swatch-hex';
      hex.textContent = color;

      const copy = document.createElement('button');
      copy.type = 'button';
      copy.className = 'btn btn-ghost swatch-copy';
      copy.textContent = 'Copy';
      copy.setAttribute('aria-label', `Copy ${color}`);
      copy.addEventListener('click', async () => {
        const ok = await copyTextToClipboard(color);
        if (ok) showToast(`${color} copied`);
        else setStatus(status, 'Copy failed. Select the HEX value manually.', 'error');
      });

      meta.append(hex, copy);

      const darkRatio = contrastRatio(color, TEXT_DARK);
      const lightRatio = contrastRatio(color, TEXT_LIGHT);
      const darkLabel = contrastLabel(darkRatio);
      const lightLabel = contrastLabel(lightRatio);

      const darkRow = document.createElement('div');
      darkRow.className = 'contrast-row';
      const darkLabelText = document.createElement('span');
      darkLabelText.textContent = 'Dark text';
      darkRow.append(darkLabelText);
      const darkBadge = document.createElement('span');
      darkBadge.className = `contrast-badge ${darkLabel.aaNormal ? 'contrast-badge--pass' : 'contrast-badge--fail'}`;
      darkBadge.textContent = `${darkRatio.toFixed(2)}:1 ${darkLabel.aaNormal ? 'AA' : 'Fail'}`;
      darkRow.append(darkBadge);

      const lightRow = document.createElement('div');
      lightRow.className = 'contrast-row';
      const lightLabelText = document.createElement('span');
      lightLabelText.textContent = 'White text';
      lightRow.append(lightLabelText);
      const lightBadge = document.createElement('span');
      lightBadge.className = `contrast-badge ${lightLabel.aaNormal ? 'contrast-badge--pass' : 'contrast-badge--fail'}`;
      lightBadge.textContent = `${lightRatio.toFixed(2)}:1 ${lightLabel.aaNormal ? 'AA' : 'Fail'}`;
      lightRow.append(lightBadge);

      swatch.append(block, meta, darkRow, lightRow);
      grid.append(swatch);
    }
  };

  const generate = (): void => {
    const normalized = normalizeHex(seedText.value);
    if (!normalized) {
      setFieldError(seedText, errorText, 'Enter a 3- or 6-digit HEX color.');
      setStatus(status, 'Enter a valid HEX seed color, for example #3157D5.', 'error');
      seedText.focus();
      return;
    }
    setFieldError(seedText, errorText, '');
    seedText.value = normalized;
    seedPicker.value = normalized;
    palette = generatePalette(normalized, modeSelect.value as PaletteMode, Number(countSelect.value));
    render();
    setStatus(status, `Generated ${palette.length} ${modeSelect.value} colors from ${normalized}.`, 'success');
  };

  seedPicker.addEventListener('input', () => {
    seedText.value = seedPicker.value.toUpperCase();
    setFieldError(seedText, errorText, '');
  });

  seedText.addEventListener('input', () => {
    const normalized = normalizeHex(seedText.value);
    if (normalized) {
      seedPicker.value = normalized;
      setFieldError(seedText, errorText, '');
    }
  });

  generateButton.addEventListener('click', generate);
  modeSelect.addEventListener('change', generate);
  countSelect.addEventListener('change', generate);

  exportCss.addEventListener('click', () => {
    if (palette.length === 0) return;
    downloadText('palette.css', `${paletteToCssVariables(palette)}\n`, 'text/css');
    setStatus(status, 'Download started: palette.css', 'success');
  });

  exportJson.addEventListener('click', () => {
    if (palette.length === 0) return;
    downloadText('palette.json', `${paletteToJson(palette)}\n`, 'application/json');
    setStatus(status, 'Download started: palette.json', 'success');
  });

  resetButton.addEventListener('click', () => {
    seedText.value = '#3157D5';
    seedPicker.value = '#3157D5';
    modeSelect.value = 'analogous';
    countSelect.value = '5';
    palette = [];
    grid.textContent = '';
    empty.hidden = false;
    exportCss.disabled = true;
    exportJson.disabled = true;
    setFieldError(seedText, errorText, '');
    setStatus(status, 'Reset. Enter a seed color to generate a palette.', 'info');
    seedText.focus();
  });

  palette = [];
  render();
  setStatus(
    status,
    'Enter a HEX seed color or pick one, then generate. The same inputs always produce the same palette.',
  );
}
