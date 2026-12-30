import { SITE } from '../config/site';
import { EN_SECTIONS } from './civimorph-privacy-en';
import { VI_SECTIONS } from './civimorph-privacy-vi';
import type { PolicySection } from './civimorph-privacy-shared';

export type CivimorphLocale = 'en' | 'vi';

export const CIVIMORPH_POLICY_PATHS: Record<CivimorphLocale, string> = {
  en: '/privacy/civimorph',
  vi: '/vi/privacy/civimorph',
};

export const CIVIMORPH_POLICY_META = {
  appName: 'Civimorph: Merge & Evolve',
  internalProjectName: 'Nightside',
  version: '2.0.0',
  policyVersion: '1.0-draft',
  effectiveDate: 'December 30, 2026',
  effectiveDateVi: '30 tháng 12 năm 2026',
  effectiveIso: '2026-12-30',
  status: 'draft',
  publicationStatus: 'NOT READY FOR PUBLICATION',
  publicationStatusVi: 'CHƯA SẴN SÀNG CÔNG BỐ',
  contactEmail: SITE.contactEmail,
  supportEmailIsConfirmedForPrivacy: false,
} as const;

/**
 * Publication gate. Deployment of the policy pages and release of the game
 * must stay blocked until every item is resolved and recorded as verified.
 * Keep this list in sync with docs/release/privacy/OWNER_ACTIONS.md.
 */
export const CIVIMORPH_PUBLICATION_GATE_BLOCKERS = [
  'Confirm the registered legal publisher name, registered address and jurisdiction for Civimorph.',
  'Confirm the monitored privacy contact and that the support inbox is actively monitored for privacy requests.',
  'Confirm the intended target audience, age rating and whether an age screen or Families treatment is required.',
  'Confirm the final application ID and package name (current presets use com.example.nightside).',
  'Install and verify the production Play Games Services, Google Play Billing (product nightside_pro) and Google Mobile Ads/UMP plugins with real IDs.',
  'Audit the merged release manifest permissions and verify the release build behaviour on a device.',
  'Create and publish UMP messages for the EEA, UK, Switzerland and supported US states in AdMob.',
  'Decide retention for support correspondence, conflict backups and Play Console order data.',
  'Determine whether an EU/UK representative, DPO or Vietnam impact-assessment filing is required.',
  'Complete the Google Play Data safety form and store listing consistent with the final policy.',
  'Set PRIVACY_URL in the Game to the final hosted URL and obtain explicit owner approval to publish and deploy.',
] as const;

export const CIVIMORPH_PUBLICATION_GATE_BLOCKERS_VI = [
  'Xác nhận tên pháp nhân, địa chỉ đã đăng ký và thẩm quyền tài phán của nhà phát hành Civimorph.',
  'Xác nhận địa chỉ liên hệ quyền riêng tư được theo dõi và hộp thư hỗ trợ được kiểm tra thường xuyên cho các yêu cầu quyền riêng tư.',
  'Xác nhận đối tượng mục tiêu, xếp hạng độ tuổi và việc có cần màn hình kiểm tra độ tuổi hay cách đối xử theo chính sách Gia đình hay không.',
  'Xác nhận mã ứng dụng và tên gói cuối cùng (thiết lập hiện tại dùng com.example.nightside).',
  'Cài đặt và xác minh plugin Play Games Services, Google Play Billing (sản phẩm nightside_pro) và Google Mobile Ads/UMP chính thức với mã thật.',
  'Kiểm tra quyền trong manifest hợp nhất của bản phát hành và xác minh hành vi bản phát hành trên thiết bị.',
  'Tạo và công bố thông báo UMP cho EEA, Vương quốc Anh, Thụy Sĩ và các bang Hoa Kỳ được hỗ trợ trong AdMob.',
  'Quyết định thời hạn lưu trữ cho thư từ hỗ trợ, bản sao lưu xung đột và dữ liệu đơn hàng trong Play Console.',
  'Xác định xem có cần đại diện EU/UK, DPO hoặc hồ sơ đánh giá tác động tại Việt Nam hay không.',
  'Hoàn thành mục An toàn dữ liệu và danh mục Google Play nhất quán với chính sách cuối cùng.',
  'Đặt PRIVACY_URL trong Trò chơi thành địa chỉ lưu trữ cuối cùng và có sự phê duyệt rõ ràng của chủ dự án để công bố, triển khai.',
] as const;

export const CIVIMORPH_HREFLANG: Array<{ hreflang: string; path: string }> = [
  { hreflang: 'en', path: CIVIMORPH_POLICY_PATHS.en },
  { hreflang: 'vi', path: CIVIMORPH_POLICY_PATHS.vi },
  { hreflang: 'x-default', path: CIVIMORPH_POLICY_PATHS.en },
];

export function getCivimorphSections(locale: CivimorphLocale): PolicySection[] {
  return locale === 'vi' ? VI_SECTIONS : EN_SECTIONS;
}

export function getCivimorphAlternates(): Array<{ hreflang: string; href: string }> {
  return CIVIMORPH_HREFLANG.map((alternate) => ({
    hreflang: alternate.hreflang,
    href: new URL(alternate.path, SITE.url).href,
  }));
}

export function getCivimorphCanonical(locale: CivimorphLocale): string {
  return new URL(CIVIMORPH_POLICY_PATHS[locale], SITE.url).href;
}

export const CIVIMORPH_SECTION_IDS = EN_SECTIONS.map((section) => section.id);
export const CIVIMORPH_SECTION_COUNT = EN_SECTIONS.length;
