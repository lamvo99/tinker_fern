import { decodeJwt, verifyHmac, verifyRs256, type JwtParts } from './logic';
import { copyTextToClipboard } from '../../lib/download';
import { required, setStatus, showToast } from '../../lib/tool-ui';

const SAMPLE =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c';

export function mountJwtDecoder(): void {
  const root = document.querySelector<HTMLElement>('[data-tool="jwt-decoder"]');
  if (!root) return;

  const input = required<HTMLTextAreaElement>('#jwt-input', root);
  const decodeButton = required<HTMLButtonElement>('#jwt-decode', root);
  const sampleButton = required<HTMLButtonElement>('#jwt-sample', root);
  const clearButton = required<HTMLButtonElement>('#jwt-clear', root);
  const status = required<HTMLElement>('#jwt-status', root);
  const headerOutput = required<HTMLElement>('#jwt-header', root);
  const payloadOutput = required<HTMLElement>('#jwt-payload', root);
  const claimsBody = required<HTMLElement>('#jwt-claims', root);
  const verifyMode = required<HTMLSelectElement>('#jwt-verify-mode', root);
  const secret = required<HTMLTextAreaElement>('#jwt-secret', root);
  const verifyButton = required<HTMLButtonElement>('#jwt-verify', root);
  const verifyResult = required<HTMLElement>('#jwt-verify-result', root);
  const copyPayload = required<HTMLButtonElement>('#jwt-copy-payload', root);

  let decoded: JwtParts | null = null;

  const reset = (): void => {
    decoded = null;
    headerOutput.textContent = '—';
    payloadOutput.textContent = '—';
    claimsBody.textContent = '';
    verifyResult.textContent = '';
    copyPayload.disabled = true;
  };

  const decode = (): void => {
    const result = decodeJwt(input.value);
    if (!result.ok) {
      reset();
      setStatus(status, result.error, 'error');
      return;
    }
    decoded = result.value;
    headerOutput.textContent = JSON.stringify(result.value.header, null, 2);
    payloadOutput.textContent = JSON.stringify(result.value.payload, null, 2);
    claimsBody.textContent = '';
    for (const claim of result.claims) {
      const row = document.createElement('tr');
      const name = document.createElement('th');
      name.scope = 'row';
      name.textContent = claim.name;
      const value = document.createElement('td');
      value.textContent = claim.readable;
      const state = document.createElement('td');
      state.className =
        claim.status === 'expired' || claim.status === 'warning' || claim.status === 'not yet valid'
          ? 'text-danger'
          : 'text-muted';
      state.textContent = claim.status ?? '—';
      row.append(name, value, state);
      claimsBody.append(row);
    }
    copyPayload.disabled = false;
    setStatus(
      status,
      result.value.header.alg === 'none'
        ? 'Decoded an unsigned token (alg=none). Treat its claims as untrusted.'
        : 'Token decoded locally. Signature is NOT verified until you use the verify panel.',
      result.value.header.alg === 'none' ? 'warning' : 'success',
    );
  };

  decodeButton.addEventListener('click', decode);
  sampleButton.addEventListener('click', () => {
    input.value = SAMPLE;
    decode();
  });
  clearButton.addEventListener('click', () => {
    input.value = '';
    secret.value = '';
    reset();
    setStatus(status, 'Cleared. The token is not stored anywhere.', 'info');
    input.focus();
  });

  verifyMode.addEventListener('change', () => {
    secret.placeholder = verifyMode.value === 'RS256' ? 'Paste PEM public key' : 'Paste HMAC secret';
  });

  verifyButton.addEventListener('click', async () => {
    if (!decoded) {
      setStatus(status, 'Decode a token before verifying it.', 'error');
      return;
    }
    let result;
    if (verifyMode.value === 'RS256') result = await verifyRs256(decoded, secret.value);
    else result = await verifyHmac(decoded, secret.value, 'SHA-256');
    verifyResult.textContent = result.message;
    verifyResult.className = result.ok ? 'text-success' : 'text-danger';
    setStatus(status, result.message, result.ok ? 'success' : 'error');
  });

  copyPayload.addEventListener('click', async () => {
    if (!decoded) return;
    const ok = await copyTextToClipboard(JSON.stringify(decoded.payload, null, 2));
    if (ok) showToast('Payload copied');
  });

  reset();
  setStatus(status, 'Paste a JWT. Decoding is local; verification is optional and never phones home.');
}
