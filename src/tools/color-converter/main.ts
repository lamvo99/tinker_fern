import { convertColor, type ColorConversion, type ColorMode } from './logic';
import { copyTextToClipboard } from '../../lib/download';
import { debounce, required, setFieldError, setStatus, showToast } from '../../lib/tool-ui';

export function mountColorConverter(): void {
  const root = document.querySelector<HTMLElement>('[data-tool="color-converter"]');
  if (!root) return;

  const modeButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-color-mode]'));
  const input = required<HTMLInputElement>('#cc-input', root);
  const inputLabel = required<HTMLElement>('#cc-input-label', root);
  const errorText = required<HTMLElement>('#cc-error', root);
  const status = required<HTMLElement>('#cc-status', root);
  const preview = required<HTMLElement>('#cc-preview', root);
  const previewHex = required<HTMLElement>('#cc-preview-hex', root);
  const resetButton = required<HTMLButtonElement>('#cc-reset', root);

  const outputs: Record<'hex' | 'rgb' | 'hsl', HTMLElement> = {
    hex: required<HTMLElement>('#cc-out-hex', root),
    rgb: required<HTMLElement>('#cc-out-rgb', root),
    hsl: required<HTMLElement>('#cc-out-hsl', root),
  };

  let mode: ColorMode = 'hex';
  let current: ColorConversion | null = null;

  const placeholders: Record<ColorMode, string> = {
    hex: '#3157D5',
    rgb: '49, 87, 213',
    hsl: '226, 66%, 51%',
  };

  const updateMode = (next: ColorMode): void => {
    mode = next;
    for (const button of modeButtons) button.setAttribute('aria-selected', String(button.dataset.colorMode === next));
    inputLabel.textContent = next === 'hex' ? 'HEX value' : next === 'rgb' ? 'RGB values' : 'HSL values';
    input.placeholder = placeholders[next];
    setFieldError(input, errorText, '');
    convert();
    input.focus();
  };

  const convert = (): void => {
    const result = convertColor(mode, input.value);
    if (!result.ok) {
      current = null;
      setFieldError(input, errorText, input.value.trim() ? result.error : '');
      if (input.value.trim()) setStatus(status, result.error, 'error');
      else setStatus(status, 'Enter a color value to convert.', 'info');
      for (const element of Object.values(outputs)) element.textContent = '—';
      preview.style.background = 'transparent';
      previewHex.textContent = 'No valid color';
      return;
    }

    current = result.value;
    setFieldError(input, errorText, '');
    outputs.hex.textContent = result.value.hex;
    outputs.rgb.textContent = result.value.rgbText;
    outputs.hsl.textContent = result.value.hslText;
    preview.style.background = result.value.hex;
    previewHex.textContent = result.value.hex;
    setStatus(status, `Converted ${result.value.hex} to RGB and HSL.`, 'success');
  };

  const debouncedConvert = debounce(convert, 160);

  for (const button of modeButtons) {
    button.addEventListener('click', () => updateMode((button.dataset.colorMode as ColorMode) ?? 'hex'));
  }

  input.addEventListener('input', () => {
    debouncedConvert();
  });

  for (const field of root.querySelectorAll<HTMLButtonElement>('[data-copy-color]')) {
    field.addEventListener('click', async () => {
      const key = field.dataset.copyColor as 'hex' | 'rgb' | 'hsl' | undefined;
      if (!key || !current) {
        setStatus(status, 'Convert a valid color before copying.', 'info');
        return;
      }
      const text = key === 'hex' ? current.hex : key === 'rgb' ? current.rgbText : current.hslText;
      const ok = await copyTextToClipboard(text);
      if (ok) showToast(`${key.toUpperCase()} copied`);
      else setStatus(status, 'Copy failed. Select the value and copy it manually.', 'error');
    });
  }

  resetButton.addEventListener('click', () => {
    input.value = '';
    updateMode('hex');
    setStatus(status, 'Reset. Enter a color to convert.', 'info');
  });

  updateMode('hex');
}
