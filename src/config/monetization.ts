/**
 * Build-time monetization/analytics policy.
 *
 * Analytics and ads are disabled unless explicitly enabled with a public
 * endpoint/client. The ad policy is an allowlist: no ad slot can be rendered on
 * security/token tools or tools that inspect private files or user text unless
 * the tool is explicitly listed as non-sensitive. Guides are the only other
 * allowed placement.
 */
const env = ((import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env ?? {}) as Record<
  string,
  string | undefined
>;

export const ANALYTICS_ENDPOINT = (env.PUBLIC_ANALYTICS_ENDPOINT ?? '').trim();
export const ANALYTICS_ENABLED = env.PUBLIC_ANALYTICS_ENABLED === 'true' && /^https?:\/\//.test(ANALYTICS_ENDPOINT);

export const ADS_CLIENT = (env.PUBLIC_ADS_CLIENT ?? '').trim();
export const ADS_ENABLED = env.ADS_ENABLED === 'true' && ADS_CLIENT.length > 0;

/** Conservative allowlist: calculators and colour/design utilities only. */
export const AD_ALLOWED_TOOL_IDS: ReadonlySet<string> = new Set([
  'percentage-calculator',
  'date-calculator',
  'unit-converter',
  'color-palette',
  'color-converter',
  'color-contrast-checker',
]);

export type AdPlacementKind = 'tool' | 'guide';

export interface AdPlacementContext {
  kind: AdPlacementKind;
  toolId?: string | null;
  adsEnabled?: boolean;
  client?: string | null;
}

export function isSensitiveTool(toolId: string): boolean {
  return !AD_ALLOWED_TOOL_IDS.has(toolId);
}

export function canPlaceAd({
  kind,
  toolId,
  adsEnabled = ADS_ENABLED,
  client = ADS_CLIENT,
}: AdPlacementContext): boolean {
  if (!adsEnabled || !client) return false;
  if (kind === 'guide') return true;
  if (!toolId) return false;
  return AD_ALLOWED_TOOL_IDS.has(toolId);
}
