/// <reference lib="webworker" />
import { computeDiff } from './logic';

interface DiffRequest {
  id: number;
  oldText: string;
  newText: string;
}

self.addEventListener('message', (event: MessageEvent<DiffRequest>) => {
  const { id, oldText, newText } = event.data;
  try {
    const result = computeDiff(oldText, newText);
    self.postMessage({ id, ok: true, result });
  } catch {
    self.postMessage({ id, ok: false, error: 'The comparison failed unexpectedly. Try a smaller input.' });
  }
});
