import {
  availableTimeZones,
  copyTextFor,
  describeEpoch,
  parseEpoch,
  zonedDateTimeToEpoch,
  type EpochDetails,
  type EpochUnit,
} from './logic';
import { copyTextToClipboard } from '../../lib/download';
import { required, setStatus, showToast } from '../../lib/tool-ui';

export function mountUnixTimestamp(): void {
  const root = document.querySelector<HTMLElement>('[data-tool="unix-timestamp-converter"]');
  if (!root) return;

  const nowSeconds = required<HTMLElement>('#ts-now-seconds', root);
  const nowMillis = required<HTMLElement>('#ts-now-millis', root);
  const copyNow = required<HTMLButtonElement>('#ts-copy-now', root);
  const input = required<HTMLInputElement>('#ts-input', root);
  const unitSelect = required<HTMLSelectElement>('#ts-unit', root);
  const zoneSelect = required<HTMLSelectElement>('#ts-zone', root);
  const convertButton = required<HTMLButtonElement>('#ts-convert', root);
  const clearButton = required<HTMLButtonElement>('#ts-clear', root);
  const copyDetails = required<HTMLButtonElement>('#ts-copy-details', root);
  const status = required<HTMLElement>('#ts-status', root);
  const fields = {
    iso: required<HTMLElement>('#ts-iso', root),
    zoned: required<HTMLElement>('#ts-zoned', root),
    local: required<HTMLElement>('#ts-local', root),
    relative: required<HTMLElement>('#ts-relative', root),
    weekday: required<HTMLElement>('#ts-weekday', root),
    dayOfYear: required<HTMLElement>('#ts-day-of-year', root),
    isoWeek: required<HTMLElement>('#ts-iso-week', root),
    seconds: required<HTMLElement>('#ts-epoch-seconds', root),
    millis: required<HTMLElement>('#ts-epoch-millis', root),
  };
  const reverseInput = required<HTMLInputElement>('#ts-reverse-input', root);
  const reverseZone = required<HTMLSelectElement>('#ts-reverse-zone', root);
  const reverseButton = required<HTMLButtonElement>('#ts-reverse-run', root);
  const reverseResult = required<HTMLElement>('#ts-reverse-result', root);

  const zones = availableTimeZones();
  for (const select of [zoneSelect, reverseZone]) {
    select.textContent = '';
    for (const zone of zones) {
      const option = document.createElement('option');
      option.value = zone;
      option.textContent = zone;
      select.append(option);
    }
    select.value = zones.includes('UTC') ? 'UTC' : (zones[0] ?? 'UTC');
  }
  if (zones.includes('Asia/Ho_Chi_Minh')) reverseZone.value = 'Asia/Ho_Chi_Minh';

  let details: EpochDetails | null = null;

  const tick = (): void => {
    const now = Date.now();
    nowSeconds.textContent = String(Math.floor(now / 1000));
    nowMillis.textContent = String(now);
  };
  tick();
  window.setInterval(tick, 1000);

  const render = (): void => {
    const unit = unitSelect.value === 'auto' ? undefined : (unitSelect.value as EpochUnit);
    const parsed = parseEpoch(input.value, unit);
    if (!parsed.ok) {
      details = null;
      copyDetails.disabled = true;
      setStatus(status, parsed.error, 'error');
      return;
    }
    details = describeEpoch(parsed.value, zoneSelect.value);
    fields.iso.textContent = details.iso;
    fields.zoned.textContent = details.zoned;
    fields.local.textContent = details.local;
    fields.relative.textContent = details.relative;
    fields.weekday.textContent = details.weekday;
    fields.dayOfYear.textContent = String(details.dayOfYear);
    fields.isoWeek.textContent = String(details.isoWeek);
    fields.seconds.textContent = String(details.epochSeconds);
    fields.millis.textContent = String(details.epochMilliseconds);
    copyDetails.disabled = false;
    setStatus(status, `Converted in ${details.timeZone}.`, 'success');
  };

  convertButton.addEventListener('click', render);
  input.addEventListener('input', () => {
    if (input.value.trim()) render();
  });
  unitSelect.addEventListener('change', () => {
    if (input.value.trim()) render();
  });
  zoneSelect.addEventListener('change', () => {
    if (input.value.trim()) render();
  });

  copyNow.addEventListener('click', async () => {
    const value = nowSeconds.textContent ?? '';
    const ok = await copyTextToClipboard(value);
    if (ok) showToast('Current Unix seconds copied');
  });

  copyDetails.addEventListener('click', async () => {
    if (!details) return;
    const ok = await copyTextToClipboard(copyTextFor(details));
    if (ok) showToast('Timestamp details copied');
  });

  clearButton.addEventListener('click', () => {
    input.value = '';
    details = null;
    copyDetails.disabled = true;
    for (const field of Object.values(fields)) field.textContent = '—';
    setStatus(status, 'Cleared.', 'info');
    input.focus();
  });

  reverseButton.addEventListener('click', () => {
    const result = zonedDateTimeToEpoch(reverseInput.value, reverseZone.value);
    if (!result.ok) {
      reverseResult.textContent = result.error;
      setStatus(status, result.error, 'error');
      return;
    }
    const seconds = Math.floor(result.value / 1000);
    reverseResult.textContent = `${seconds} s · ${result.value} ms`;
    setStatus(status, 'Converted wall-clock time to epoch.', 'success');
  });

  setStatus(status, 'Enter a timestamp in seconds or milliseconds.');
  copyDetails.disabled = true;
}
