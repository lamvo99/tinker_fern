import { convertUnit, defaultUnits, getUnitCategory, type UnitCategoryId } from './logic';
import { copyTextToClipboard } from '../../lib/download';
import { required, setFieldError, setStatus, showToast } from '../../lib/tool-ui';

export function mountUnitConverter(): void {
  const root = document.querySelector<HTMLElement>('[data-tool="unit-converter"]');
  if (!root) return;

  const categorySelect = required<HTMLSelectElement>('#uc-category', root);
  const valueInput = required<HTMLInputElement>('#uc-value', root);
  const fromSelect = required<HTMLSelectElement>('#uc-from', root);
  const toSelect = required<HTMLSelectElement>('#uc-to', root);
  const swapButton = required<HTMLButtonElement>('#uc-swap', root);
  const resultEl = required<HTMLElement>('#uc-result', root);
  const resultUnit = required<HTMLElement>('#uc-result-unit', root);
  const formulaEl = required<HTMLElement>('#uc-formula', root);
  const status = required<HTMLElement>('#uc-status', root);
  const errorText = required<HTMLElement>('#uc-error', root);
  const copyButton = required<HTMLButtonElement>('#uc-copy', root);
  const resetButton = required<HTMLButtonElement>('#uc-reset', root);

  let copyValue = '';

  const categoryId = (): UnitCategoryId => categorySelect.value as UnitCategoryId;

  const populateUnits = (select: HTMLSelectElement, selected?: string): void => {
    const category = getUnitCategory(categoryId());
    select.textContent = '';
    if (!category) return;
    for (const unit of category.units) {
      const option = document.createElement('option');
      option.value = unit.id;
      option.textContent = `${unit.label} (${unit.symbol})`;
      if (selected === unit.id) option.selected = true;
      select.append(option);
    }
  };

  const convert = (): void => {
    const category = getUnitCategory(categoryId());
    if (!category) return;
    if (!valueInput.value.trim()) {
      resultEl.textContent = '—';
      resultUnit.textContent = '';
      formulaEl.textContent = 'Enter a value to convert.';
      copyValue = '';
      copyButton.disabled = true;
      setFieldError(valueInput, errorText, '');
      setStatus(status, 'Choose a category and enter a value.', 'info');
      return;
    }
    const outcome = convertUnit(valueInput.value, categoryId(), fromSelect.value, toSelect.value);
    if (!outcome.ok) {
      resultEl.textContent = '—';
      resultUnit.textContent = '';
      formulaEl.textContent = outcome.error;
      copyValue = '';
      copyButton.disabled = true;
      setFieldError(valueInput, errorText, outcome.error);
      if (valueInput.value.trim()) setStatus(status, outcome.error, 'error');
      else setStatus(status, 'Enter a value to convert.', 'info');
      return;
    }

    const toUnit = category.units.find((unit) => unit.id === toSelect.value);
    resultEl.textContent = outcome.formatted;
    resultUnit.textContent = toUnit?.symbol ?? '';
    formulaEl.textContent = outcome.formula;
    copyValue = `${outcome.formatted} ${toUnit?.symbol ?? ''}`.trim();
    copyButton.disabled = false;
    setFieldError(valueInput, errorText, '');
    setStatus(status, 'Conversion updated using the explicit factor table.', 'success');
  };

  categorySelect.addEventListener('change', () => {
    const [from, to] = defaultUnits(categoryId());
    populateUnits(fromSelect, from);
    populateUnits(toSelect, to);
    convert();
  });

  valueInput.addEventListener('input', convert);
  fromSelect.addEventListener('change', convert);
  toSelect.addEventListener('change', convert);

  swapButton.addEventListener('click', () => {
    const from = fromSelect.value;
    fromSelect.value = toSelect.value;
    toSelect.value = from;
    convert();
  });

  copyButton.addEventListener('click', async () => {
    if (!copyValue) return;
    const ok = await copyTextToClipboard(copyValue);
    if (ok) showToast('Converted value copied');
    else setStatus(status, 'Copy failed. Select the result and copy it manually.', 'error');
  });

  resetButton.addEventListener('click', () => {
    valueInput.value = '';
    const [from, to] = defaultUnits('length');
    categorySelect.value = 'length';
    populateUnits(fromSelect, from);
    populateUnits(toSelect, to);
    convert();
    valueInput.focus();
  });

  populateUnits(fromSelect, defaultUnits('length')[0]);
  populateUnits(toSelect, defaultUnits('length')[1]);
  categorySelect.value = 'length';
  convert();
}
