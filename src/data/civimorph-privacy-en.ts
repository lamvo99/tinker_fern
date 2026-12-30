import { SITE } from '../config/site';
import { flag, note, ol, p, table, ul, type PolicySection } from './civimorph-privacy-shared';

const email = SITE.contactEmail;
const mail = `<a href="mailto:${email}">${email}</a>`;
const googlePrivacy = '<a href="https://policies.google.com/privacy">Google Privacy Policy</a>';
const partnerSites =
  '<a href="https://policies.google.com/technologies/partner-sites">How Google uses information from sites or apps that use its services</a>';
const admobDisclosure =
  '<a href="https://developers.google.com/admob/android/privacy/play-data-disclosure">Google AdMob Play data disclosure</a>';
const dataSafety =
  '<a href="https://support.google.com/googleplay/android-developer/answer/10787469">Google Play Data safety guidance</a>';
const familiesPolicy =
  '<a href="https://support.google.com/googleplay/android-developer/answer/9893335">Google Play Families policy</a>';
const familiesSdk =
  '<a href="https://support.google.com/googleplay/android-developer/answer/9900633">Google Play Families self-certified ads SDK list</a>';

export const EN_SECTIONS: PolicySection[] = [
  {
    id: 'introduction',
    title: 'Introduction and Scope',
    html: [
      p(
        'This Privacy Policy explains how personal data is handled when you play <strong>Civimorph: Merge &amp; Evolve</strong> ("Civimorph", "the Game", "we", "us" or "our") on Android through Google Play. It covers the pre-release version 2.0.0 and the production Google Play integrations that are intended to be enabled before release: optional Google Play Games Services, Google Play Billing for the one-time Pro purchase, and Google Mobile Ads (AdMob) with Google UMP consent for the free version.',
      ),
      p(
        'This policy does not cover the TinkerFern website as a whole, other TinkerFern apps (such as Batchlume or Namerly), or third-party websites and apps. Visits to this website are covered by the <a href="/privacy">TinkerFern website privacy policy</a>. Civimorph is an offline-capable single-player game: the developer operates no server and no game account system.',
      ),
      note(
        'Draft status.',
        'This is a draft prepared for owner review. It is <strong>NOT READY FOR PUBLICATION</strong> until every item in Section 55 is resolved and verified. Owner-confirmation items inside the policy are marked "Owner confirmation required".',
      ),
    ].join(''),
  },
  {
    id: 'controller',
    title: 'Publisher, Controller and Legal Identity',
    html: [
      p(
        'For the processing described in this policy that we direct, the controller is the Civimorph publisher. TinkerFern is the website and brand through which this policy is hosted; TinkerFern is represented on this website as a brand of XingZhuang. The publisher is responsible for support correspondence sent to the contact address below.',
      ),
      table(
        'Civimorph publisher and controller identification',
        ['Item', 'Details'],
        [
          ['Application', 'Civimorph: Merge &amp; Evolve (internal project name: Nightside)'],
          ['Platform', 'Android, distributed through Google Play'],
          ['Brand and website', 'TinkerFern (tinkerfern.work), represented as a brand of XingZhuang'],
          [
            'Registered legal entity and address',
            `${flag('Owner confirmation required:')} the registered legal entity name, registered business address and jurisdiction of the Civimorph publisher have not been confirmed for publication.`,
          ],
          ['Privacy contact', mail],
          [
            'EU/UK representative and DPO',
            `${flag('Owner confirmation required:')} no EU representative, UK representative or Data Protection Officer has been appointed or confirmed. The owner must assess whether Article 27 GDPR, the equivalent UK requirement or a DPO is required.`,
          ],
        ],
      ),
    ].join(''),
  },
  {
    id: 'contact',
    title: 'Contact Information and Privacy Requests',
    html: [
      p(
        `Privacy questions and requests can be sent to ${mail} with the subject line "Civimorph Privacy Request". You can also use the <a href="/contact">TinkerFern contact page</a>. We respond within the time limits required by applicable law.`,
      ),
      ul(
        'Do not send passwords, payment card or bank details, government identification numbers, health information or other sensitive data by email.',
        'We do not operate a game account system, so we cannot identify you from a player name or a Play Games profile. Requests about support correspondence are handled using the email address you wrote from.',
        'Requests about Google-held data (Google Play Games, Google Play purchases, Google advertising data) should be sent to Google using the tools described in Sections 40 to 43. We will help point you to the right Google mechanism.',
        `${flag('Owner confirmation required:')} confirm that this inbox is actively monitored for privacy and deletion requests before this policy is published.`,
      ),
    ].join(''),
  },
  {
    id: 'summary',
    title: 'Summary of Key Practices',
    html: [
      ul(
        '<strong>No developer server or account.</strong> The Game has no sign-up, login, developer-run backend, database or leaderboard. We do not receive your game progress.',
        '<strong>Local data.</strong> Progress, settings, counters, a Pro flag and optional conflict backups are stored in the app&rsquo;s private storage on your device (Section 9).',
        '<strong>Optional Play Games cloud.</strong> If you sign in, your save snapshot and achievements are stored in your Google Play Games account. The Game does not request your player name, avatar, email or friends list (Section 13).',
        '<strong>Pro purchase.</strong> Google Play processes the one-time purchase. The Game stores only a local Pro flag and never sees your payment details (Section 12).',
        '<strong>Ads.</strong> The free version uses Google AdMob with Google UMP consent. The Google Mobile Ads SDK may collect and share device identifiers, IP address (approximate location), ad interactions and diagnostics as described by Google. There are no banners, and Pro disables ads (Sections 15 to 21).',
        '<strong>No developer analytics or crash SDK.</strong> The Game includes no Firebase Analytics, Crashlytics, Sentry, attribution or other developer telemetry SDK (Sections 22 and 23).',
        '<strong>Your choices.</strong> Erase all progress in Settings, change ad privacy choices when shown, use Android and Google ad controls, or contact us (Sections 18 and 40 to 48).',
        `<strong>Children and target audience.</strong> The working assumption is an intended audience of ages 13 and over; ${flag('owner confirmation required')} and an age screen is not yet implemented (Sections 29 to 31).`,
        `<strong>Draft.</strong> ${flag('This policy is NOT READY FOR PUBLICATION')} until the publication gate in Section 55 is cleared.`,
      ),
    ].join(''),
  },
  {
    id: 'identification',
    title: 'Application Identification, Versions and Scope',
    html: [
      table(
        'Civimorph application identification',
        ['Item', 'Details'],
        [
          ['Game name', 'Civimorph: Merge &amp; Evolve'],
          [
            'Internal project name',
            '<code>Nightside</code> (may appear in technical files and development documentation)',
          ],
          [
            'Version covered',
            `${flag('2.0.0')} pre-release build and the production 2.0.0 configuration described in this draft`,
          ],
          ['Platform', 'Android, distributed through Google Play'],
          [
            'Application ID',
            `<code>com.example.nightside</code> in the current pre-release presets. ${flag('Owner confirmation required:')} the final production package name must be confirmed before release; it should not be treated as final.`,
          ],
          ['Policy version and effective date', 'Version 1.0-draft, effective December 30, 2026'],
          ['Languages', 'English and Vietnamese'],
        ],
      ),
      p(
        `The current pre-release build does not yet include the production Play Games, Billing or AdMob/UMP plugins and uses placeholder ad identifiers (<code>is_real: false</code>). This policy describes the production configuration that must be installed, configured with real identifiers and verified on a device before publication. ${flag('Owner confirmation required:')} production SDK versions, identifiers and device verification.`,
      ),
    ].join(''),
  },
  {
    id: 'definitions',
    title: 'Definitions',
    html: [
      table(
        'Definitions used in this policy',
        ['Term', 'Meaning'],
        [
          [
            'Personal data',
            'Information that relates to an identified or identifiable person, as defined by applicable data protection law.',
          ],
          [
            'Local data',
            'Files stored in the app&rsquo;s private storage on your device, which the developer cannot access remotely.',
          ],
          ['Play Games Services', 'Optional Google service used for sign-in, saved-game snapshots and achievements.'],
          ['Google Play Billing', 'Google service that processes the one-time Pro purchase.'],
          [
            'AdMob / Google Mobile Ads SDK',
            'Google advertising SDK used to request and display ads in the free version.',
          ],
          [
            'UMP',
            'Google User Messaging Platform, used to collect and manage advertising consent and privacy choices where required.',
          ],
          [
            'Pro',
            'The optional one-time, non-consumable in-app purchase that unlocks additional game content, removes ads and unlocks other listed features.',
          ],
          ['Save data', 'The compressed file containing your game progress and related metadata (Section 10).'],
        ],
      ),
    ].join(''),
  },
  {
    id: 'data-overview',
    title: 'Overview of Data We Process and Purposes',
    html: [
      p(
        'The table summarises the categories of data involved when you play, who is responsible for each, why it is used and where it is stored. Details and retention periods follow in later sections.',
      ),
      table(
        'Overview of data categories, purposes and recipients',
        ['Data', 'Examples', 'Purpose', 'Who handles it / where stored'],
        [
          [
            'Local save data',
            'Game progress, civilization age, resources, buildings, laws, relics, inventions, playtime, random save identifier, random device identifier, save timestamp, progress value.',
            'Save and restore progress, including cloud conflict decisions.',
            'You and the Game; stored only in app-private storage on your device. Optionally included in your Play Games saved-game snapshot if you sign in.',
          ],
          [
            'Settings and local counters',
            'Audio, haptics, motion, contrast and battery preferences; language; tutorial step; local achievement cache; daily boost and ad counters; last full-screen ad time.',
            'Remember your choices, resume the tutorial and enforce daily ad and boost limits.',
            'You and the Game; stored in <code>local.cfg</code> in app-private storage only.',
          ],
          [
            'Pro entitlement flag',
            'A true/false value recording that Google Play reported the Pro purchase as owned.',
            'Unlock Pro and keep it available offline across launches.',
            'You and the Game; stored in <code>entitlement.cfg</code> on your device. Purchase records remain with Google Play.',
          ],
          [
            'Play Games account and achievements',
            'Google account authentication handled by Play Games; saved-game snapshot containing save data; achievement unlocks for 20 achievements.',
            'Optional cloud save, conflict resolution and achievements.',
            'Google Play Games Services and your Google account. The developer does not receive your name, avatar or email.',
          ],
          [
            'Purchase information',
            'Product identifier, purchase state, purchase token, acknowledgement state, order records held by Google Play.',
            'Process payment, acknowledge and restore the Pro purchase.',
            'Google Play. The Game passes the purchase token to Google for acknowledgement and does not store it. Order records may be visible to the developer in Play Console for support, refunds and accounting.',
          ],
          [
            'Advertising data',
            'IP address (approximate location), device or advertising identifier (such as AAID), app set ID, ad interactions and app interactions, diagnostics.',
            'Serve and measure ads, limit frequency, prevent fraud and abuse, and respect consent choices.',
            'Google Mobile Ads SDK, Google and its advertising partners as described in Google&rsquo;s policies. The developer receives only aggregate ad reports.',
          ],
          [
            'Support correspondence',
            'Email address, message content, attachments and email headers you send to us.',
            'Respond to questions, bug reports and privacy requests.',
            'The mailbox provider and the publisher. ' +
              flag('Owner confirmation required:') +
              ' mailbox provider and retention period.',
          ],
          [
            'Website visits',
            'Technical data and cookieless aggregate page views for tinkerfern.work, handled under the TinkerFern website privacy policy.',
            'Host and operate this policy page and the website.',
            'TinkerFern website infrastructure as described in the <a href="/privacy">website privacy policy</a>.',
          ],
        ],
        { rowHeader: true },
      ),
    ].join(''),
  },
  {
    id: 'legal-bases',
    title: 'Legal Bases for Processing',
    html: [
      p(
        'Where the GDPR, UK GDPR or Swiss FADP applies, we rely on the legal bases below for the processing we direct. Google describes the legal bases for its own processing in its policies.',
      ),
      table(
        'Legal bases for processing we direct',
        ['Processing', 'Primary legal basis'],
        [
          [
            'Providing the Game, local save data and settings on your device',
            'Performance of a contract or steps at your request before using the Game (Article 6(1)(b) GDPR).',
          ],
          [
            'Restoring and honouring the Pro purchase',
            'Performance of a contract (Article 6(1)(b) GDPR); compliance with legal obligations for accounting where applicable.',
          ],
          [
            'Optional Play Games sign-in, cloud save and achievements',
            'Steps at your request to provide the optional feature you enable (Article 6(1)(b) GDPR), or consent where required.',
          ],
          [
            'Advertising and consent-based identifiers or device data',
            'Consent (Article 6(1)(a) GDPR) where required by law and collected through the Google UMP form; otherwise Google&rsquo;s own legal bases for its processing.',
          ],
          [
            'Limiting ad frequency, security, fraud prevention and abuse prevention',
            'Legitimate interests (Article 6(1)(f) GDPR) in operating a safe and sustainable Game, balanced against your rights.',
          ],
          [
            'Responding to support and privacy requests',
            'Legitimate interests in helping users and complying with requests, or steps at your request; consent where you choose to provide optional information.',
          ],
          [
            'Compliance with legal, tax and consumer obligations',
            'Legal obligation (Article 6(1)(c) GDPR) or legitimate interests where no obligation applies.',
          ],
        ],
      ),
      ul(
        'We do not intend to process special category data and do not use your data for automated decisions that produce legal or similarly significant effects.',
        'Where processing relies on consent, you may withdraw it at any time without affecting processing that happened before withdrawal. In the Game, use Settings → Ad privacy choices when that row is shown, or the Android and Google controls described in Section 18.',
        'Where processing relies on legitimate interests, you may object at any time by contacting us; we will stop unless we have compelling legitimate grounds or a legal requirement.',
      ),
    ].join(''),
  },
  {
    id: 'local-data',
    title: 'Data Stored Locally on Your Device',
    html: [
      p(
        'The Game stores the following files in its private app storage (<code>user://</code> in Godot, which maps to app-private storage on Android). Other apps cannot read this storage, and the developer cannot access it remotely. Android backup is disabled for the Game (<code>allowBackup=false</code> and data backup disabled in the export presets).',
      ),
      table(
        'Local files stored by the Game',
        ['File', 'Contents and purpose', 'When removed'],
        [
          [
            '<code>save.dat</code>',
            'Current game progress and metadata, compressed and integrity-checked (Section 10).',
            'Erase all progress, clearing app storage, or uninstalling.',
          ],
          [
            '<code>save.dat.bak</code>',
            'Previous save kept automatically before a newer save replaces it.',
            'Replaced on later saves; removed by clearing app storage or uninstalling.',
          ],
          [
            '<code>local.cfg</code>',
            'Settings, language, tutorial step, seen-log, local achievement cache, last sync time, daily ad/boost counters, last full-screen ad time, random local device identifier and last synced save identifier.',
            'Clearing app storage or uninstalling. Erase all progress keeps settings, device identifier and daily counters.',
          ],
          [
            '<code>entitlement.cfg</code>',
            'Local Pro true/false flag.',
            'Clearing app storage or uninstalling. Erase all progress keeps it.',
          ],
          [
            '<code>conflict/*.dat</code>',
            'Backup copies created when a local and cloud save conflict is resolved or a cloud save cannot be read.',
            'Pruned only when a new backup is written and the file is older than 30 days; otherwise until app storage is cleared or the app is uninstalled (Section 14).',
          ],
          [
            '<code>fake_cloud.dat</code>',
            'Mock cloud file used only by desktop development and tests, not by the Android release build.',
            'Development environment only.',
          ],
        ],
      ),
    ].join(''),
  },
  {
    id: 'save-data',
    title: 'Save Data and Game Progress',
    html: [
      p(
        'The save file uses the <code>NSV2</code> format: a 4-byte identifier, a 32-byte SHA-256 integrity value, and gzip-compressed JSON. The maximum decompressed size accepted is 1 MiB. The integrity value detects accidental corruption; it is not encryption and is not an anti-tamper or security feature.',
      ),
      ul(
        'Game state: your civilization age, cities and buildings, resources, laws, relics, inventions, statistics, universe count and progress-related state.',
        'Metadata: a random save identifier (<code>uid</code>), the random local device identifier (<code>device</code>), the save timestamp, total play seconds, civilization age, turn count, universe count and the progress value <code>k</code>.',
        'The save does not contain your name, email address, contacts, photos, precise location or advertising ID. It is not uploaded to the developer; it is uploaded to your Google Play Games saved-game snapshot only if you sign in and cloud sync is active.',
      ),
    ].join(''),
  },
  {
    id: 'settings-data',
    title: 'Settings, Preferences and Local Identifiers',
    html: [
      p(
        'The Game stores your settings (music, sound effects, haptics, reduced motion, high contrast panels, battery saver and language), tutorial progress, a local seen-log, a local achievement cache, the last cloud sync time, daily boost and ad counters and the last full-screen ad time in <code>local.cfg</code>. These values are used only on your device to remember your choices and apply the ad and boost limits described in Section 16.',
      ),
      p(
        'On first run the Game generates a random local device identifier from 8 random bytes (16 hexadecimal characters) and stores it in <code>local.cfg</code>. It is not derived from your name, Google account, Android ID, IMEI, MAC address or advertising ID. It is used only to distinguish devices when deciding how to merge local and cloud saves. Erase all progress keeps this identifier and your settings; clearing app storage or uninstalling removes it.',
      ),
    ].join(''),
  },
  {
    id: 'purchase-data',
    title: 'Purchases, Entitlement Cache and Billing Data',
    html: [
      p(
        'In the production Android build, the one-time Pro purchase is processed by Google Play Billing under the product identifier <code>nightside_pro</code> (the internal product ID). The product is non-consumable and is never consumed. The Game queries product details and existing purchases, starts the Google Play purchase flow when you choose to buy, acknowledges purchases, and checks purchases again on connection and when you return to the Game so that Pro can be restored. Prices shown on Android come from Google Play; the desktop mock price is not used in production.',
      ),
      ul(
        'The Game never receives or stores your payment card, bank account or billing address. Google Play handles payment processing.',
        'The purchase token returned by Google Play is passed to Google for acknowledgement and is not stored by the Game. The Game stores only the resulting true/false Pro flag in <code>entitlement.cfg</code>.',
        'If a successful purchase query shows that the product is no longer owned (for example after a refund or revocation), the Game clears the local Pro flag. Refund requests are handled by Google Play and the publisher under Google Play policies.',
        'Google Play keeps order and purchase records under its own policies and legal obligations. The publisher may see order information in Play Console (such as order ID, purchase time, product, buyer email or region and refund status) for support, refunds and accounting. ' +
          flag('Owner confirmation required:') +
          ' confirm whether Play Console order data is exported or stored elsewhere and the retention period.',
        'Erase all progress does not remove Pro; the Game keeps the Pro flag and Google Play remains the source of truth for the purchase.',
      ),
    ].join(''),
  },
  {
    id: 'play-games',
    title: 'Google Play Games Services',
    html: [
      p(
        'Signing in to Google Play Games Services is optional. You can play without signing in; in that case no saved-game snapshot or achievement is sent to Google. When you sign in, the production build uses Google Play Games Services for saved games and achievements.',
      ),
      ul(
        'Saved game: the snapshot is named <code>nightside_main</code>, its description shows a progress value in the format <code>K x.xx</code>, and its progress value is your total play time in seconds. The snapshot content is the same <code>NSV2</code> save file described in Section 10, including its random save and device identifiers.',
        'Achievements: the Game defines 20 logical achievements (for example <code>ach_fire</code>, <code>ach_smart</code>, <code>ach_type6</code> and <code>ach_legacy</code>) and unlocks them in Google Play Games. Unlock requests are retried after sign-in when needed.',
        'The Game does not request or store your Play Games player name, player ID, avatar, email address or friends list. Google processes account authentication and stores the snapshot and achievements under the ' +
          googlePrivacy +
          '. Achievements and profile details may be visible to others according to your Google Play Games settings.',
        'You can sign out of Play Games in the Game or in Google Play Games / Android settings. Cloud features stop working while signed out; local play continues.',
      ),
    ].join(''),
  },
  {
    id: 'cloud-sync',
    title: 'Cloud Sync, Conflict Handling and Backups',
    html: [
      p(
        'If you are signed in to Play Games, the Game syncs local saves with your saved-game snapshot after sign-in, when the app goes to the background, and periodically while you play (at most about every five minutes). Local saves are written after important actions and periodically while playing; the previous save is kept as <code>save.dat.bak</code>.',
      ),
      ul(
        'When a local save and a cloud snapshot both contain independent progress, the Game shows a conflict screen and asks you to keep the local save or the cloud save. The discarded copy is written to <code>user://conflict/</code> as a local backup.',
        'If a cloud snapshot cannot be decoded (for example, it is damaged or was written by a newer version), the Game does not overwrite it; it saves a local backup and tries again later.',
        'Conflict backups are stored only on your device and are never uploaded. They are pruned only when a new backup is created and an old backup is more than 30 days old. Erase all progress does not delete existing conflict backups; clearing app storage or uninstalling does. ' +
          flag('Owner confirmation required:') +
          ' decide whether to delete conflict backups immediately on Erase all progress and to add time-based cleanup.',
      ),
    ].join(''),
  },
  {
    id: 'admob',
    title: 'Advertising and Google AdMob',
    html: [
      p(
        'The free version of the Game displays ads through the Google Mobile Ads SDK (AdMob) with Google UMP consent management in the production build. Ads are disabled for Pro users and are not shown while Pro is active. Ads are first started only after you finish the first civilization age (or when that condition is already met at launch) and you are not a Pro user. If you buy Pro during a session in which ads have already started, the Game stops loading and showing ads immediately, but the Google Mobile Ads SDK may already have been initialized earlier in that session.',
      ),
      p(
        'Google&rsquo;s advertising SDK may collect and share the categories of data described in Google&rsquo;s ' +
          admobDisclosure +
          ' and ' +
          googlePrivacy +
          ', which may include IP address (from which approximate location can be derived), app interactions and ad interactions, diagnostic information, device or advertising identifiers such as the Android advertising ID (AAID), and app set ID. Google uses this data for advertising, analytics, fraud prevention and abuse prevention, as further described in ' +
          partnerSites +
          '. The developer does not receive this data directly and sees only aggregated reports in AdMob.',
      ),
      p(
        'The production configuration sets the maximum ad content rating to PG. No banner ads are used. ' +
          flag('Owner confirmation required:') +
          ' install the production AdMob plugin, replace placeholder IDs with real AdMob app and ad unit IDs, set <code>is_real=true</code> in both AdMob configuration files, and verify the production release build. The current pre-release build uses placeholder IDs and does not serve real ads.',
      ),
    ].join(''),
  },
  {
    id: 'ad-formats',
    title: 'Ad Formats, Placements, Frequency and Pro',
    html: [
      table(
        'Ad formats, placements and limits',
        ['Format', 'Placement and trigger', 'Limits and rules'],
        [
          [
            'Rewarded (optional)',
            '<code>away_double</code>: an optional button in the welcome-back dialog to double the away reward by watching a rewarded ad.',
            'User-initiated, at most once per away dialog. The reward is granted only when Google reports that the ad was completed and earned; closing early or an ad failure grants nothing and does not consume the offer.',
          ],
          [
            'Rewarded (optional)',
            '<code>boost</code>: an optional button in the boost dialog to earn a boost by watching a rewarded ad.',
            'User-initiated, up to 6 boosts per local calendar day; the count is kept in <code>local.cfg</code>. Ad failure grants nothing.',
          ],
          [
            'Interstitial',
            'Shown only at natural break points: after closing a draft (civic choice) dialog, or after closing the rule dialog for a newly reached age.',
            'Requires at least 20 minutes total play time, at least 10 minutes since any previous full-screen ad (rewarded or interstitial), and no more than 4 interstitials per local calendar day. Skipped when an active crisis has two or fewer turns remaining, at app launch, during a Pro gate or era transition, and whenever Pro is active.',
          ],
          ['Banners', 'Not used.', 'The Game has no banner ads.'],
        ],
      ),
      p(
        'While a full-screen ad or rewarded ad is open, gameplay pauses and does not count as away time. Limits use the device&rsquo;s local date and the Game&rsquo;s local counters; clearing app data or changing the device date can reset or alter these local counters.',
      ),
    ].join(''),
  },
  {
    id: 'ump-consent',
    title: 'Consent Management and Google UMP',
    html: [
      p(
        'Before initializing the Google Mobile Ads SDK, the production build runs Google&rsquo;s User Messaging Platform (UMP) <code>update_consent_info</code> flow. If Google reports that consent is required for your region, the Game loads and displays the UMP consent form. The Mobile Ads SDK is initialized only when the resulting consent status is <code>NOT_REQUIRED</code> or <code>OBTAINED</code>. If the status remains <code>REQUIRED</code> — for example, the form failed to load or was closed without a choice — the SDK is not initialized and no ads are loaded for that session. The Game remains playable without ads.',
      ),
      ul(
        'When you submit choices in the UMP form, including choosing not to consent to certain uses, Google applies your choices when serving ads (for example, limited or non-personalized ads where applicable under Google&rsquo;s policies).',
        'When Google reports that a privacy options entry is required, Settings shows <strong>Ad privacy choices</strong>, which opens the UMP privacy options form so you can review or change your choices.',
        'The in-game Privacy policy row opens the Game&rsquo;s privacy information, and the production build will link to this hosted policy at the URL configured by the publisher. Opening or reading the privacy policy is not a consent form and does not change your ad choices; use <strong>Ad privacy choices</strong> or the Google/Android controls for that purpose.',
        flag('Owner confirmation required:') +
          ' create and publish the UMP messages for the EEA, UK and Switzerland and the supported US states in AdMob, verify the privacy options form on a real device, and configure the hosted policy URL in the Game. No UMP message has been confirmed as published yet.',
      ),
    ].join(''),
  },
  {
    id: 'ad-choices',
    title: 'Ad Privacy Choices and Withdrawing Consent',
    html: [
      p('You can control advertising and consent in the following ways:'),
      ul(
        'In the Game: open <strong>Settings → Ad privacy choices</strong> when that row is shown and change or withdraw your choices in the Google UMP privacy options form. Withdrawal does not affect processing that occurred before withdrawal.',
        'On your device: open Android Settings → Privacy → Ads (wording varies by Android version and manufacturer) to delete or reset your advertising ID and to opt out of ads personalization.',
        'In your Google Account: manage ad personalization in Google&rsquo;s ad settings (for example My Ad Center or Google Ads Settings) for ads served by Google.',
        'Buy Pro (one-time purchase) to disable ads in the Game, or simply do not use optional rewarded ads; the Game remains playable without them.',
        'If the <strong>Ad privacy choices</strong> row is not shown, Google has not reported that the privacy options form is required in your region; use the Android and Google controls above or contact us for help.',
      ),
      p(
        'On the TinkerFern website, browser-level opt-out signals such as Global Privacy Control and Do Not Track are handled under the TinkerFern website privacy policy. They do not automatically change in-app ad consent; use the in-app UMP choices or Android/Google controls for the Game.',
      ),
    ].join(''),
  },
  {
    id: 'device-identifiers',
    title: 'Device Identifiers, Advertising ID and IP Address',
    html: [
      p(
        'The Game itself does not read or collect hardware serial numbers, IMEI, MAC addresses, Android ID, phone number, contacts or installed-app lists. Its only self-generated identifier is the random local device identifier in <code>local.cfg</code> described in Section 11.',
      ),
      p(
        'The Google Mobile Ads SDK may access and collect your Android advertising ID (AAID), app set ID and IP address, as described in Section 15 and Google&rsquo;s disclosures. Google Play services may also process device and account identifiers to provide Play Games, Play Billing and app distribution. Google processes this data under its ' +
          googlePrivacy +
          '. The developer does not receive your IP address or advertising ID; AdMob reports shown to the developer are aggregated. You can reset or delete your advertising ID in Android Settings as described in Section 18.',
      ),
    ].join(''),
  },
  {
    id: 'approximate-location',
    title: 'Approximate Location Derived from IP Address',
    html: [
      p(
        'The Game does not request or use the Android location permission and does not access GPS or precise location. The Google Mobile Ads SDK may derive your approximate location (such as city or region level) from your IP address in order to serve ads, measure performance, prevent fraud and comply with regional requirements, as described in Google&rsquo;s ' +
          admobDisclosure +
          '. Google Play may also use IP address for regional compliance and analytics. The publisher does not receive precise location or a list of individual users&rsquo; locations; AdMob and Play Console reports are aggregated. ' +
          flag('Owner confirmation required:') +
          ' verify the merged release manifest contains no location permission before publication.',
      ),
    ].join(''),
  },
  {
    id: 'interactions',
    title: 'App Interactions and Ad Interactions',
    html: [
      p(
        'The Game records local gameplay counters (total play seconds, daily boost and ad counts and the last full-screen ad time) in <code>local.cfg</code> to operate save, reward and frequency-limit features. These counters are not sent to the publisher and there is no developer analytics event pipeline.',
      ),
      p(
        'The Google Mobile Ads SDK may collect information about your interactions with ads (such as impressions, clicks, views, rewarded-ad completion and dismissal) and app interactions related to ads (such as app launches and ad requests), as described in Google&rsquo;s ' +
          admobDisclosure +
          '. The publisher sees only aggregate AdMob reports, such as impressions, estimated earnings and fill rates.',
      ),
    ].join(''),
  },
  {
    id: 'diagnostics',
    title: 'Diagnostics, Crash and Performance Data',
    html: [
      p(
        'The Game does not include a developer-side crash-reporting, performance-monitoring or diagnostics SDK (no Crashlytics, Sentry or equivalent). The publisher does not receive crash logs, stack traces or device performance data from the Game.',
      ),
      p(
        'Google Play may collect crash logs, application-not-responding (ANR) reports, performance and diagnostics data through Android vitals and Google Play services for apps distributed on Google Play, under Google&rsquo;s terms. The publisher sees aggregated Android vitals reports in Play Console. The Google Mobile Ads SDK may also collect diagnostic information as described in its ' +
          admobDisclosure +
          '. Debug logs written by development builds remain on the test device and are not part of the release build.',
      ),
    ].join(''),
  },
  {
    id: 'analytics',
    title: 'Analytics and Measurement',
    html: [
      p(
        'The Game contains no developer-configured analytics, attribution or measurement SDK (for example Firebase Analytics, AppsFlyer, Adjust, Meta SDK or similar) and does not send usage events to the publisher. The publisher uses only aggregate reporting provided by Google Play Console (installs, uninstalls, ratings, Android vitals) and AdMob (ad impressions, estimated earnings, fill rate and similar aggregated metrics).',
      ),
      p(
        'The TinkerFern website uses cookieless Vercel Web Analytics for aggregate website page views and allowlisted events as described in the <a href="/privacy">TinkerFern website privacy policy</a>. That website measurement does not receive game content, save data or in-game identifiers.',
      ),
    ].join(''),
  },
  {
    id: 'support-email',
    title: 'Support Email and Communications',
    html: [
      p(
        `If you email us at ${mail} or use the <a href="/contact">contact page</a>, we receive your email address, the content of your message, any attachments you choose to send and standard email header information. We use this information only to respond to your question, troubleshoot a reported issue, handle a privacy request or protect our legal rights. Please do not send passwords, payment details or sensitive personal data.`,
      ),
      ul(
        'We do not use support emails for marketing and do not add you to a mailing list.',
        'The mailbox is provided by an email service provider that processes message data to deliver, filter and store email under its terms.',
        flag('Owner confirmation required:') +
          ' confirm the mailbox provider, who can access the inbox and the retention period. Proposed default: keep correspondence only while the request is open and for up to 24 months afterwards, unless a longer period is required for a legal claim or legal obligation.',
        'You can ask us to delete your support correspondence as described in Section 48. Deletion removes the message from the active mailbox subject to backup rotation and legal retention obligations.',
      ),
    ].join(''),
  },
  {
    id: 'play-store',
    title: 'Google Play Store, Ratings and Reviews',
    html: [
      p(
        'Google Play processes your installation and updates, store account information, payment for purchases, store reviews and ratings, pre-launch reports and Android vitals data under the ' +
          googlePrivacy +
          ' and Google Play terms. If you write a public review on Google Play, the review and your Play profile name may be visible publicly and to the publisher; the publisher can reply to reviews but does not control Google&rsquo;s processing of store data.',
      ),
      p(
        'The publisher may see aggregate store statistics and review text in Play Console. Anything you include in a public review is public; do not include personal or sensitive information in reviews.',
      ),
    ].join(''),
  },
  {
    id: 'no-server',
    title: 'No Developer Account System or Server',
    html: [
      p(
        'Civimorph has no developer-operated account system, login, profile, chat, leaderboard, cloud database or backend server. The Game does not make HTTP requests to a publisher-controlled server and the publisher does not receive your save data, advertising data or gameplay data. Google services you choose to use (Play Games, Play Billing, AdMob/UMP) communicate with Google&rsquo;s servers directly from your device.',
      ),
      p(
        flag('Owner confirmation required:') +
          ' verify in the final release build, including the installed plugins and merged manifest, that no publisher server endpoint or additional network call has been added. The current source code contains no such endpoint.',
      ),
    ].join(''),
  },
  {
    id: 'no-sale',
    title: 'No Monetary Sale of Personal Data',
    html: [
      p(
        'The publisher does not sell your personal data for money, does not rent or trade personal data, does not buy data about you from data brokers and offers no financial incentive in exchange for personal data. The Game does not transmit personal data to the publisher.',
      ),
      p(
        'Depending on your region, your choices and the ad configuration, the Google Mobile Ads SDK&rsquo;s disclosure of device identifiers, IP address and ad or app interactions to Google for interest-based advertising may be considered "sharing" (or a "sale" for other valuable consideration) under US state privacy laws. Where that is the case, you can opt out using <strong>Settings → Ad privacy choices</strong> when shown, the Android and Google ad controls in Section 18, or by contacting us. We do not knowingly sell or share the personal information of children under 16 without required authorization.',
      ),
    ].join(''),
  },
  {
    id: 'sensitive-data',
    title: 'Sensitive Data, Payments and Permissions',
    html: [
      p(
        'We do not intentionally collect or process special category or sensitive personal data such as health or biometric data, genetic data, precise location, government identifiers, racial or ethnic origin, political opinions, religious or philosophical beliefs, trade union membership, sex life or sexual orientation, or criminal records. Do not send such data to us.',
      ),
      p(
        'Payment card, bank and billing details are handled by Google Play; the Game receives only the purchase state and token needed to acknowledge and restore Pro, and stores only a local boolean flag. The Game requests the Android permissions declared in the release manifest: currently <code>INTERNET</code>, <code>ACCESS_NETWORK_STATE</code> and <code>VIBRATE</code> in the export presets; the production plugins are expected to add billing and advertising-ID permissions (such as <code>com.android.vending.BILLING</code> and <code>com.google.android.gms.permission.AD_ID</code>), and any permission added by a plugin will appear in the merged manifest. ' +
          flag('Owner confirmation required:') +
          ' audit the final merged release manifest and publish the final permission list before release. The Game does not request contacts, camera, microphone, storage, phone, SMS or location permissions. Vibration is used only for haptic feedback and can be turned off in Settings.',
      ),
      p(
        'Android backup is disabled for the Game, so local save files are not included in Android cloud backup by the app.',
      ),
    ].join(''),
  },
  {
    id: 'children',
    title: "Children's Privacy and Age Requirements",
    html: [
      p(
        'Civimorph is designed as a general-audience strategy game with a working assumption that its intended audience is ages 13 and over, and it is not intended as a child-directed service. ' +
          flag('Owner confirmation required:') +
          ' the final target audience, age rating and Play Console content declarations have not been confirmed by the owner. The current pre-release build contains no age screen, neutral age screen or parental consent flow.',
      ),
      p(
        'We do not knowingly ask children to send us personal data, and we do not operate accounts. If you are below the age at which you can consent to data processing in your country (for example under 13 in the United States, under 13 to 16 in the EEA or UK depending on the country, or another age set by local law), please use the Game only with your parent or guardian and do not email us without their involvement. If you believe a child has used the Game or sent personal data to us, contact us; we will delete the support correspondence and help you use Google&rsquo;s tools for Google-held data.',
      ),
      p(
        'If the owner decides to include children or a mixed audience, the Game must be changed before release: for example, a neutral age screen, Google Play Families self-certified ads SDK versions, child-directed ad treatment with no interest-based ads or remarketing, no collection of advertising IDs from children, verifiable parental consent where required by COPPA or local law, and a children&rsquo;s data notice. The current build does not implement these controls and must not be released to a child or mixed audience in its current form.',
      ),
    ].join(''),
  },
  {
    id: 'age-screening',
    title: 'Age Screening and Mixed-Audience Controls',
    html: [
      p(
        'This section records the privacy design gap that must be closed before release. The Game currently has no age gate, birth-date entry, neutral age screen, parental verification or child-directed ad flag. The production ad configuration must not assume that all users are adults unless the owner has confirmed an adult-only (13+) target audience in Play Console and Google advertising settings.',
      ),
      p(
        'If the final target audience includes children or a mixed audience, a neutral age screen must be implemented in a way that does not nudge users to falsify their age, ads shown to children must come only from self-certified SDK versions with child-directed treatment, and the Game must avoid collecting persistent identifiers from children. These changes affect gameplay flow and are outside the scope of this policy audit; they are release blockers for any child or mixed audience.',
      ),
    ].join(''),
  },
  {
    id: 'families',
    title: 'Google Play Families and Ad Requirements',
    html: [
      p(
        'If the Game targets children or users of unknown age, the ' +
          familiesPolicy +
          ' applies. Under that policy, apps must use only ' +
          familiesSdk +
          ' to serve ads to children or users of unknown age, must not serve interest-based advertising or remarketing to children, must not collect advertising identifiers from children, and must implement a neutral age screen for mixed-audience apps. Apps must accurately declare their target age group in Play Console.',
      ),
      p(
        flag('Owner confirmation required:') +
          ' the planned AdMob plugin version and its child-directed ad request configuration must be checked against Google&rsquo;s current self-certified SDK list and Families requirements. No Families compliance configuration, certification or Play Console declaration has been completed in the current pre-release build.',
      ),
    ].join(''),
  },
  {
    id: 'transfer-basis',
    title: 'International Data Transfers and Safeguards',
    html: [
      p(
        'The publisher does not operate a server and does not transfer local save files or support correspondence to another country for game hosting. Email correspondence may be stored by the email provider in locations described in its terms. Google Play Games, Google Play Billing, Google Play services and Google Mobile Ads are provided by Google and may process data in the United States and other countries where Google or its subprocessors operate.',
      ),
      p(
        'Where required, Google relies on transfer safeguards such as the European Commission&rsquo;s adequacy decision for the EU&ndash;US Data Privacy Framework for certified organisations and/or Standard Contractual Clauses, and equivalent UK and Swiss mechanisms, as described in Google&rsquo;s ' +
          googlePrivacy +
          '. For EEA, UK and Swiss users, advertising-related transfers outside those regions are covered by the consent choices collected through UMP where consent is the relevant basis. ' +
          flag('Owner confirmation required:') +
          ' assess whether an EU or UK representative must be appointed and document the transfer mechanism for support email storage.',
      ),
      p(
        'For users in Vietnam, Google&rsquo;s cross-border processing may involve a transfer of personal data out of Vietnam. See Section 52 regarding the dossiers required under Vietnamese law.',
      ),
    ].join(''),
  },
  {
    id: 'recipients',
    title: 'Third-Party Recipients and Service Providers',
    html: [
      table(
        'Third-party services involved in the Game and this policy page',
        ['Provider and service', 'Data involved', 'Role and privacy information'],
        [
          [
            'Google Play (distribution, reviews, Android vitals)',
            'Install and update data, store account data, reviews, crash and performance diagnostics.',
            'Google processes this under the ' + googlePrivacy + '.',
          ],
          [
            'Google Play Games Services (optional sign-in, saved games, achievements)',
            'Google account authentication data, saved-game snapshot (including save data and identifiers), achievement unlocks.',
            'Google provides the service and stores data in your Google account under the ' + googlePrivacy + '.',
          ],
          [
            'Google Play Billing (Pro purchase)',
            'Purchase state, product identifier, purchase token, acknowledgement; order records.',
            'Google Play processes payments and order records under Google Play terms and the ' +
              googlePrivacy +
              '. The Game stores only a local Pro flag.',
          ],
          [
            'Google Mobile Ads / AdMob and Google UMP (ads and consent)',
            'IP address (approximate location), advertising ID or app set ID, ad and app interactions, diagnostics, consent choices.',
            'Google and its advertising partners process this as described in the ' +
              googlePrivacy +
              ', ' +
              partnerSites +
              ' and the ' +
              admobDisclosure +
              '.',
          ],
          [
            'Email service provider (support mailbox)',
            'Email address, message content, attachments, email headers.',
            'Processes and stores email to deliver the mailbox. ' +
              flag('Owner confirmation required:') +
              ' confirm the provider and terms.',
          ],
          [
            'Website hosting and infrastructure for tinkerfern.work',
            'Technical data and aggregate page views for this policy page.',
            'Handled under the <a href="/privacy">TinkerFern website privacy policy</a>.',
          ],
        ],
      ),
      p(
        'We do not share personal data with data brokers, advertisers of our own, social networks, analytics vendors or crash-reporting vendors. We may disclose information if required by law, to protect rights and safety, or in connection with a legal claim, subject to applicable law.',
      ),
    ].join(''),
  },
  {
    id: 'google-services',
    title: 'Google Services and Policies',
    html: [
      p(
        'Civimorph relies on Google services for distribution, optional sign-in and cloud saves, purchases, advertising and consent. Google&rsquo;s handling of data is governed by its own policies, including the ' +
          googlePrivacy +
          ', ' +
          partnerSites +
          ', the ' +
          admobDisclosure +
          ', and Google Play terms. This policy does not modify Google&rsquo;s terms, and Google may update its policies independently.',
      ),
      p(
        'The current pre-release build lists the intended plugin versions in its integration documentation (Play Games Services 3.4.0, Google Play Billing 3.3.0 with Billing Library 9.1, and AdMob plugin 7.1). ' +
          flag('Owner confirmation required:') +
          ' confirm the exact versions installed in the final release build and review Google&rsquo;s current disclosures for those versions.',
      ),
    ].join(''),
  },
  {
    id: 'other-third-parties',
    title: 'Other Third-Party Services and Links',
    html: [
      p(
        'The Game contains no other third-party SDKs or services beyond the Google services described in this policy: there is no social login, no advertising mediation partner, no attribution provider, no analytics provider and no crash-reporting provider. The Android operating system, device manufacturer services and Google Play services may process data under their own terms.',
      ),
      p(
        'This policy page and support emails may contain links to third-party websites, such as Google&rsquo;s privacy pages or the Google Play store listing. Those websites are governed by their own privacy policies; we are not responsible for their content or practices. If a future Game version adds a new SDK or service that changes the processing described here, this policy must be updated and, where required, consent obtained before the change takes effect.',
      ),
    ].join(''),
  },
  {
    id: 'data-safety',
    title: 'Google Play Data Safety Consistency',
    html: [
      p(
        'When the Game is submitted to Google Play, the publisher must complete the Data safety form accurately under the ' +
          dataSafety +
          ' and keep it consistent with this policy and with the actual SDK behaviour of the release build. The intended answers are documented in the internal Google Play Data Safety mapping, which must be reconciled with the final build before submission.',
      ),
      p(
        flag('Owner confirmation required:') +
          ' the Data safety form has not been submitted and the production SDKs are not yet installed in the build, so the final Data safety answers are pending. In particular, the publisher must verify the data types collected and shared by the AdMob SDK version used (for example approximate location, app interactions, diagnostics, device or advertising identifiers), whether data is encrypted in transit, and the available data deletion mechanisms (in-app Erase all progress, in-app ad privacy choices where shown, and the privacy contact).',
      ),
    ].join(''),
  },
  {
    id: 'security',
    title: 'Data Security and Storage',
    html: [
      ul(
        'Local files are stored in Android app-private storage protected by the operating system sandbox. Android backup is disabled for the Game.',
        'The save file is gzip-compressed with a SHA-256 integrity value for corruption detection. It is not encrypted and is not protected by an anti-tamper mechanism; anyone with access to an unlocked device or a rooted device may be able to read or modify it.',
        'The Google SDKs connect to Google over network connections encrypted in transit (TLS/HTTPS) under Google&rsquo;s security practices. The publisher has no server to secure and cannot inspect Google&rsquo;s infrastructure.',
        'Access to AdMob and Play Console accounts is controlled by Google account security. ' +
          flag('Owner confirmation required:') +
          ' enable two-factor authentication, restrict access to authorised personnel and keep recovery details current.',
        'No method of storage or transmission is completely secure. If you believe your data or device has been compromised, contact us and your device manufacturer or Google as appropriate.',
      ),
    ].join(''),
  },
  {
    id: 'breach',
    title: 'Data Breach and Incident Response',
    html: [
      p(
        'The publisher does not maintain a server or user database, so the main risks under its control are its own support mailbox, Play Console and AdMob accounts and any local device compromise. If the publisher becomes aware of a personal data breach affecting data it controls, it will investigate, contain the incident, assess the risk and notify affected users and/or competent authorities as required by applicable law (for example, notification to supervisory authorities within 72 hours where required by the GDPR, and notification to the competent Vietnamese authority within the time limits required by Vietnamese law).',
      ),
      p(
        'Because the Game has no accounts, the publisher may not be able to identify or contact individual players directly. Where individual notice is required and contact is not possible, information may be published on this page and in the Google Play listing. Google is responsible for notifying its own security incidents affecting Google services under its policies. ' +
          flag('Owner confirmation required:') +
          ' designate an incident-response contact and document internal breach procedures before release.',
      ),
    ].join(''),
  },
  {
    id: 'retention',
    title: 'Data Retention Schedule',
    html: [
      p(
        'We keep personal data only as long as needed for the purposes described in this policy or as required by law. The table states the verified behaviour of the current code and marks every period that still requires an owner decision.',
      ),
      table(
        'Retention schedule',
        ['Data', 'Where held', 'Retention', 'Status'],
        [
          [
            'Save data and <code>.bak</code>',
            'Device private storage',
            'Until you use Erase all progress, clear app storage or uninstall the Game. No developer copy.',
            'Verified in code',
          ],
          [
            'Settings, counters, random device identifier',
            'Device (<code>local.cfg</code>)',
            'Until you clear app storage or uninstall. Erase all progress keeps settings, device identifier and daily counters.',
            'Verified in code',
          ],
          [
            'Pro entitlement flag',
            'Device (<code>entitlement.cfg</code>)',
            'Until you clear app storage or uninstall. Erase all progress keeps Pro. Google Play remains the purchase record source.',
            'Verified in code',
          ],
          [
            'Conflict backups',
            'Device (<code>conflict/*.dat</code>)',
            'Pruned when a new backup is written and the file is older than 30 days; otherwise until app storage is cleared or uninstalled. Not removed by Erase all progress.',
            flag('Owner confirmation required:') +
              ' decide whether to delete on Erase all progress and clean up proactively.',
          ],
          [
            'Play Games saved-game snapshot and achievements',
            'Your Google account / Google Play Games',
            'Controlled by Google and your Play Games settings. In-app Erase all progress requests deletion of the snapshot when signed in; achievements are not reset by the Game.',
            'Google-controlled; verify on device',
          ],
          [
            'Google Play purchases and order records',
            'Google Play and Play Console',
            'Retained by Google under its policies and legal obligations. Play Console order data is not exported by the Game code.',
            flag('Owner confirmation required:') +
              ' confirm whether order data is exported or stored and for how long.',
          ],
          [
            'Advertising and diagnostics data handled by Google',
            'Google',
            'Retained by Google under the ' +
              googlePrivacy +
              ' and AdMob terms. The publisher receives aggregate reports only.',
            flag('Owner confirmation required:') + ' confirm no exported individual-level reports or copies are kept.',
          ],
          [
            'Support correspondence',
            'Support mailbox',
            'Proposed: while the request is open and up to 24 months afterwards, unless longer is required for a legal claim or legal obligation.',
            flag('Owner confirmation required:') + ' confirm the period and mailbox provider.',
          ],
          [
            'Website analytics and logs for this page',
            'TinkerFern website infrastructure',
            'Per the <a href="/privacy">TinkerFern website privacy policy</a>.',
            'Covered by site policy',
          ],
        ],
      ),
    ].join(''),
  },
  {
    id: 'delete-in-app',
    title: 'Deleting Progress and Local Data In-App',
    html: [
      p(
        'You can delete your progress in the Game: open the menu → <strong>Settings</strong> → <strong>Erase all progress</strong> and confirm. This action, as implemented in the current code:',
      ),
      ul(
        'creates a fresh game and resets play time, tutorial progress, seen-log and the local achievement cache;',
        'clears the last synced save identifier and, if you are signed in to Google Play Games and online, asks Play Games to delete the saved-game snapshot; the request is asynchronous and may fail or be unavailable offline or when signed out; if it does not complete, the cloud snapshot may remain and should be deleted through Google&rsquo;s tools (Section 41);',
        'writes a new local save file;',
        'keeps your settings, Pro entitlement, random local device identifier, daily ad and boost counters and existing conflict backups.',
      ),
      p(
        'Erase all progress does not delete your Google account, your Google Play Games profile or achievements, Google Play purchase history, Google&rsquo;s advertising data, Google&rsquo;s diagnostics or emails you sent to support. To remove local data completely, also clear the app&rsquo;s storage in Android Settings or uninstall the Game (Section 42). To request deletion of support correspondence, contact us (Section 48).',
      ),
    ].join(''),
  },
  {
    id: 'delete-play-games',
    title: 'Deleting Google Play Games Data',
    html: [
      p(
        'The publisher cannot access or delete your Google account or Google-held data because the Game does not receive your Google account identity and the publisher has no server. To manage or delete Play Games data, use Google&rsquo;s controls:',
      ),
      ul(
        'Use <strong>Erase all progress</strong> in the Game while signed in to request deletion of the saved-game snapshot; verify that the snapshot is gone in Play Games and repeat or use Google&rsquo;s settings if it remains.',
        'Manage or delete your Play Games profile, achievements and saved games in the Google Play Games app and your Google Account controls (for example, Google Account → Data &amp; privacy and the Google Play Games settings available on your device and in Google&rsquo;s support pages).',
        'For Google Play purchase history, refunds and order records, use Google Play support and your Google Play order history; some records may need to be kept for legal, tax or accounting reasons.',
        'Deleting the Game or its local data does not delete Google-held Play Games, Billing or advertising data.',
      ),
      p(
        'If you contact us, we will point you to the appropriate Google tool; we cannot submit requests to Google on your behalf without your Google account identification.',
      ),
    ].join(''),
  },
  {
    id: 'delete-uninstall',
    title: 'Uninstalling the App and Clearing Local Data',
    html: [
      p(
        'Uninstalling Civimorph from Android removes the Game&rsquo;s app-private storage, including <code>save.dat</code>, <code>save.dat.bak</code>, <code>local.cfg</code>, <code>entitlement.cfg</code> and <code>conflict</code> backups. The same effect can be achieved without uninstalling by opening Android Settings → Apps → Civimorph → Storage → Clear storage (labels vary by manufacturer). The Game is configured not to keep data after uninstall and not to use Android backup.',
      ),
      p(
        'Clearing local data does not delete your Play Games snapshot or achievements, Google Play purchase records or advertising data held by Google, or support emails you sent. Reinstalling the Game: Pro can be restored through Google Play when you are online; a cloud save is restored if you sign in to Play Games; otherwise a new local game starts.',
      ),
    ].join(''),
  },
  {
    id: 'delete-partners',
    title: 'Requests to Google and Advertising Partners',
    html: [
      p(
        'For data held by Google, please use Google&rsquo;s own privacy controls and support channels: your Google Account Data &amp; privacy page and My Ad Center or Google Ads Settings for ad personalization, Android Settings → Privacy → Ads for resetting or deleting your advertising ID and opting out of ads personalization, Google Play Games settings for Play Games data, and Google Play support for purchase and order records. Google&rsquo;s ' +
          googlePrivacy +
          ' explains how to exercise your rights with Google.',
      ),
      p(
        'The publisher does not receive the individual-level advertising or Play Games data that Google holds, so it cannot retrieve or delete that data for you. If you contact us about Google-held data, we will explain which Google control applies. If you believe the publisher itself holds data about you (for example support emails), use the process in Section 48.',
      ),
    ].join(''),
  },
  {
    id: 'rights-eea',
    title: 'Your Rights in the EEA, UK and Switzerland',
    html: [
      p(
        'If you are in the EEA, the UK or Switzerland, you have the rights described below under the GDPR, UK GDPR and Data Protection Act 2018 (as amended by the Data (Use and Access) Act 2025, whose data protection provisions are in force from 19 June 2026) and the Swiss Federal Act on Data Protection (FADP):',
      ),
      ul(
        'right to be informed about the controller, purposes, legal bases, recipients, transfers, retention and your rights;',
        'right of access to personal data we hold about you and a copy;',
        'right to rectification of inaccurate or incomplete data;',
        'right to erasure, restriction of processing and objection to processing based on legitimate interests or direct marketing;',
        'right to data portability where processing is based on consent or contract and is automated;',
        'right to withdraw consent at any time, without affecting prior lawful processing;',
        'right not to be subject to a decision based solely on automated processing that produces legal or similarly significant effects;',
        'right to lodge a complaint with a supervisory authority (your local EEA data protection authority, the UK Information Commissioner&rsquo;s Office, or the Swiss Federal Data Protection and Information Commissioner).',
      ),
      p(
        'We respond to requests without undue delay and within one month; that period may be extended by two further months for complex or numerous requests, with notice within one month. Requests are generally free, unless manifestly unfounded or excessive. Much of the data described in this policy is held by Google: for that data, Google is the entity to contact, and we will assist where the law requires. Our legal bases are set out in Section 8.',
      ),
    ].join(''),
  },
  {
    id: 'rights-us',
    title: 'Your Rights in the United States',
    html: [
      p(
        'If you are a California resident, the California Consumer Privacy Act as amended by the California Privacy Rights Act (CCPA/CPRA) gives you the right to know and access the categories and specific pieces of personal information we have collected, the right to delete, the right to correct, the right to opt out of the sale or sharing of personal information, the right to limit the use and disclosure of sensitive personal information (we do not intentionally collect sensitive personal information), and the right not to be discriminated against for exercising these rights. You may use an authorized agent as described in Section 49. We aim to respond within 45 days and may extend once by up to 45 additional days with notice.',
      ),
      p(
        'The categories, sources, purposes and recipients of personal information are described in Sections 7, 33 and 39. The publisher does not sell personal information for money. Because the Google Mobile Ads SDK may disclose identifiers, IP address and interactions to Google for interest-based advertising when permitted, this may be treated as "sharing" or a "sale" under California and other state laws. You can opt out through <strong>Settings → Ad privacy choices</strong> when shown, through the Android and Google ad controls in Section 18, or by contacting us. For this website, browser opt-out signals such as Global Privacy Control are handled under the TinkerFern website privacy policy.',
      ),
      p(
        'Residents of other US states with comprehensive privacy laws (for example Colorado, Connecticut, Virginia, Utah, Texas, Oregon, Montana and other states as they take effect) may have rights to access, correct, delete, obtain a copy, opt out of targeted advertising, sale or profiling, and appeal a denial. We honor applicable rights where we are subject to those laws. We do not knowingly sell or share the personal information of consumers under 16 without required authorization, do not use personal information for financial incentives and do not carry out profiling with legal or similarly significant effects.',
      ),
    ].join(''),
  },
  {
    id: 'rights-vietnam',
    title: 'Your Rights in Vietnam',
    html: [
      p(
        'Vietnam&rsquo;s Personal Data Protection Law No. 91/2025/QH15, effective 1 January 2026, and its implementing Decree No. 356/2025/NĐ-CP, effective 1 January 2026 (which replaced Decree No. 13/2023/NĐ-CP), give data subjects rights that include: to be informed about processing; to consent or not consent and to withdraw consent; to access, view and correct personal data; to request provision, deletion, restriction of processing or objection to processing; to complain, denounce, bring a lawsuit or claim damages; and the other rights set out in the law. Children&rsquo;s personal data and the rights of persons with limited civil capacity are exercised by their legal representative in accordance with the law; where processing of a child&rsquo;s data would publish or disclose information about the private life or personal secrets of a child aged 7 or older, the law requires the consent of both the child and the legal representative. We do not intend any such processing.',
      ),
      p(
        'You can exercise your rights by contacting us at ' +
          mail +
          '. For data held by Google, use the Google controls described in Section 43. If you are not satisfied, you may lodge a complaint with the competent Vietnamese data protection authority under the law. Cross-border transfers and impact-assessment dossiers are described in Section 52.',
      ),
    ].join(''),
  },
  {
    id: 'rights-other',
    title: 'Your Rights in Other Regions',
    html: [
      ul(
        '<strong>Brazil (LGPD):</strong> you have the rights in Article 18 of Law No. 13.709/2018, including confirmation, access, correction, anonymisation, blocking or elimination of unnecessary data, portability, deletion of data processed with consent, information about sharing and the right to withdraw consent. Legal bases include consent, contract, legitimate interest and legal obligation. Under Article 14, processing children&rsquo;s personal data requires specific and distinguishable consent from a parent or legal representative, in the child&rsquo;s best interest; the Game does not intend to collect children&rsquo;s data. You may complain to the ANPD.',
        '<strong>Canada:</strong> under PIPEDA you may request access to your personal information, request correction, and complain to the Office of the Privacy Commissioner of Canada. In Quebec, the private-sector privacy law as modernised by Law 25 requires parental or tutor consent to collect personal information from a minor under 14 unless clearly for the minor&rsquo;s benefit; you may contact the Commission d&rsquo;accès à l&rsquo;information du Québec.',
        '<strong>Australia:</strong> the Privacy Act 1988 and Australian Privacy Principles give you rights to access and correct your personal information and to complain to the OAIC. The Privacy (Children&rsquo;s Online Privacy) Code 2026 was registered on 10 December 2026 and commences on 10 December 2027 (at least 12 months after registration); it applies to online services likely to be accessed by children and young people under 18. The publisher must assess the Code before it commences. ' +
          flag('Owner confirmation required.'),
        '<strong>Japan:</strong> under the APPI you may request disclosure, correction, suspension of use or cessation of third-party provision, and you may complain to the Personal Information Protection Commission. PPC guidance generally requires consent from a legal representative for children around 12 to 15 years of age and younger, depending on the data and circumstances.',
        '<strong>South Korea:</strong> under the PIPA you have rights to access, correct, delete and suspend processing and to withdraw consent, and may complain to the Personal Information Protection Commission. Consent from a legal representative is required to process personal data of a child under 14, and cross-border transfer requirements apply.',
        '<strong>Switzerland:</strong> under the FADP you have rights to access, rectification, deletion, restriction and objection, to data portability and to withdraw consent, and may complain to the FDPIC.',
        'Other countries may grant additional rights; contact us and we will handle your request in accordance with applicable local law.',
      ),
    ].join(''),
  },
  {
    id: 'exercise-rights',
    title: 'How to Exercise Your Rights',
    html: [
      p(`Send requests to ${mail} with the subject "Civimorph Privacy Request" and tell us:`),
      ol(
        'the right you want to exercise (for example access, correction, deletion, objection or withdrawal of consent);',
        'your country or state of residence, so we can apply the right legal procedure;',
        'the email address you used to contact support and the approximate date or subject of the message, if your request concerns support correspondence;',
        'whether the request concerns in-app/local data, Play Games cloud data, advertising data or this policy.',
      ),
      p(
        'We may verify a request by asking you to reply from the email address that holds the correspondence or by asking for information needed to locate the records. We will not ask for government identification unless it is strictly necessary to verify a request, and we will never ask for your Google password. We cannot access Google Play Games, Play Billing or Google advertising data because the publisher has no server and does not receive those records; for those data we will direct you to Google&rsquo;s controls (Sections 41 and 43). For local data, the fastest method is the in-app Erase all progress, clearing app storage or uninstalling.',
      ),
      p(
        'You can also use these self-service controls at any time: Settings → Erase all progress; Settings → Ad privacy choices (when shown); Android Settings → Privacy → Ads; Android Settings → Apps → Civimorph → Storage → Clear storage; or uninstall the Game. This policy is available in English and Vietnamese; contact us if you need it in an accessible format.',
      ),
    ].join(''),
  },
  {
    id: 'agents-appeals',
    title: 'Authorized Agents, Verification and Appeals',
    html: [
      p(
        'You may use an authorized agent to submit a request on your behalf. We may require written permission signed by you that authorizes the agent to act for you, and we may contact you directly to verify your identity and authorization. For California requests, an authorized agent must be authorized by you and, where the agent is a commercial entity, registered with the California Secretary of State as required by the CCPA; we may deny a request from an agent who cannot provide proof of authorization.',
      ),
      p(
        'If you are in the United States and we decline a request, you may appeal the decision by replying to our response within 30 days or the period stated in our response. We will review the appeal, provide a written explanation of the outcome and, if the appeal is denied, tell you how to complain to your state Attorney General. If you are in the EEA, UK, Switzerland or another region with a supervisory authority, you may complain to the authority listed in Section 54 at any time. We may reject requests that are manifestly unfounded, excessive, repetitive or that we cannot verify, and we will explain the reason.',
      ),
    ].join(''),
  },
  {
    id: 'tracking-signals',
    title: 'Cookies, Tracking Technologies and Opt-Out Signals',
    html: [
      p(
        'The Game is an Android app, not a website, and uses no browser cookies, web beacons or tracking pixels. It uses local files (Section 9) and relies on Google SDKs that may store and access identifiers on your device as described in Google&rsquo;s policies and Section 15. Android&rsquo;s advertising ID controls are the main device-level opt-out for advertising.',
      ),
      p(
        'This policy page is hosted on tinkerfern.work. Visits to the website are governed by the <a href="/privacy">TinkerFern website privacy policy</a>: the site sets no tracking or advertising cookies, stores only local preferences (theme, favorite and recent tool IDs) in localStorage, and on the production domain uses cookieless Vercel Web Analytics for aggregate page views and allowlisted events. The website excludes visitors sending Do Not Track or Global Privacy Control signals from analytics as described in that policy. Those browser signals do not automatically change in-app ad consent; use the UMP privacy options or Android/Google controls for the Game.',
      ),
    ].join(''),
  },
  {
    id: 'automated-decisions',
    title: 'Automated Decision-Making and Profiling',
    html: [
      p(
        'The publisher does not use your personal data for automated decision-making that produces legal or similarly significant effects, and does not carry out profiling about you. Game mechanics, save conflict rules and ad frequency limits (play time thresholds, daily counts and time-since-last-ad checks) are deterministic rules applied locally on your device; they are not decisions about your personal characteristics.',
      ),
      p(
        'Google may use data for ad delivery, measurement and fraud prevention, including interest-based advertising where consent and choices permit. That processing is described in Google&rsquo;s policies; you can control it through the UMP form, <strong>Ad privacy choices</strong>, Android ad settings and Google ad settings as described in Section 18.',
      ),
    ].join(''),
  },
  {
    id: 'vietnam-filings',
    title: 'Vietnam Impact Assessment Dossiers and Regulatory Filings',
    html: [
      p(
        'Under Law No. 91/2025/QH15, the controller and controller-processor must prepare and retain a personal data processing impact assessment dossier and submit it to the competent authority within 60 days from the first processing (Article 21), and a cross-border transfer impact assessment dossier within 60 days from the first cross-border transfer (Article 20), except where an exemption applies. Decree No. 356/2025/NĐ-CP details the contents, forms and procedures. The publisher must also determine whether appointment of a data protection officer or other responsible department is required.',
      ),
      p(
        'Civimorph has no publisher server, but Google&rsquo;s services may involve transfers of personal data out of Vietnam. ' +
          flag('Owner confirmation required:') +
          ' obtain Vietnamese legal advice, determine whether the dossiers or exemptions apply, prepare and submit them within the legal deadlines, and record the filing status. No dossier or filing has been confirmed as completed as of the effective date. This section concerns privacy law only and is not legal advice.',
      ),
    ].join(''),
  },
  {
    id: 'changes',
    title: 'Changes to This Privacy Policy',
    html: [
      p(
        'We may update this Privacy Policy to reflect changes to the Game, its Google integrations, legal requirements or the publisher&rsquo;s practices. The updated policy will be posted on this page with a new version number, effective date and last-updated date, and the hosted policy link in the Game and the Google Play listing will be updated before or when the change takes effect. Material changes will be communicated before they take effect where required by law, and where the change relies on consent we will ask for consent again.',
      ),
      p(
        'The Game has no account system or mailing list, so we cannot send individual policy-change emails. Please review this page periodically. If you do not agree with an updated policy, you can stop using the Game, erase your progress, clear local data and uninstall the Game, and use Google&rsquo;s controls for Google-held data.',
      ),
    ].join(''),
  },
  {
    id: 'law-complaints',
    title: 'Complaints, Regulatory Authorities and Governing Law',
    html: [
      p(
        'Please contact us first so we can try to resolve your concern. You also have the right to complain to a data protection or privacy authority, including: your local EEA data protection authority; the UK Information Commissioner&rsquo;s Office (ICO); the Swiss Federal Data Protection and Information Commissioner (FDPIC); the California Privacy Protection Agency or California Attorney General or another state Attorney General; the competent Vietnamese data protection authority; the Brazilian National Data Protection Authority (ANPD); the Office of the Privacy Commissioner of Canada or the Commission d&rsquo;accès à l&rsquo;information du Québec; the Office of the Australian Information Commissioner (OAIC); the Japanese Personal Information Protection Commission; and the Korean Personal Information Protection Commission.',
      ),
      p(
        'This policy does not limit any mandatory rights you have under the law of your country of residence. ' +
          flag('Owner confirmation required:') +
          ' confirm the governing law, jurisdiction and the publisher&rsquo;s registered legal entity before publication. Until then, the publisher will handle requests under the law applicable to the publisher and, where mandatory, the law of your place of residence.',
      ),
    ].join(''),
  },
  {
    id: 'document-status',
    title: 'Document Status, Version History and Language',
    html: [
      p(
        '<strong>Version 1.0-draft</strong>, effective and last updated December 30, 2026. This is the initial audit draft; there is no previously published version. The policy has not been approved for publication.',
      ),
      note(
        'NOT READY FOR PUBLICATION.',
        'The publication gate is closed. The following items must be resolved and verified before this page is deployed or the Game is released:',
      ),
      ol(
        'Registered legal publisher name, registered address and jurisdiction confirmed (Section 2).',
        'Monitored privacy contact and mailbox ownership confirmed in writing (Sections 3 and 24).',
        'Target audience, age rating (13+ or mixed/child-directed) and any required age screen or Families treatment decided and implemented (Sections 29 to 31).',
        'Production package name and application ID confirmed; current presets use <code>com.example.nightside</code> (Section 5).',
        'Production Play Games Services, Google Play Billing and AdMob/UMP plugins installed at verified versions with real IDs, achievements mapped, and the Pro product active (Sections 12, 13, 15 and 17).',
        'Merged release manifest permissions audited and the final permission list recorded (Section 28).',
        'UMP messages created and published for the EEA, UK and Switzerland and supported US states, and the privacy options entry verified on a device (Section 17).',
        'Retention decisions recorded for support correspondence, conflict backups and Play Console order data (Sections 14, 24 and 39).',
        'EU/UK representative, DPO and Vietnam impact-assessment filing obligations assessed and completed where required (Sections 2, 32 and 52).',
        'Google Play Data safety form and store listing completed consistently with this policy (Section 36).',
        'Release build privacy behaviour verified on device (sign-in, restore after reinstall, conflict, erase, purchase, rewarded/interstitial, UMP form and privacy options), and explicit owner approval to deploy this page obtained.',
      ),
      p(
        'Language: this policy is available in English and Vietnamese. Both versions are intended to be equivalent and will be updated together. If there is an inconsistency and applicable law permits, the English version prevails until both versions are finalized and approved. The publisher must publish the Vietnamese version for Vietnamese users and keep both versions aligned with the Game&rsquo;s final configuration.',
      ),
      p(
        'Where this policy is published: the hosted URL will be configured in the Game (Settings → Privacy policy opens the in-game privacy information and, once configured, the hosted policy) and entered in the Google Play store listing. ' +
          flag('Owner confirmation required:') +
          ' set <code>PRIVACY_URL</code> to the final hosted policy URL before release. The current pre-release configuration leaves it empty.',
      ),
    ].join(''),
  },
];
