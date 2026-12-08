import type { LocaleCode } from './config';

export interface ShellCopy {
  skip: string;
  updateReady: string;
  reload: string;
  dismiss: string;
}

export const SHELL: Record<LocaleCode, ShellCopy> = {
  en: {
    skip: 'Skip to main content',
    updateReady: 'A new version of this site is ready.',
    reload: 'Reload',
    dismiss: 'Dismiss update notice',
  },
  es: {
    skip: 'Saltar al contenido principal',
    updateReady: 'Hay una nueva versión de este sitio.',
    reload: 'Recargar',
    dismiss: 'Descartar aviso',
  },
  pt: {
    skip: 'Ir para o conteúdo principal',
    updateReady: 'Há uma nova versão deste site.',
    reload: 'Recarregar',
    dismiss: 'Dispensar aviso',
  },
  fr: {
    skip: 'Aller au contenu principal',
    updateReady: 'Une nouvelle version du site est disponible.',
    reload: 'Recharger',
    dismiss: 'Masquer l’avis',
  },
  de: {
    skip: 'Zum Hauptinhalt springen',
    updateReady: 'Eine neue Version dieser Website ist verfügbar.',
    reload: 'Neu laden',
    dismiss: 'Hinweis schließen',
  },
  it: {
    skip: 'Vai al contenuto principale',
    updateReady: 'È disponibile una nuova versione del sito.',
    reload: 'Ricarica',
    dismiss: 'Chiudi avviso',
  },
  ru: {
    skip: 'Перейти к основному содержимому',
    updateReady: 'Доступна новая версия сайта.',
    reload: 'Обновить',
    dismiss: 'Закрыть уведомление',
  },
  id: {
    skip: 'Lompat ke konten utama',
    updateReady: 'Versi baru situs ini tersedia.',
    reload: 'Muat ulang',
    dismiss: 'Tutup pemberitahuan',
  },
  ja: {
    skip: 'メインコンテンツへ移動',
    updateReady: 'このサイトの新しいバージョンがあります。',
    reload: '再読み込み',
    dismiss: '通知を閉じる',
  },
  ko: {
    skip: '본문으로 건너뛰기',
    updateReady: '새 버전의 사이트가 준비되었습니다.',
    reload: '새로고침',
    dismiss: '알림 닫기',
  },
  zh: { skip: '跳到主要内容', updateReady: '网站有新版本可用。', reload: '重新加载', dismiss: '关闭提示' },
  ar: {
    skip: 'انتقل إلى المحتوى الرئيسي',
    updateReady: 'يتوفر إصدار جديد من هذا الموقع.',
    reload: 'إعادة التحميل',
    dismiss: 'إغلاق التنبيه',
  },
  vi: {
    skip: 'Chuyển đến nội dung chính',
    updateReady: 'Đã có phiên bản mới của trang.',
    reload: 'Tải lại',
    dismiss: 'Đóng thông báo',
  },
};
