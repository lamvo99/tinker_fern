/// <reference lib="webworker" />
import { computeDiff, type DiffOptions } from './logic';

interface DiffRequest {
  id: number;
  oldText: string;
  newText: string;
  options?: DiffOptions;
}

self.addEventListener('message', (event: MessageEvent<DiffRequest>) => {
  const { id, oldText, newText, options } = event.data;
  try {
    const result = computeDiff(oldText, newText, options);
    self.postMessage({ id, ok: true, result });
  } catch {
    self.postMessage({ id, ok: false, error: 'The comparison failed unexpectedly. Try a smaller input.' });
  }
});
