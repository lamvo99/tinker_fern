/**
 * Microsoft Store links with per-placement campaign codes.
 *
 * Every Store destination gets a unique utm_campaign value so Store clicks can
 * be attributed to the page/placement that sent them without using cookies or
 * user identifiers. Microsoft Store localizes the `hl` and `gl` params.
 */
export function storeCampaignUrl(baseUrl: string, campaign: string): string {
  const url = new URL(baseUrl);
  url.searchParams.set('utm_source', 'tinkerfern');
  url.searchParams.set('utm_medium', 'website');
  url.searchParams.set('utm_campaign', campaign);
  return url.href;
}

export const BATCHLUME_STORE_URL = 'https://apps.microsoft.com/detail/9n7dw44s6h13?hl=en-US&gl=US';
export const BATCHLUME_STORE_URL_VI = 'https://apps.microsoft.com/detail/9n7dw44s6h13?hl=vi-VN&gl=VN';
