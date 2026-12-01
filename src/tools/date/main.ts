import { addToDate, differenceBetween, todayIso, type DurationUnit } from './logic';
import { copyTextToClipboard } from '../../lib/download';
import { required, setFieldError, setStatus, showToast } from '../../lib/tool-ui';

export function mountDateCalculator(): void {
  const root = document.querySelector<HTMLElement>('[data-tool="date-calculator"]');
  if (!root) return;

  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-date-tab]'));
  const differencePanel = required<HTMLElement>('#date-panel-diff', root);
  const addPanel = required<HTMLElement>('#date-panel-add', root);

  const startInput = required<HTMLInputElement>('#date-start', root);
  const endInput = required<HTMLInputElement>('#date-end', root);
  const diffResult = required<HTMLElement>('#date-diff-result', root);
  const diffDetail = required<HTMLElement>('#date-diff-detail', root);
  const diffStatus = required<HTMLElement>('#date-diff-status', root);
  const diffError = required<HTMLElement>('#date-diff-error', root);
  const diffCopy = required<HTMLButtonElement>('#date-diff-copy', root);

  const baseInput = required<HTMLInputElement>('#date-base', root);
  const amountInput = required<HTMLInputElement>('#date-amount', root);
  const unitSelect = required<HTMLSelectElement>('#date-unit', root);
  const directionSelect = required<HTMLSelectElement>('#date-direction', root);
  const addResult = required<HTMLElement>('#date-add-result', root);
  const addDetail = required<HTMLElement>('#date-add-detail', root);
  const addStatus = required<HTMLElement>('#date-add-status', root);
  const addError = required<HTMLElement>('#date-add-error', root);
  const addCopy = required<HTMLButtonElement>('#date-add-copy', root);

  let diffCopyText = '';
  let addCopyText = '';

  const calculateDifference = (): void => {
    diffCopyText = '';
    diffCopy.disabled = true;
    if (!startInput.value || !endInput.value) {
      diffResult.textContent = '—';
      diffDetail.textContent = 'Choose both dates.';
      setStatus(diffStatus, 'Choose a start and end date.', 'info');
      return;
    }

    const result = differenceBetween(startInput.value, endInput.value);
    if (!result.ok) {
      diffResult.textContent = 'Invalid date';
      diffDetail.textContent = result.error;
      setFieldError(startInput, diffError, result.error);
      diffCopy.disabled = true;
      setStatus(diffStatus, result.error, 'error');
      return;
    }

    const value = result.value;
    diffResult.textContent = `${value.absoluteDays} day${value.absoluteDays === 1 ? '' : 's'}`;
    const direction =
      value.direction === 'same'
        ? 'The dates are the same.'
        : value.direction === 'after'
          ? 'The end date is after the start date.'
          : 'The end date is before the start date.';
    diffDetail.textContent = `${direction} ${value.weeks} week${value.weeks === 1 ? '' : 's'} and ${
      value.remainderDays
    } day${value.remainderDays === 1 ? '' : 's'}. Exclusive difference: ${value.absoluteDays} days. Inclusive count (both dates counted): ${value.inclusiveDays} days. Signed: ${value.signedDays} days.`;
    diffCopyText = `${value.absoluteDays} days (${value.signedDays} signed, ${value.inclusiveDays} inclusive) between ${startInput.value} and ${endInput.value}`;
    diffCopy.disabled = false;
    setFieldError(startInput, diffError, '');
    setStatus(
      diffStatus,
      `Difference calculated. Calendar dates use UTC parts, so daylight saving does not shift the result.`,
      'success',
    );
  };

  const calculateAddition = (): void => {
    addCopyText = '';
    addCopy.disabled = true;
    if (!baseInput.value || !amountInput.value.trim()) {
      addResult.textContent = '—';
      addDetail.textContent = 'Choose a date and enter an amount.';
      setStatus(addStatus, 'Choose a date and enter an amount.', 'info');
      return;
    }

    const amount = Number(amountInput.value);
    const direction = directionSelect.value === 'subtract' ? -1 : 1;
    const result = addToDate(baseInput.value, amount, unitSelect.value as DurationUnit, direction as 1 | -1);
    if (!result.ok) {
      addResult.textContent = 'Invalid input';
      addDetail.textContent = result.error;
      setFieldError(amountInput, addError, result.error);
      setStatus(addStatus, result.error, 'error');
      return;
    }

    const value = result.value;
    addResult.textContent = value.iso;
    addDetail.textContent = `${value.human}.${
      value.clamped
        ? ` Month-end clamp applied: day ${value.originalDay} does not exist in the target month, so the result uses day ${value.finalDay}.`
        : ''
    }`;
    addCopyText = `${value.iso} (${value.human})`;
    addCopy.disabled = false;
    setFieldError(amountInput, addError, '');
    setStatus(addStatus, 'Date calculated with calendar rules. Month results clamp to the last valid day.', 'success');
  };

  for (const tab of tabs) {
    tab.addEventListener('click', () => {
      const tabName = tab.dataset.dateTab;
      for (const button of tabs) button.setAttribute('aria-selected', String(button === tab));
      differencePanel.hidden = tabName !== 'diff';
      addPanel.hidden = tabName !== 'add';
      (tabName === 'diff' ? startInput : baseInput).focus();
    });
  }

  startInput.addEventListener('change', calculateDifference);
  endInput.addEventListener('change', calculateDifference);
  baseInput.addEventListener('change', calculateAddition);
  amountInput.addEventListener('input', calculateAddition);
  unitSelect.addEventListener('change', calculateAddition);
  directionSelect.addEventListener('change', calculateAddition);

  diffCopy.addEventListener('click', async () => {
    if (!diffCopyText) return;
    const ok = await copyTextToClipboard(diffCopyText);
    if (ok) showToast('Date difference copied');
    else setStatus(diffStatus, 'Copy failed. Select the result and copy it manually.', 'error');
  });

  addCopy.addEventListener('click', async () => {
    if (!addCopyText) return;
    const ok = await copyTextToClipboard(addCopyText);
    if (ok) showToast('Resulting date copied');
    else setStatus(addStatus, 'Copy failed. Select the result and copy it manually.', 'error');
  });

  document.querySelectorAll('[data-date-reset]').forEach((button) => {
    button.addEventListener('click', () => {
      startInput.value = '';
      endInput.value = '';
      baseInput.value = todayIso();
      amountInput.value = '';
      directionSelect.value = 'add';
      unitSelect.value = 'days';
      calculateDifference();
      calculateAddition();
    });
  });

  const today = todayIso();
  baseInput.value = today;
  calculateDifference();
  calculateAddition();
}
