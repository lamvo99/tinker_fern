import { computePercentage, PERCENTAGE_LABELS, type PercentageMode } from './logic';
import { copyTextToClipboard } from '../../lib/download';
import { debounce, required, setFieldError, setStatus, showToast } from '../../lib/tool-ui';

export function mountPercentageCalculator(): void {
  const root = document.querySelector<HTMLElement>('[data-tool="percentage-calculator"]');
  if (!root) return;

  const modeButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-pct-mode]'));
  const firstInput = required<HTMLInputElement>('#pct-first', root);
  const secondInput = required<HTMLInputElement>('#pct-second', root);
  const firstLabel = required<HTMLElement>('#pct-first-label', root);
  const secondLabel = required<HTMLElement>('#pct-second-label', root);
  const question = required<HTMLElement>('#pct-question', root);
  const resultEl = required<HTMLElement>('#pct-result', root);
  const formulaEl = required<HTMLElement>('#pct-formula', root);
  const status = required<HTMLElement>('#pct-status', root);
  const errorText = required<HTMLElement>('#pct-error', root);
  const copyButton = required<HTMLButtonElement>('#pct-copy', root);
  const resetButton = required<HTMLButtonElement>('#pct-reset', root);

  let mode: PercentageMode = 'of';
  let resultText = '';

  const updateLabels = (): void => {
    const labels = PERCENTAGE_LABELS[mode];
    firstLabel.textContent = labels.first;
    secondLabel.textContent = labels.second;
    question.textContent = labels.question;
  };

  const calculate = (): void => {
    if (!firstInput.value.trim() && !secondInput.value.trim()) {
      resultText = '';
      resultEl.textContent = '—';
      formulaEl.textContent = 'Enter both values to see the calculation.';
      setFieldError(firstInput, errorText, '');
      setFieldError(secondInput, errorText, '');
      copyButton.disabled = true;
      setStatus(status, 'Enter both values. Results update as you type.', 'info');
      return;
    }

    const outcome = computePercentage({ mode, first: firstInput.value, second: secondInput.value });
    if (!outcome.ok) {
      resultText = '';
      resultEl.textContent = 'Undefined';
      formulaEl.textContent = outcome.error;
      copyButton.disabled = true;
      setFieldError(firstInput, errorText, '');
      setFieldError(secondInput, errorText, '');
      setStatus(status, outcome.error, 'error');
      return;
    }

    resultText = outcome.value.formatted;
    resultEl.textContent = outcome.value.formatted;
    formulaEl.textContent = outcome.value.formula;
    copyButton.disabled = false;
    setFieldError(firstInput, errorText, '');
    setFieldError(secondInput, errorText, '');
    setStatus(status, 'Calculation updated.', 'success');
  };

  const debounced = debounce(calculate, 140);

  for (const button of modeButtons) {
    button.addEventListener('click', () => {
      mode = (button.dataset.pctMode as PercentageMode) ?? 'of';
      for (const chip of modeButtons) chip.setAttribute('aria-selected', String(chip === button));
      updateLabels();
      calculate();
      firstInput.focus();
    });
  }

  firstInput.addEventListener('input', debounced);
  secondInput.addEventListener('input', debounced);

  copyButton.addEventListener('click', async () => {
    if (!resultText) return;
    const ok = await copyTextToClipboard(resultText);
    if (ok) showToast('Result copied');
    else setStatus(status, 'Copy failed. Select the result and copy it manually.', 'error');
  });

  resetButton.addEventListener('click', () => {
    firstInput.value = '';
    secondInput.value = '';
    calculate();
    firstInput.focus();
  });

  updateLabels();
  calculate();
}
