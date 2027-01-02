import { SITE } from '../config/site';
import { p, table, ul, type AhatrovePolicySection, type AhatrovePolicyUi } from './ahatrove-privacy-shared';

const mail = `<a href="mailto:${SITE.contactEmail}">${SITE.contactEmail}</a>`;

export const EN_UI: AhatrovePolicyUi = {
  title: 'AhaTrove Privacy Policy',
  description:
    'How AhaTrove stores child profiles, reading progress, notes and backups on-device: no accounts, ads or tracking, with network only for this policy.',
  h1: 'AhaTrove Privacy Policy',
  eyebrow: 'AhaTrove · Privacy',
  lede: 'How AhaTrove stores child profiles, reading progress, journals and parent controls locally, and the limited network features used for this policy page and store updates.',
  meta: 'Effective date: January 2, 2027 · Version 1.1 · Applies to AhaTrove 2.3.0 for Android and Windows 10/11',
  notice: `<strong>At a glance.</strong> AhaTrove is a local-first reading and discovery library for families. Child profiles, reading progress, journal notes, quiz results, preferences and parent controls stay in app-private storage on your device. There are no accounts, ads, analytics or tracking SDKs. The app uses the internet only to display this privacy policy on demand and, when installed from a store, to let Google Play or Microsoft Store handle app updates. A parent can delete profiles or all family data at any time.`,
  home: 'Home',
  privacy: 'Privacy',
  current: 'AhaTrove Privacy Policy',
  breadcrumbAria: 'Breadcrumb',
  tocTitle: 'On this page',
  languageLabel: 'Language',
  printNote: 'Printing keeps the full policy text.',
  morePolicies: `<strong>More policies.</strong> Browse the <a href="/privacy/apps">app privacy directory</a> for every TinkerFern and XingZhuang app policy, or read the <a href="/privacy">TinkerFern website privacy policy</a>.`,
  allPolicies: 'All app privacy policies',
};

export const EN_SECTIONS: AhatrovePolicySection[] = [
  {
    id: 'introduction',
    heading: '1. Introduction and Scope',
    html: p(
      `AhaTrove is a local-first children&rsquo;s discovery and reading library for Android and Windows. A parent or guardian creates local child profiles, chooses age-adapted content and routines, and the child reads curated knowledge packs, completes short activities and keeps a private journal. This Privacy Policy explains what AhaTrove stores on your device, when the app uses a network connection, and the choices parents have over family data.`,
      `AhaTrove is published by <strong>${SITE.legalName}</strong> under the TinkerFern brand. This policy applies to the AhaTrove application version 2.3.0 on Android and Windows 10/11. It is separate from the TinkerFern website; visits to the website and the hosting of this policy page are covered by the <a href="/privacy">TinkerFern website privacy policy</a>.`,
    ),
  },
  {
    id: 'identification',
    heading: '2. Application and Publisher Identification',
    html: table(
      'AhaTrove application and publisher identification',
      ['Item', 'Details'],
      [
        ['Application', 'AhaTrove &mdash; local-first children&rsquo;s discovery and reading library'],
        ['Application ID (Android)', '<code>com.xingzhuang.aha_trove</code>'],
        ['Version covered', '2.3.0'],
        ['Platforms', 'Android and Windows 10/11 desktop'],
        ['Publisher', SITE.legalName],
        [
          'Website hosting this policy',
          `TinkerFern &mdash; <a href="https://www.tinkerfern.work/">www.tinkerfern.work</a>`,
        ],
        ['Privacy contact', mail],
        ['Effective date', 'January 2, 2027'],
      ],
    ),
  },
  {
    id: 'information',
    heading: '3. Information AhaTrove Stores on Your Device',
    html:
      p(
        `All information below is stored locally in app-private storage on the device (a local SQLite database and private files). AhaTrove does not have user accounts, cloud sync, a publisher backend, advertising or analytics.`,
      ) +
      table(
        'Information stored by AhaTrove',
        ['Data', 'How it is used', 'Leaves the device?'],
        [
          [
            'Child display name (chosen by the parent), age band (7&ndash;9 or 10&ndash;12), reading level and interests',
            'Stored in the local SQLite database for greetings, profile switching and age-appropriate content selection.',
            'No',
          ],
          [
            'Per-profile preferences and parental controls',
            'Text size, line spacing, night reading, read-aloud voice, vocabulary hints, reduced motion, avatar colour, allowed content and routine settings stored locally.',
            'No',
          ],
          [
            'Reading progress, saved articles, journal notes and quiz results',
            'Resume points, saved library entries, child-written reflections and short quiz summaries stored locally for the profile.',
            'No',
          ],
          [
            'Reading activity',
            'Foreground reading seconds per local day, used only for the parent reading summary.',
            'No',
          ],
          [
            'Parent PIN and recovery code',
            'Only salted PBKDF2-HMAC-SHA256 hashes, salts, iteration counts and failed-attempt counters are stored, never the plain PIN or recovery code.',
            'No',
          ],
          [
            'App preferences, gate session state and device settings',
            'App language, night theme, eye-comfort reminders, preferred voice key, lockout deadlines and other settings stored locally.',
            'No',
          ],
          [
            'Content packs, illustrations, photographs and learning records',
            'Approved content and media are stored locally so the library works offline. Installed pack metadata and backups are kept on the device.',
            'No',
          ],
          [
            'Safety snapshots and backups',
            'Pre-restore safety snapshots are kept in app-private storage. Exports and backups are created only when a parent chooses them.',
            'Only by explicit parent action',
          ],
        ],
      ) +
      p(
        `AhaTrove does not ask for an exact date of birth, home address, location, contacts, photos, microphone recordings, advertising identifier, email address or account. Parents choose the display name and should avoid real full names if they prefer.`,
      ),
  },
  {
    id: 'childrens-privacy',
    heading: '4. Children&rsquo;s Privacy and Parental Controls',
    html: p(
      `AhaTrove is designed for family use with a parent or guardian in control. Profiles, content controls, routine settings, data export and deletion, and the privacy policy link are placed behind a parent gate protected by a parent PIN. The child experience contains no advertising, no social features, no messaging, no public profiles, no external links in child mode and no in-app purchases.`,
      `Read-aloud uses the device&rsquo;s operating-system speech engine. AhaTrove does not record the child, does not build a voice profile and does not send voice data to the publisher. Parents can choose whether a child profile exists, what it may read and when optional reminders appear. AhaTrove does not knowingly collect personal information from children for the publisher, because family data is stored only on the device and is not transmitted to the publisher.`,
      `If you are a parent or guardian and have a question about a child&rsquo;s data, contact us using Section 15. Because we do not hold a server copy of family data, you can review, export or delete it directly in the app.`,
    ),
  },
  {
    id: 'local-network',
    heading: '5. Local Storage, Offline Use and Network Activity',
    html: p(
      `AhaTrove is offline by design. The library, search, journal, quiz, discovery experiences and parent features work with networking disabled and do not require a connection. The app contains no publisher-operated server, no analytics SDK, no crash-reporting SDK and no advertising SDK.`,
      `To show this Privacy Policy inside the app, the Android build declares the standard <code>INTERNET</code> permission. This permission is used solely when a parent opens the Privacy Policy item in the PIN-protected Parent Corner, which loads this policy page from <code>www.tinkerfern.work</code> in an embedded WebView. The WebView is restricted to TinkerFern pages; the app does not send child profiles, journals, reading progress, backups or other family data to the website or to the publisher. No network request is made at app startup or during child reading activities.`,
      `When the policy page is loaded, the hosting provider (Vercel) and TinkerFern receive standard request metadata such as IP address, browser or app user-agent, requested URL and timestamp, as described in the <a href="/privacy">TinkerFern website privacy policy</a>. This page does not load advertising or third-party tracking scripts. On Windows, the same page is displayed using the Microsoft Edge WebView2 runtime, which processes standard request metadata under Microsoft&rsquo;s privacy statement.`,
      `Content packs and backups are imported or saved through the operating system&rsquo;s file picker only. AhaTrove validates imported content packs and backups before use and rejects unsafe archive paths.`,
    ),
  },
  {
    id: 'updates-store',
    heading: '6. App Distribution and Store Updates',
    html: p(
      `When AhaTrove is installed from Google Play, the app includes Google Play In-App Updates (Play Core) so a parent can check for and install available updates through Google Play. Update availability, download, installation and related diagnostics are handled by Google Play and Google Play services under <a href="https://policies.google.com/privacy">Google&rsquo;s Privacy Policy</a>. The app does not send family data, child profiles or journals to Google for update checks. When AhaTrove is installed from Microsoft Store or as a signed desktop package, updates are managed by the Microsoft Store or the operating system&rsquo;s package installer under Microsoft&rsquo;s privacy statement. Direct-install builds do not self-update silently.`,
    ),
  },
  {
    id: 'speech-tts',
    heading: '7. Read-Aloud and Text-to-Speech',
    html: p(
      `Read-aloud sends the article text selected for reading to the device&rsquo;s operating-system text-to-speech engine (Android TextToSpeech or Windows speech synthesis). Depending on the device and the installed speech engine selected by the device owner, that engine may process the text locally or use its own voice service. AhaTrove itself does not record audio, keep an audio history or upload speech data to the publisher. Voice availability depends on the voices installed on the device.`,
    ),
  },
  {
    id: 'permissions',
    heading: '8. Permissions and Device Features',
    html: ul(
      `<strong>Internet (Android):</strong> used only for the in-app WebView that displays this Privacy Policy page and for Google Play update functionality described in Section 6.`,
      `<strong>Notifications (Android):</strong> requested only after a parent turns on the optional daily reading reminder (off by default). Reminders are scheduled locally, with no push server.`,
      `<strong>Receive boot completed (Android):</strong> manifest-only, used to restore a parent&rsquo;s optional local reminder after a device restart.`,
      `<strong>Vibrate (Android):</strong> optional haptic feedback for app interactions and notifications.`,
      `<strong>Text-to-speech service query (Android):</strong> manifest-only, used to connect to the device speech engine for read-aloud.`,
      `<strong>Windows:</strong> uses operating-system speech, notification and WebView2 capabilities; no additional app permissions are requested.`,
      `AhaTrove requests no storage permission and no camera, microphone, location or contacts access. Files are chosen only through the system file picker.`,
    ),
  },
  {
    id: 'backups',
    heading: '9. Backups, Exports and Passphrase Encryption',
    html: p(
      `A parent can export or back up family data to a location they choose. Backup and export files leave the app only when the parent explicitly saves or shares them; AhaTrove never uploads them. Optional passphrase encryption protects backup contents with PBKDF2-HMAC-SHA256 key derivation and AES-256-GCM. If the passphrase is lost, the encrypted backup cannot be recovered by the publisher or by AhaTrove. AhaTrove does not operate a cloud copy of your family data. External backup and export files remain under the parent&rsquo;s control and should be stored securely.`,
    ),
  },
  {
    id: 'retention',
    heading: '10. Retention and Deletion',
    html: p(
      `Family data stays in app-private storage until a parent deletes it. In the PIN-protected Parent Corner you can delete a single child profile, all profiles, or all family data and settings, including the parent PIN hash and in-app safety snapshots. Deleting a profile removes its progress, journal, saved items, quiz results and personal assets. External backup or export files are outside the app&rsquo;s control and are not deleted by in-app deletion. Uninstalling AhaTrove or clearing its app storage removes app-private data according to the operating system&rsquo;s behavior.`,
    ),
  },
  {
    id: 'security',
    heading: '11. Security',
    html: p(
      `AhaTrove relies on app-private storage, the device account, screen lock and OS sandbox. Parent PINs and recovery codes are stored only as salted PBKDF2 hashes, and the parent session is memory-only with an idle timeout and re-lock on backgrounding. Content packs and backups are validated before use. AhaTrove does not write child names, notes or sensitive settings to logs or crash reports. Backups are not encrypted unless the parent sets a passphrase; protect your device and stored backup files. No method of storage is completely secure, so keep your device and backups safe.`,
    ),
  },
  {
    id: 'third-parties',
    heading: '12. Third-Party Services and Links',
    html: p(
      `AhaTrove does not sell, rent or share personal information and does not include advertising, analytics, attribution or crash-reporting SDKs. The limited third-party interactions are:`,
      `<strong>Google Play / Google Play services</strong> for installation, in-app updates and store diagnostics, governed by <a href="https://policies.google.com/privacy">Google&rsquo;s Privacy Policy</a>; <strong>TinkerFern and Vercel</strong> for hosting this policy page, governed by the <a href="/privacy">TinkerFern website privacy policy</a>; <strong>Microsoft Store and Microsoft Edge WebView2</strong> on Windows, governed by <a href="https://privacy.microsoft.com/privacystatement">Microsoft&rsquo;s privacy statement</a>; and the device&rsquo;s <strong>text-to-speech engine</strong>.`,
      `This policy page may contain links to external sites such as Google or Microsoft policy pages. Those sites have their own privacy practices. AhaTrove does not open external links in child mode; the embedded WebView stays on TinkerFern pages and links to other hosts are not loaded inside the app.`,
    ),
  },
  {
    id: 'rights',
    heading: '13. Your Choices and Rights',
    html: p(
      `Parents and guardians can review, edit and delete profile data at any time in the parent area, export a portable copy, and choose whether reminders, read-aloud and advanced content are available. Depending on where you live (for example under the GDPR, UK GDPR, CCPA/CPRA, LGPD or similar laws), you may have rights to access, correct, delete, port, restrict or object to processing of personal information, and to complain to a supervisory authority. Because AhaTrove stores family data only on your device and the publisher holds no server copy, those choices are exercised directly in the app or by uninstalling the app. The publisher does not sell personal information or share it for cross-context behavioural advertising.`,
      `If you contact support by email, we receive your email address and the contents of your message, use them only to respond to your request and keep them only as long as needed or required by law. Do not include a child&rsquo;s personal details in support emails.`,
    ),
  },
  {
    id: 'changes',
    heading: '14. Changes to This Privacy Policy',
    html: p(
      `We may update this policy when AhaTrove changes its features, content packs, permissions or data handling. The revised policy will be published on this page with a new effective date and version number, and the in-app privacy link will open the current version. AhaTrove has no account or mailing list, so please review this page periodically.`,
    ),
  },
  {
    id: 'contact',
    heading: '15. Contact Information',
    html: p(
      `For privacy questions or requests about AhaTrove, email ${mail} or use the <a href="/contact">TinkerFern contact page</a>. Please include the app name and platform so we can respond accurately.`,
      `AhaTrove is published under the name <strong>${SITE.legalName}</strong>, and this policy is hosted by TinkerFern at <a href="https://www.tinkerfern.work/privacy/ahatrove">www.tinkerfern.work/privacy/ahatrove</a>. This policy describes the AhaTrove 2.3.0 implementation and is not legal advice.`,
    ),
  },
];
