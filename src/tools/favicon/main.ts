import { zipSync } from 'fflate';
import {
  FAVICON_PNG_SIZES,
  ICO_SIZES,
  buildIco,
  headSnippet,
  manifestJson,
  type RenderedIcon,
} from '../../lib/favicon';
import {
  ANDROID_DENSITIES,
  DEFAULT_ANDROID_NAME,
  DEFAULT_BACKGROUND,
  ICON_MODES,
  IOS_APPICON_FILES,
  IOS_ITUNES_FILES,
  MOBILE_FILE_COUNT,
  WINDOWS_FILE_COUNT,
  WINDOWS_ICO_SIZES,
  WINDOWS_PNG_SIZES,
  androidAdaptiveXml,
  androidBackgroundXml,
  iosContentsJson,
  normalizeAndroidName,
  normalizeHexColor,
  windowsIconRc,
  windowsReadme,
  type IconMode,
  type PreviewFormat,
} from '../../lib/app-icons';
import { formatBytes, required, setStatus } from '../../lib/tool-ui';
import { downloadBlob } from '../../lib/download';
import { setupDropzone, setDropzoneFile, resetDropzone } from '../../lib/dropzone';
import {
  canvasToPngBytes,
  canvasToPreviewUrl,
  loadIconSource,
  renderIconCanvas,
  type IconShape,
  type IconSource,
} from './render';

const MAX_BYTES = 10 * 1024 * 1024;

const DROP_TITLE = 'Drop image here or click to upload';
const DROP_HINT = 'PNG, JPG, WebP or SVG · up to 10 MiB';

const EMPTY_TEXT: Record<IconMode, string> = {
  web: 'Upload an image to see browser-tab, Apple touch and Android home-screen previews.',
  mobile: 'Upload an image to see live previews for iOS and Android.',
  windows: 'Upload an image to see Windows desktop, taskbar and transparent mascot previews.',
};

const PREVIEW_ROLES: readonly { role: string; shape: IconShape; size: number }[] = [
  { role: 'mobile-round', shape: 'circle', size: 256 },
  { role: 'mobile-squircle', shape: 'rounded', size: 256 },
  { role: 'mobile-legacy', shape: 'rounded-soft', size: 256 },
  { role: 'mobile-device', shape: 'opaque', size: 256 },
  { role: 'web-icon', shape: 'web', size: 256 },
  { role: 'windows-app', shape: 'rounded', size: 256 },
  { role: 'windows-mascot', shape: 'mascot', size: 256 },
];

function textBytes(text: string): Uint8Array {
  return new TextEncoder().encode(text);
}

function webTree(): string {
  return [
    'favicon.ico',
    'favicon-16x16.png',
    'favicon-32x32.png',
    'apple-touch-icon.png',
    'android-chrome-192x192.png',
    'android-chrome-512x512.png',
    'site.webmanifest',
    'head-snippet.html',
  ].join('\n');
}

function mobileTree(name: string): string {
  const lines = [
    'android/',
    '  ic_launcher-web.png',
    '  playstore-icon.png',
    '  values/',
    `    ${name}_background.xml`,
    '  mipmap-anydpi-v26/',
    `    ${name}.xml`,
    `    ${name}_round.xml`,
  ];
  for (const density of ANDROID_DENSITIES) {
    lines.push(`  mipmap-${density.id}/`);
    lines.push(`    ${name}.png (${density.legacy}px)`);
    lines.push(`    ${name}_round.png (${density.legacy}px)`);
    if (density.foreground !== null) {
      lines.push(`    ${name}_foreground.png (${density.foreground}px)`);
    }
  }
  lines.push('ios/');
  for (const file of IOS_ITUNES_FILES) lines.push(`  ${file.filename} (${file.size}px)`);
  lines.push('  AppIcon.appiconset/');
  lines.push('    Contents.json');
  for (const file of IOS_APPICON_FILES) lines.push(`    ${file.filename} (${file.size}px)`);
  return lines.join('\n');
}

function windowsTree(): string {
  const lines = ['windows/', '  icon.ico', '  mascot.ico', '  icon.rc', '  README.txt'];
  for (const size of WINDOWS_PNG_SIZES) {
    lines.push(`  icon-${size}.png`);
    lines.push(`  mascot-${size}.png`);
  }
  return lines.join('\n');
}

export function mountFaviconGenerator(): void {
  const root = document.querySelector<HTMLElement>('[data-tool="favicon-generator"]');
  if (!root) return;

  const zone = required<HTMLElement>('#fv-zone', root);
  const fileInput = required<HTMLInputElement>('#fv-file', root);
  const status = required<HTMLElement>('#fv-status', root);
  const panel = required<HTMLElement>('#fv-panel', root);
  const empty = required<HTMLElement>('#fv-empty', root);
  const emptyText = required<HTMLElement>('#fv-empty-text', root);
  const meta = required<HTMLElement>('#fv-meta', root);
  const generateButton = required<HTMLButtonElement>('#fv-generate', root);
  const clearButton = required<HTMLButtonElement>('#fv-clear', root);
  const zoomInput = required<HTMLInputElement>('#fv-zoom', root);
  const zoomValue = required<HTMLElement>('#fv-zoom-value', root);
  const bgPicker = required<HTMLInputElement>('#fv-bg-picker', root);
  const bgInput = required<HTMLInputElement>('#fv-bg', root);
  const bgError = required<HTMLElement>('#fv-bg-error', root);
  const androidNameInput = required<HTMLInputElement>('#fv-android-name', root);
  const packageSummary = required<HTMLElement>('#fv-package-summary', root);
  const packageTree = required<HTMLElement>('#fv-package-tree', root);
  const modeButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-icon-mode]'));
  const modeOnlyFields = Array.from(root.querySelectorAll<HTMLElement>('[data-mode-only]'));
  const previewModes = Array.from(root.querySelectorAll<HTMLElement>('[data-preview-mode]'));
  const formatButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-preview-format]'));
  const appLabels = Array.from(root.querySelectorAll<HTMLElement>('[data-app-label]'));

  let mode: IconMode = 'mobile';
  let previewFormat: PreviewFormat = 'png';
  let source: IconSource | null = null;
  let background = DEFAULT_BACKGROUND;
  let previewUrls: string[] = [];
  let previewToken = 0;
  let previewTimer: number | undefined;
  let busy = false;

  const revokePreviews = (): void => {
    previewToken += 1;
    for (const url of previewUrls) URL.revokeObjectURL(url);
    previewUrls = [];
  };

  const releaseSource = (): void => {
    source?.release();
    source = null;
  };

  const updateZoomLabel = (): void => {
    const zoom = Number(zoomInput.value) || 0;
    zoomValue.textContent = `${zoom > 0 ? '+' : ''}${zoom}% zoom`;
  };

  const updateLabels = (): void => {
    const name = androidNameInput.value.trim() || 'App name';
    for (const label of appLabels) label.textContent = name;
  };

  const updatePackageInfo = (): void => {
    const selected = ICON_MODES.find((item) => item.id === mode) ?? ICON_MODES[1]!;
    packageSummary.textContent = selected.summary;
    packageTree.textContent =
      mode === 'web'
        ? webTree()
        : mode === 'mobile'
          ? mobileTree(normalizeAndroidName(androidNameInput.value))
          : windowsTree();
    for (const field of modeOnlyFields) {
      const modes = (field.dataset.modeOnly ?? '').split(/\s+/).filter(Boolean);
      field.hidden = !modes.includes(mode);
    }
    for (const section of previewModes) {
      section.hidden = section.dataset.previewMode !== mode;
    }
    emptyText.textContent = EMPTY_TEXT[mode];
  };

  const renderPreview = async (): Promise<void> => {
    if (!source) return;
    const loaded = source;
    const token = ++previewToken;
    const options = { zoom: Number(zoomInput.value) || 0, background };
    const rendered = await Promise.all(
      PREVIEW_ROLES.map(async (item) => {
        const canvas = renderIconCanvas(loaded, item.size, item.shape, options);
        const url = await canvasToPreviewUrl(canvas, previewFormat);
        return { role: item.role, url };
      }),
    );
    if (token !== previewToken) {
      for (const item of rendered) URL.revokeObjectURL(item.url);
      return;
    }
    for (const oldUrl of previewUrls) URL.revokeObjectURL(oldUrl);
    previewUrls = rendered.map((item) => item.url);
    for (const item of rendered) {
      root.querySelectorAll<HTMLImageElement>(`[data-preview="${item.role}"]`).forEach((image) => {
        image.src = item.url;
      });
    }
  };

  const schedulePreview = (): void => {
    if (!source) return;
    if (previewTimer !== undefined) window.clearTimeout(previewTimer);
    previewTimer = window.setTimeout(() => {
      void renderPreview().catch((error: unknown) => {
        setStatus(status, error instanceof Error ? error.message : 'The live preview could not be rendered.', 'error');
      });
    }, 25);
  };

  const setMode = (nextMode: IconMode): void => {
    mode = nextMode;
    for (const button of modeButtons) {
      const active = button.dataset.iconMode === nextMode;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-selected', String(active));
    }
    updatePackageInfo();
    if (source) schedulePreview();
  };

  const setPreviewFormat = (nextFormat: PreviewFormat): void => {
    previewFormat = nextFormat;
    for (const button of formatButtons) {
      const active = button.dataset.previewFormat === nextFormat;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    }
    if (source) void renderPreview().catch(() => undefined);
  };

  const applyBackground = (value: string): boolean => {
    const normalized = normalizeHexColor(value);
    if (!normalized) return false;
    background = normalized;
    bgPicker.value = normalized;
    bgError.textContent = '';
    bgInput.removeAttribute('aria-invalid');
    return true;
  };

  const resetControls = (): void => {
    zoomInput.value = '0';
    bgPicker.value = DEFAULT_BACKGROUND;
    bgInput.value = DEFAULT_BACKGROUND.toUpperCase();
    bgError.textContent = '';
    bgInput.removeAttribute('aria-invalid');
    background = DEFAULT_BACKGROUND;
    androidNameInput.value = DEFAULT_ANDROID_NAME;
    updateZoomLabel();
    updateLabels();
    updatePackageInfo();
    setPreviewFormat('png');
  };

  const clearAll = (announce: boolean): void => {
    if (busy) return;
    releaseSource();
    revokePreviews();
    panel.hidden = true;
    empty.hidden = false;
    meta.hidden = true;
    meta.textContent = '';
    generateButton.disabled = true;
    fileInput.value = '';
    resetControls();
    resetDropzone(zone, DROP_TITLE, DROP_HINT);
    if (announce) setStatus(status, 'Cleared. The image was released from this tab.', 'info');
  };

  const load = async (file: File): Promise<void> => {
    if (busy) return;
    if (file.size > MAX_BYTES) {
      setStatus(status, 'That image is larger than the 10 MiB limit.', 'error');
      return;
    }
    setStatus(status, 'Reading image locally…', 'info');
    try {
      const loaded = await loadIconSource(file);
      releaseSource();
      revokePreviews();
      source = loaded;
      panel.hidden = false;
      empty.hidden = true;
      generateButton.disabled = false;
      meta.hidden = false;
      meta.textContent = `${file.name} · ${loaded.width}×${loaded.height} · ${formatBytes(file.size)} · ${loaded.type.replace('image/', '').toUpperCase()}`;
      setDropzoneFile(zone, file.name, 'Drop or click to choose a different image.');
      setStatus(
        status,
        'Image loaded. Adjust padding, colour or name and check the live preview before downloading.',
        'success',
      );
      await renderPreview();
    } catch (error) {
      releaseSource();
      source = null;
      revokePreviews();
      panel.hidden = true;
      empty.hidden = false;
      generateButton.disabled = true;
      meta.hidden = true;
      meta.textContent = '';
      setStatus(status, error instanceof Error ? error.message : 'That image could not be read.', 'error');
      resetDropzone(zone, DROP_TITLE, DROP_HINT);
    }
  };

  setupDropzone({ zone, input: fileInput, onFile: (file) => void load(file) });

  for (const button of modeButtons) {
    button.addEventListener('click', () => setMode(button.dataset.iconMode as IconMode));
  }

  root.querySelector<HTMLElement>('.icon-mode-tabs')?.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    const currentIndex = modeButtons.findIndex((button) => button.dataset.iconMode === mode);
    if (currentIndex < 0) return;
    event.preventDefault();
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    const next = modeButtons[(currentIndex + delta + modeButtons.length) % modeButtons.length];
    if (!next) return;
    setMode(next.dataset.iconMode as IconMode);
    next.focus();
  });

  zoomInput.addEventListener('input', () => {
    updateZoomLabel();
    schedulePreview();
  });

  bgPicker.addEventListener('input', () => {
    if (applyBackground(bgPicker.value)) {
      bgInput.value = background.toUpperCase();
      schedulePreview();
    }
  });

  bgInput.addEventListener('input', () => {
    if (applyBackground(bgInput.value)) {
      schedulePreview();
    } else {
      bgInput.setAttribute('aria-invalid', 'true');
    }
  });

  bgInput.addEventListener('blur', () => {
    bgInput.value = background.toUpperCase();
    bgError.textContent = '';
    bgInput.removeAttribute('aria-invalid');
  });

  androidNameInput.addEventListener('input', () => {
    updateLabels();
    updatePackageInfo();
  });

  androidNameInput.addEventListener('blur', () => {
    androidNameInput.value = normalizeAndroidName(androidNameInput.value);
    updateLabels();
    updatePackageInfo();
  });

  for (const button of formatButtons) {
    button.addEventListener('click', () => setPreviewFormat(button.dataset.previewFormat as PreviewFormat));
  }

  generateButton.addEventListener('click', async () => {
    if (!source || busy) return;
    const loaded = source;
    busy = true;
    generateButton.disabled = true;
    clearButton.disabled = true;
    setStatus(status, 'Rendering icon package locally…', 'info');
    try {
      const options = { zoom: Number(zoomInput.value) || 0, background };
      const pngCache = new Map<string, Uint8Array>();
      const png = async (size: number, shape: IconShape): Promise<Uint8Array> => {
        const key = `${size}:${shape}`;
        let bytes = pngCache.get(key);
        if (!bytes) {
          const canvas = renderIconCanvas(loaded, size, shape, options);
          bytes = await canvasToPngBytes(canvas);
          pngCache.set(key, bytes);
        }
        return bytes;
      };

      const files: Record<string, Uint8Array> = {};
      let filename = 'favicon-package.zip';
      let summary = '';

      if (mode === 'web') {
        const rendered = await Promise.all(
          FAVICON_PNG_SIZES.map(async (size) => ({ size, png: await png(size, 'web') })),
        );
        const bySize = new Map(rendered.map((item) => [item.size, item]));
        const icoIcons = (await Promise.all(
          ICO_SIZES.map(async (size) => {
            const existing = bySize.get(size);
            return { size, png: existing?.png ?? (await png(size, 'web')) };
          }),
        )) as RenderedIcon[];
        files['favicon.ico'] = buildIco(icoIcons);
        for (const size of [16, 32, 180, 192, 512] as const) {
          files[
            size === 16
              ? 'favicon-16x16.png'
              : size === 32
                ? 'favicon-32x32.png'
                : size === 180
                  ? 'apple-touch-icon.png'
                  : `android-chrome-${size}x${size}.png`
          ] = await png(size, 'web');
        }
        files['site.webmanifest'] = textBytes(manifestJson());
        files['head-snippet.html'] = textBytes(headSnippet());
        filename = 'favicon-package.zip';
        summary = 'Favicon ZIP created: ICO, PNGs, manifest and head snippet.';
      } else if (mode === 'mobile') {
        const name = normalizeAndroidName(androidNameInput.value);
        androidNameInput.value = name;
        updateLabels();
        updatePackageInfo();

        for (const density of ANDROID_DENSITIES) {
          files[`android/mipmap-${density.id}/${name}.png`] = await png(density.legacy, 'rounded-soft');
          files[`android/mipmap-${density.id}/${name}_round.png`] = await png(density.legacy, 'circle');
          if (density.foreground !== null) {
            files[`android/mipmap-${density.id}/${name}_foreground.png`] = await png(density.foreground, 'foreground');
          }
        }
        files['android/ic_launcher-web.png'] = await png(512, 'rounded');
        files['android/playstore-icon.png'] = await png(512, 'opaque');
        files[`android/mipmap-anydpi-v26/${name}.xml`] = textBytes(androidAdaptiveXml(name));
        files[`android/mipmap-anydpi-v26/${name}_round.xml`] = textBytes(androidAdaptiveXml(name));
        files[`android/values/${name}_background.xml`] = textBytes(androidBackgroundXml(name, background));

        for (const file of IOS_ITUNES_FILES) {
          files[`ios/${file.filename}`] = await png(file.size, 'opaque');
        }
        for (const file of IOS_APPICON_FILES) {
          files[`ios/AppIcon.appiconset/${file.filename}`] = await png(file.size, 'opaque');
        }
        files['ios/AppIcon.appiconset/Contents.json'] = textBytes(iosContentsJson());
        filename = 'app-icons-ios-android.zip';
        summary = `App icon ZIP created: ${MOBILE_FILE_COUNT} files for iOS and Android.`;
      } else {
        for (const size of WINDOWS_PNG_SIZES) {
          files[`windows/icon-${size}.png`] = await png(size, 'rounded');
          files[`windows/mascot-${size}.png`] = await png(size, 'mascot');
        }
        const appIco = (await Promise.all(
          WINDOWS_ICO_SIZES.map(async (size) => ({ size, png: await png(size, 'rounded') })),
        )) as RenderedIcon[];
        const mascotIco = (await Promise.all(
          WINDOWS_ICO_SIZES.map(async (size) => ({ size, png: await png(size, 'mascot') })),
        )) as RenderedIcon[];
        files['windows/icon.ico'] = buildIco(appIco);
        files['windows/mascot.ico'] = buildIco(mascotIco);
        files['windows/icon.rc'] = textBytes(windowsIconRc());
        files['windows/README.txt'] = textBytes(windowsReadme());
        filename = 'windows-desktop-icons.zip';
        summary = `Windows icon ZIP created: ${WINDOWS_FILE_COUNT} files, including app icon and mascot ICO sets.`;
      }

      const zipped = zipSync(files, { level: 6 });
      downloadBlob(filename, new Blob([new Uint8Array(zipped)], { type: 'application/zip' }));
      setStatus(status, summary, 'success');
    } catch (error) {
      setStatus(status, error instanceof Error ? error.message : 'The icon package could not be created.', 'error');
    } finally {
      busy = false;
      generateButton.disabled = !source;
      clearButton.disabled = false;
    }
  });

  clearButton.addEventListener('click', () => {
    clearAll(true);
    fileInput.focus();
  });

  updatePackageInfo();
  updateZoomLabel();
  updateLabels();
  setPreviewFormat('png');
  setMode('mobile');
  setStatus(status, 'Choose an image to generate favicons, app icons or Windows desktop / mascot icons locally.');
}
