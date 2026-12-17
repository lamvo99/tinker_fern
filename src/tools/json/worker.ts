/// <reference lib="webworker" />
import { formatJson, minifyJson, validateJson, type IndentOption } from './logic';

interface JsonWorkerRequest {
  id: number;
  action: 'format' | 'minify' | 'validate';
  text: string;
  indent?: IndentOption;
  sortKeys?: boolean;
}

self.addEventListener('message', (event: MessageEvent<JsonWorkerRequest>) => {
  const { id, action, text, indent, sortKeys } = event.data;
  try {
    const result =
      action === 'format'
        ? formatJson(text, indent ?? '2', sortKeys === true)
        : action === 'minify'
          ? minifyJson(text, sortKeys === true)
          : validateJson(text);
    self.postMessage({ id, ok: true, result });
  } catch (error) {
    self.postMessage({ id, ok: false, error: error instanceof Error ? error.message : 'JSON processing failed.' });
  }
});
