export type LocaleCode = 'en' | 'es' | 'pt' | 'fr' | 'de' | 'it' | 'ru' | 'id' | 'ja' | 'ko' | 'zh' | 'ar' | 'vi';

export interface LocaleDefinition {
  code: LocaleCode;
  /** URL segment (empty for English). */
  path: string;
  name: string;
  englishName: string;
  htmlLang: string;
  hreflang: string;
  ogLocale: string;
  dir: 'ltr' | 'rtl';
}

export const DEFAULT_LOCALE: LocaleCode = 'en';

export const LOCALES: LocaleDefinition[] = [
  {
    code: 'en',
    path: '',
    name: 'English',
    englishName: 'English',
    htmlLang: 'en',
    hreflang: 'en',
    ogLocale: 'en_US',
    dir: 'ltr',
  },
  {
    code: 'es',
    path: 'es',
    name: 'Español',
    englishName: 'Spanish',
    htmlLang: 'es',
    hreflang: 'es',
    ogLocale: 'es_ES',
    dir: 'ltr',
  },
  {
    code: 'pt',
    path: 'pt',
    name: 'Português',
    englishName: 'Portuguese',
    htmlLang: 'pt',
    hreflang: 'pt',
    ogLocale: 'pt_BR',
    dir: 'ltr',
  },
  {
    code: 'fr',
    path: 'fr',
    name: 'Français',
    englishName: 'French',
    htmlLang: 'fr',
    hreflang: 'fr',
    ogLocale: 'fr_FR',
    dir: 'ltr',
  },
  {
    code: 'de',
    path: 'de',
    name: 'Deutsch',
    englishName: 'German',
    htmlLang: 'de',
    hreflang: 'de',
    ogLocale: 'de_DE',
    dir: 'ltr',
  },
  {
    code: 'it',
    path: 'it',
    name: 'Italiano',
    englishName: 'Italian',
    htmlLang: 'it',
    hreflang: 'it',
    ogLocale: 'it_IT',
    dir: 'ltr',
  },
  {
    code: 'ru',
    path: 'ru',
    name: 'Русский',
    englishName: 'Russian',
    htmlLang: 'ru',
    hreflang: 'ru',
    ogLocale: 'ru_RU',
    dir: 'ltr',
  },
  {
    code: 'id',
    path: 'id',
    name: 'Bahasa Indonesia',
    englishName: 'Indonesian',
    htmlLang: 'id',
    hreflang: 'id',
    ogLocale: 'id_ID',
    dir: 'ltr',
  },
  {
    code: 'ja',
    path: 'ja',
    name: '日本語',
    englishName: 'Japanese',
    htmlLang: 'ja',
    hreflang: 'ja',
    ogLocale: 'ja_JP',
    dir: 'ltr',
  },
  {
    code: 'ko',
    path: 'ko',
    name: '한국어',
    englishName: 'Korean',
    htmlLang: 'ko',
    hreflang: 'ko',
    ogLocale: 'ko_KR',
    dir: 'ltr',
  },
  {
    code: 'zh',
    path: 'zh',
    name: '简体中文',
    englishName: 'Chinese (Simplified)',
    htmlLang: 'zh-Hans',
    hreflang: 'zh-Hans',
    ogLocale: 'zh_CN',
    dir: 'ltr',
  },
  {
    code: 'ar',
    path: 'ar',
    name: 'العربية',
    englishName: 'Arabic',
    htmlLang: 'ar',
    hreflang: 'ar',
    ogLocale: 'ar_AR',
    dir: 'rtl',
  },
  {
    code: 'vi',
    path: 'vi',
    name: 'Tiếng Việt',
    englishName: 'Vietnamese',
    htmlLang: 'vi',
    hreflang: 'vi',
    ogLocale: 'vi_VN',
    dir: 'ltr',
  },
];

export const TRANSLATED_LOCALES = LOCALES.filter((locale) => locale.code !== 'en');

export function localeByCode(code: string): LocaleDefinition {
  return LOCALES.find((locale) => locale.code === code) ?? LOCALES[0]!;
}

export function localizedPath(code: LocaleCode): string {
  return code === 'en' ? '/' : `/${code}`;
}
