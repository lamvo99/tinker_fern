import { bestTextColor, evaluateContrast, parseHexColor, ratioLabel, toHex } from '../../lib/color-contrast';
import { required, setFieldError, setStatus } from '../../lib/tool-ui';

export function mountColorContrast(): void {
  const root = document.querySelector<HTMLElement>('[data-tool="color-contrast-checker"]');
  if (!root) return;

  const foreground = required<HTMLInputElement>('#cc-foreground', root);
  const foregroundPicker = required<HTMLInputElement>('#cc-foreground-picker', root);
  const background = required<HTMLInputElement>('#cc-background', root);
  const backgroundPicker = required<HTMLInputElement>('#cc-background-picker', root);
  const foregroundError = required<HTMLElement>('#cc-foreground-error', root);
  const backgroundError = required<HTMLElement>('#cc-background-error', root);
  const preview = required<HTMLElement>('#cc-preview', root);
  const previewLarge = required<HTMLElement>('#cc-preview-large', root);
  const previewNormal = required<HTMLElement>('#cc-preview-normal', root);
  const ratio = required<HTMLElement>('#cc-ratio', root);
  const normalAA = required<HTMLElement>('#cc-normal-aa', root);
  const normalAAA = required<HTMLElement>('#cc-normal-aaa', root);
  const largeAA = required<HTMLElement>('#cc-large-aa', root);
  const largeAAA = required<HTMLElement>('#cc-large-aaa', root);
  const uiAA = required<HTMLElement>('#cc-ui-aa', root);
  const status = required<HTMLElement>('#cc-status', root);

  const setPass = (element: HTMLElement, pass: boolean): void => {
    element.textContent = pass ? 'Pass' : 'Fail';
    element.className = pass ? 'contrast-pass' : 'contrast-fail';
  };

  const render = (): void => {
    const fg = parseHexColor(foreground.value);
    const bg = parseHexColor(background.value);
    setFieldError(foreground, foregroundError, fg ? '' : 'Use #RGB or #RRGGBB.');
    setFieldError(background, backgroundError, bg ? '' : 'Use #RGB or #RRGGBB.');
    if (!fg || !bg) {
      setStatus(status, 'Fix the highlighted colour value to see the ratio.', 'error');
      return;
    }
    const result = evaluateContrast(fg, bg);
    const fgHex = toHex(fg);
    const bgHex = toHex(bg);
    foreground.value = fgHex;
    background.value = bgHex;
    foregroundPicker.value = fgHex;
    backgroundPicker.value = bgHex;
    preview.style.background = bgHex;
    previewLarge.style.color = fgHex;
    previewNormal.style.color = fgHex;
    ratio.textContent = ratioLabel(result.ratio);
    setPass(normalAA, result.normalAA);
    setPass(normalAAA, result.normalAAA);
    setPass(largeAA, result.largeAA);
    setPass(largeAAA, result.largeAAA);
    setPass(uiAA, result.uiAA);
    setStatus(
      status,
      result.normalAA
        ? `Passes WCAG AA for normal text at ${ratioLabel(result.ratio)}.`
        : `Fails WCAG AA for normal text. It needs at least 4.5:1; currently ${ratioLabel(result.ratio)}.`,
      result.normalAA ? 'success' : 'warning',
    );
  };

  const wire = (input: HTMLInputElement, picker: HTMLInputElement): void => {
    input.addEventListener('input', render);
    picker.addEventListener('input', () => {
      input.value = picker.value.toUpperCase();
      render();
    });
  };
  wire(foreground, foregroundPicker);
  wire(background, backgroundPicker);

  required<HTMLButtonElement>('#cc-swap', root).addEventListener('click', () => {
    const nextForeground = background.value;
    background.value = foreground.value;
    foreground.value = nextForeground;
    render();
  });

  required<HTMLButtonElement>('#cc-best', root).addEventListener('click', () => {
    const bg = parseHexColor(background.value);
    if (!bg) return;
    const best = bestTextColor(bg);
    foreground.value = toHex(best.color);
    render();
    setStatus(status, `Best text colour is ${toHex(best.color)} at ${ratioLabel(best.ratio)}.`, 'info');
  });

  required<HTMLButtonElement>('#cc-reset', root).addEventListener('click', () => {
    foreground.value = '#1F2937';
    background.value = '#FFFFFF';
    render();
    foreground.focus();
  });

  const params = new URLSearchParams(window.location.search);
  if (params.get('fg')) foreground.value = params.get('fg') ?? foreground.value;
  if (params.get('bg')) background.value = params.get('bg') ?? background.value;
  render();
}
