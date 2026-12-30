import { SITE } from '../config/site';
import { p, table, ul, type PolicySection } from './civimorph-privacy-shared';

const email = SITE.contactEmail;
const mail = `<a href="mailto:${email}">${email}</a>`;
const contactPage = '<a href="/contact">contact page</a>';
const googlePrivacy = '<a href="https://policies.google.com/privacy">Google Privacy Policy</a>';
const admobDisclosure =
  '<a href="https://developers.google.com/admob/android/privacy/play-data-disclosure">Google AdMob Play data disclosure</a>';
const dataSafety =
  '<a href="https://support.google.com/googleplay/android-developer/answer/10787469">Google Play Data safety guidance</a>';

export const EN_SECTIONS: PolicySection[] = [
  {
    id: 'introduction',
    title: 'Introduction and Scope',
    html: [
      p(
        'This Privacy Policy explains how personal data is handled when you use <strong>Civimorph: Merge &amp; Evolve</strong> ("Civimorph", "the Game", "we", "us" or "our"), an Android game published by XingZhuang under the TinkerFern brand. It also explains how we handle information you send to us when you contact support.',
      ),
      p(
        'Policy version 1.0 is effective from December 30, 2026 and applies to Civimorph version 2.0.0 for Android, including the production Google Play integrations described in this Policy: optional Google Play Games Services sign-in, saved games and achievements; Google Play Billing for the one-time Pro purchase; and Google Mobile Ads (AdMob) with Google User Messaging Platform (UMP) consent for the free version. The publisher does not operate a server, game account system or analytics/crash-reporting SDK.',
      ),
      p(
        'This Policy does not cover visits to the TinkerFern website as a whole, other TinkerFern applications, or third-party websites and services. Website visits are governed by the <a href="/privacy">TinkerFern website privacy policy</a>. Google Play and other Google services you use are governed by Google&rsquo;s own terms and privacy policies.',
      ),
    ].join(''),
  },
  {
    id: 'publisher',
    title: 'Publisher, Controller and Contact',
    html: [
      p(
        'Civimorph is published by <strong>XingZhuang</strong>, which operates the TinkerFern brand and website (<a href="https://www.tinkerfern.work/">www.tinkerfern.work</a>). For the processing described in this Policy that we direct (principally the Game, local data and support communications), the publisher is the controller. Google processes data for its own services as described in Google&rsquo;s policies; where Google acts as a processor or independent controller, its role is governed by its terms.',
      ),
      table(
        'Publisher and contact details',
        ['Item', 'Details'],
        [
          ['Application', 'Civimorph: Merge &amp; Evolve for Android, version 2.0.0'],
          ['Publisher / controller', 'XingZhuang (TinkerFern brand)'],
          ['Website', '<a href="https://www.tinkerfern.work/">www.tinkerfern.work</a>'],
          [
            'Privacy and support contact',
            `${mail} or the <a href="https://www.tinkerfern.work/contact">TinkerFern contact page</a>`,
          ],
          ['Policy version and effective date', 'Version 1.0 — December 30, 2026'],
        ],
      ),
      p(
        'The Game does not operate its own account system, so we cannot identify you from a player name or in-game profile. If you contact us by email, we use the email address you write from.',
      ),
    ].join(''),
  },
  {
    id: 'summary',
    title: 'Summary of Key Practices',
    html: [
      ul(
        '<strong>Local game data.</strong> Progress, settings, local achievements, weekly/daily counters, random local identifiers, local unlock state and backups are stored in the app&rsquo;s private storage on your device.',
        '<strong>Optional Google Play Games.</strong> If you sign in, your saved game and achievements are stored in your Google Play Games account. You can play without signing in; the Game does not request your player name, avatar, email or friends list.',
        '<strong>Google Play Billing.</strong> Google Play processes the one-time Pro purchase. The Game stores only a local Pro flag and never receives your payment card or bank details.',
        '<strong>Ads.</strong> Free players may see Google AdMob rewarded and interstitial ads; the Google Mobile Ads SDK may collect and share device/advertising identifiers, IP address (approximate location), app/ad interactions and diagnostics as described by Google. Google UMP manages consent and privacy choices. Pro disables ads.',
        '<strong>No publisher server or account.</strong> The Game has no sign-up, login, publisher-run backend, database, chat, leaderboard or user profile. The publisher does not receive your save data or advertising data.',
        '<strong>No publisher analytics or crash SDK.</strong> The Game contains no Firebase Analytics, Crashlytics, Sentry, attribution or other developer telemetry SDK.',
        '<strong>Google Play platform.</strong> Google Play processes app distribution, store account data, reviews and platform diagnostics under Google&rsquo;s own policies.',
        '<strong>Your choices.</strong> Use Settings → Privacy → Privacy choices to change ad consent choices when Google UMP offers them, open the full policy online from Settings, erase progress or clear local data, and contact us for privacy requests.',
        '<strong>Children.</strong> The Game is a general-audience strategy game and is not directed to children under 13. It does not include an age-verification screen and does not claim Google Play Families compliance.',
      ),
    ].join(''),
  },
  {
    id: 'application',
    title: 'Application Covered and Current Configuration',
    html: [
      table(
        'Application and current configuration',
        ['Item', 'Details'],
        [
          ['Game name', 'Civimorph: Merge &amp; Evolve'],
          ['Version covered', 'Android version 2.0.0'],
          ['Distribution', 'Google Play (Android)'],
          ['Policy version', '1.0, effective December 30, 2026'],
          [
            'Google services',
            'Optional Google Play Games Services (sign-in, saved games, achievements); Google Play Billing (one-time Pro purchase); Google AdMob with Google UMP (free-version rewarded and interstitial ads). No banner ads.',
          ],
          [
            'Publisher server / accounts',
            'None. The publisher has no server, account system, database or analytics/crash SDK.',
          ],
          [
            'In-app privacy controls',
            'Settings → Privacy includes Privacy choices (UMP), Privacy policy (summary plus a button to open this hosted Policy) and Contact support (email address and email button). Settings → Erase all progress starts over and asks Google Play to delete the cloud save when signed in.',
          ],
        ],
      ),
      p(
        'Our Google Play Data safety declaration will be kept consistent with this Policy and the release build: the publisher does not collect or receive data from the Game itself; Google Play, Google Play Games, Google Play Billing and Google Mobile Ads process data as described in this Policy. If a future version adds another SDK, account feature or data practice, we will update this Policy and the Data safety declaration before the change takes effect.',
      ),
    ].join(''),
  },
  {
    id: 'local-data',
    title: 'Data Stored Locally on Your Device',
    html: [
      p(
        'The Game stores the following categories of data in its private app storage (<code>user://</code> in the Godot engine, which maps to app-private storage on Android). Other apps cannot read this storage and we cannot access it remotely.',
      ),
      table(
        'Categories of local data',
        ['Category', 'What it includes', 'Purpose'],
        [
          [
            'Game progress',
            'Civilization age, resources, buildings, cities, wonders, laws, relics, inventions, universe count, statistics and play time.',
            'Save and restore your game on your device and, if you sign in, in your Play Games saved-game snapshot.',
          ],
          [
            'Save metadata and local identifiers',
            'A random save identifier, a random local device identifier, save timestamps, total play seconds, age, turn count, universe count and progress value.',
            'Manage local saves, cloud sync/conflict decisions and backups.',
          ],
          [
            'Settings and local state',
            'Music, sound effects, haptics, reduced motion, high-contrast panels, battery saver, language, tutorial step, seen-log, local achievement cache, daily boost and ad counters, last full-screen ad timestamp and last sync time.',
            'Remember your preferences, continue the tutorial, display achievements, enforce ad/boost limits and schedule cloud sync.',
          ],
          [
            'Local Pro entitlement cache',
            'A true/false value recording that the Pro purchase was last reported as owned by Google Play.',
            'Keep Pro available offline across launches. Google Play purchase state remains the source of truth when online.',
          ],
          [
            'Local backup and conflict files',
            'The previous save (<code>save.dat.bak</code>) and conflict/recovery backups in <code>conflict/</code>.',
            'Recover from interrupted saves and preserve the discarded copy when a local/cloud save conflict is resolved or a cloud save cannot be read.',
          ],
        ],
      ),
      p(
        'The files used are <code>save.dat</code>, <code>save.dat.bak</code>, <code>local.cfg</code>, <code>entitlement.cfg</code> and files in <code>conflict/</code> (a desktop development mock may use a local fake-cloud file, which is not used in the Android production build). Android backup is disabled for the Game (<code>allowBackup=false</code>), so the app does not include these files in Android cloud backup. Clearing app storage or uninstalling removes them as described in the deletion section.',
      ),
    ].join(''),
  },
  {
    id: 'save-data',
    title: 'Save Data, Local Identifiers and Backups',
    html: [
      p(
        'The save file uses the <code>NSV2</code> format: a 4-byte identifier, a 32-byte SHA-256 integrity value and gzip-compressed JSON. The maximum decompressed size accepted is 1 MiB. The SHA-256 value detects accidental corruption; it is not encryption and is not an anti-tamper or security feature.',
      ),
      ul(
        'The save file contains the game state and metadata listed in the previous section. It does not contain your name, email address, phone number, contacts, photos, precise location, advertising ID or any hardware identifier.',
        'The random local device identifier is generated from 8 random bytes (16 hexadecimal characters) on first run and stored in <code>local.cfg</code>. It is not derived from your Google account, Android ID, IMEI, MAC address or advertising ID. It is used to distinguish devices for save/conflict handling and is included in the save metadata that may be uploaded to your Play Games snapshot if you sign in.',
        'A previous save is kept as <code>save.dat.bak</code> when a new save replaces it. When a local/cloud conflict is resolved or a cloud save cannot be read, the Game may write a backup copy to <code>conflict/</code>. Conflict backups are pruned only when a new backup is written and the older file is more than 30 days old; otherwise they remain until app storage is cleared or the Game is uninstalled. Erase all progress does not delete existing conflict backups.',
      ),
    ].join(''),
  },
  {
    id: 'purposes-legal-bases',
    title: 'Purposes and Legal Bases for Processing',
    html: [
      p(
        'We use data for the purposes below. Where the GDPR, UK GDPR or Swiss FADP applies, we rely on the stated legal bases for the processing we direct. Google describes the legal bases for its own processing in its privacy policy and terms.',
      ),
      table(
        'Purposes and legal bases',
        ['Processing', 'Purpose', 'Legal basis'],
        [
          [
            'Local game data on your device',
            'Provide the Game, remember settings and keep progress on your device.',
            'Performance of a contract or steps at your request before using the Game (Art. 6(1)(b) GDPR); legitimate interests in reliable operation where applicable.',
          ],
          [
            'Optional Play Games sign-in, saved games and achievements',
            'Back up and sync your progress and unlock achievements in your Google Play Games account when you choose to use that feature.',
            'Steps at your request / performance of a contract (Art. 6(1)(b) GDPR) or consent where required. Google processes account authentication under its own terms.',
          ],
          [
            'Google Play Billing Pro purchase and local entitlement cache',
            'Process and restore your one-time Pro purchase and keep Pro available offline.',
            'Performance of a contract (Art. 6(1)(b) GDPR); legal obligation where applicable. Google Play processes payments and order records under its own terms.',
          ],
          [
            'Advertising, consent and ad-related identifiers',
            'Show rewarded and interstitial ads to free players, measure ads, prevent fraud and respect consent choices.',
            'Consent (Art. 6(1)(a) GDPR and ePrivacy/UK PECR where required) collected through Google UMP; legitimate interests in funding a free game and preventing fraud/abuse where consent is not required; Google relies on its own bases for its processing.',
          ],
          [
            'Support correspondence',
            'Respond to questions, bug reports, privacy requests and related follow-up; protect legal rights.',
            'Legitimate interests in supporting users and operating our business (Art. 6(1)(f) GDPR), steps at your request (Art. 6(1)(b) GDPR) or consent where you choose to provide optional information; legal obligation where applicable.',
          ],
          [
            'Legal and compliance obligations',
            'Comply with tax, accounting, consumer, privacy and other legal requirements, and establish or defend legal claims.',
            'Legal obligation (Art. 6(1)(c) GDPR) or legitimate interests (Art. 6(1)(f) GDPR).',
          ],
        ],
      ),
      ul(
        'We do not intend to process special category data and ask that you do not send it to us.',
        'We do not use your data for automated decision-making that produces legal or similarly significant effects, and we do not carry out profiling by the publisher.',
        'Where processing relies on consent, you may withdraw it at any time without affecting processing that occurred before withdrawal. For advertising consent, use Settings → Privacy → Privacy choices when offered or the Android/Google controls described in this Policy. Where processing relies on legitimate interests, you may object by contacting us; we will stop unless we have compelling legitimate grounds or a legal requirement.',
      ),
    ].join(''),
  },
  {
    id: 'play-games',
    title: 'Google Play Games Services',
    html: [
      p(
        'Signing in to Google Play Games Services is optional. You can play without signing in; in that case no saved-game snapshot or achievement is sent to Google. When you sign in (for example from Settings → Google Play save), the production build uses Google Play Games Services for saved games and achievements.',
      ),
      ul(
        '<strong>Account authentication:</strong> Google handles Play Games sign-in and authentication under the ' +
          googlePrivacy +
          '. The Game reads whether you are signed in and does not request or store your player name, player ID, avatar, email address or friends list. The Game does not call leaderboard, events or player-profile APIs.',
        '<strong>Saved games:</strong> the saved-game snapshot is named <code>nightside_main</code>. Its description shows a progress value in the format <code>K x.xx</code>; its play-time/progress values are derived from your total play seconds. The snapshot content is the same <code>NSV2</code> save file described in the save-data section, including its random save and device identifiers.',
        '<strong>Achievements:</strong> the Game defines 20 logical achievements (for example <code>ach_fire</code>, <code>ach_smart</code>, <code>ach_type6</code> and <code>ach_legacy</code>) mapped to Google Play Games achievement IDs. Unlocks are sent to Play Games when you are signed in and are retried after sign-in; a local cache in <code>local.cfg</code> drives the in-game achievement display. Play Games may show achievements and profile details to others according to your Play Games settings.',
        '<strong>Sync and conflicts:</strong> while signed in, the Game syncs with your saved-game snapshot after sign-in, when the app is paused/resumed, and periodically while playing (about every five minutes). If a local save and a cloud snapshot contain independent progress, the Game shows a conflict screen and asks you to keep the local save or the cloud save; the discarded copy is saved locally as a backup. If a cloud snapshot cannot be decoded, the Game does not overwrite it, keeps a local backup and tries again later. Google Play Games may itself resolve some snapshot conflicts using the plugin&rsquo;s play-time/progress rules.',
        '<strong>Sign-out:</strong> you can play without Play Games or disconnect it through Google Play Games / your Google Account settings or by clearing the Game&rsquo;s data or uninstalling. While signed out, cloud features stop working and local play continues.',
      ),
    ].join(''),
  },
  {
    id: 'billing',
    title: 'Google Play Billing and Pro Purchase',
    html: [
      p(
        'The one-time Pro purchase is processed by Google Play Billing under the product identifier <code>nightside_pro</code> (the internal product ID; the product is displayed as Pro). The product is non-consumable and is never consumed. The Game queries product details and existing purchases, starts the Google Play purchase flow when you choose to buy, acknowledges purchases, and checks purchases again on connection and when the app returns to the foreground so Pro can be restored. Prices shown on Android come from Google Play.',
      ),
      ul(
        'The Game never receives or stores your payment card, bank account or billing address. Google Play handles payment processing.',
        'The purchase token returned by Google Play is passed to Google for acknowledgement and is not stored by the Game. The Game stores only the resulting true/false Pro flag in <code>entitlement.cfg</code>.',
        'If a successful purchase query shows that the product is no longer owned (for example after a refund or revocation), the Game clears the local Pro flag. If the query fails because of a connection problem, the local flag is preserved. Refund requests are handled by Google Play and the publisher under Google Play policies.',
        'Google Play keeps order and purchase records under its own policies and legal obligations. The publisher may see order information in Play Console (such as order ID, purchase time, product, buyer email or region and refund status) for support, refunds and accounting.',
        'Erase all progress does not remove Pro; the Game keeps the Pro flag and Google Play remains the source of truth for the purchase.',
      ),
    ].join(''),
  },
  {
    id: 'admob',
    title: 'Advertising and Google AdMob',
    html: [
      p(
        'The free version of the Game displays ads through the Google Mobile Ads SDK (AdMob) with Google UMP consent management. Ads are disabled for Pro users and are not shown while Pro is active. For a non-Pro player, the Game starts the advertising/consent flow at app startup; if you buy Pro during a session in which ads have already started, the Game stops loading and showing ads immediately, but the Google Mobile Ads SDK may already have been initialized earlier in that session. If you own Pro at launch, the Game does not start the advertising SDK.',
      ),
      p(
        'Google&rsquo;s advertising SDK may collect and share the categories of data described in Google&rsquo;s ' +
          admobDisclosure +
          ' and ' +
          googlePrivacy +
          ', which may include IP address (from which approximate location can be derived), app interactions and ad interactions, diagnostic information, device or advertising identifiers such as the Android advertising ID (AAID), and app set ID. Google uses this data for advertising, analytics, fraud prevention and abuse prevention, as further described in Google&rsquo;s policies. The publisher does not receive this data directly and sees only aggregated reports in AdMob.',
      ),
      ul(
        'The production configuration sets the maximum ad content rating to PG. No banner ads are used.',
        'Optional rewarded ads: <code>away_double</code> is offered once per welcome-back dialog to double the away reward; <code>boost</code> is offered in the boost dialog and is limited to 6 boosts per local calendar day. Rewards are granted only when Google reports the ad was completed and earned; closing early, no-fill or ad failure grants nothing and does not consume the offer.',
        'Interstitial ads: shown only after closing a draft (civic choice) dialog or after closing the rule dialog for a newly reached age. They require the tutorial to be finished and the first era to be complete, at least 20 minutes of total play time, at least 10 minutes since any previous full-screen ad (rewarded or interstitial), and no more than 4 interstitials per local calendar day. They are skipped when an active crisis has two or fewer turns remaining, at app launch, around the Pro gate/era transition, and whenever Pro is active.',
        'While a full-screen or rewarded ad is open, gameplay pauses and does not count as away time. Limits use the device&rsquo;s local date and the Game&rsquo;s local counters; clearing app data or changing the device date can reset or alter local counters.',
      ),
    ].join(''),
  },
  {
    id: 'ump',
    title: 'Google UMP and Consent Choices',
    html: [
      p(
        'Before initializing the Google Mobile Ads SDK, the production build runs Google&rsquo;s User Messaging Platform (UMP) <code>update_consent_info</code> flow. If Google reports that consent is required for your region, the Game loads and displays the UMP consent form. The Mobile Ads SDK is initialized only when the resulting consent status is <code>NOT_REQUIRED</code> or <code>OBTAINED</code>. If the status remains <code>REQUIRED</code> or is unknown — for example, the form failed to load, was closed without a choice, or the network is unavailable — the SDK is not initialized and no ads are loaded for that session. The Game remains playable without ads.',
      ),
      ul(
        'When you submit choices in the UMP form, including choosing not to consent to certain uses, Google applies your choices when serving ads (for example, limited or non-personalized ads where applicable under Google&rsquo;s policies). Where Google reports that a privacy options entry is required, use <strong>Settings → Privacy → Privacy choices</strong> to open the UMP privacy options form and review or change your choices. Where Google reports that no privacy choices need changing on your device, the Game displays a short message saying so instead of opening a form; if the form is unavailable, it shows a message and you can use the Google/Android controls described below.',
        'Settings → Privacy → Privacy policy opens an in-game summary and a button to open this hosted Policy at <code>www.tinkerfern.work/privacy/civimorph</code> (the URL is shown on the page). Opening or reading the Privacy Policy is not a consent form and does not change your ad choices.',
        'You can also control advertising through your device and Google account: open Android Settings → Privacy → Ads (wording varies by Android version and manufacturer) to delete or reset your advertising ID and opt out of ads personalization; manage ad personalization in Google&rsquo;s ad settings (for example My Ad Center or Google Ads Settings); or buy Pro to disable ads in the Game.',
        'Google Play Data safety and Google UMP messages for the EEA, UK, Switzerland and supported US states must be configured and verified by the publisher before release; where a UMP form is not required in your region, the Game will not show one.',
      ),
    ].join(''),
  },
  {
    id: 'google-play-store',
    title: 'Google Play Store Platform',
    html: [
      p(
        'Civimorph is distributed through Google Play. Google Play is an independent Google platform: it processes app installation and updates, your Google Play account information, reviews and ratings, pre-launch reports and Android vitals (crash and performance diagnostics) under the ' +
          googlePrivacy +
          ' and Google Play terms. That processing is controlled by Google, not by us.',
      ),
      p(
        'If you publish a review or rating on Google Play, it may be visible publicly and to us. We may see public review text and aggregate store statistics (such as installs, ratings and Android vitals summaries) in Play Console. We do not receive your Google account details, payment details or individual diagnostics from Google Play. Anything you include in a public review is public; please do not include personal or sensitive information in reviews.',
      ),
      p(
        'Our Google Play Data safety declaration is prepared under the ' +
          dataSafety +
          ' and must match the actual app version and this Policy.',
      ),
    ].join(''),
  },
  {
    id: 'no-server',
    title: 'No Developer Server, Account System or Tracking SDKs',
    html: [
      p(
        'Civimorph has no publisher-operated account system, login, user profile, chat, leaderboard, cloud database or backend server. The publisher does not receive your game progress, local identifiers or advertising data. The Game does not contain a publisher analytics, crash-reporting or attribution SDK. The third-party SDKs in the Game are the Google Play Games Services, Google Play Billing and Google Mobile Ads/UMP integrations described in this Policy.',
      ),
      p(
        'Civimorph communicates directly with Google services from your device. If a future update adds a publisher server, another SDK or another data-processing service, we will update this Policy and, where required, provide choices before the change takes effect.',
      ),
    ].join(''),
  },
  {
    id: 'support',
    title: 'Support Communications',
    html: [
      p(
        `The in-game Contact support page shows our support email address (${mail}) and an email button; it also notes that privacy and personal-data requests can be sent to that address. You can also use the ${contactPage}. If you email us, we receive your email address, the content of your message, any attachments you choose to send and standard email header information. We use this information only to respond to your question, troubleshoot a reported issue, handle a privacy request or protect our legal rights. We do not use support emails for marketing and do not add you to a mailing list.`,
      ),
      ul(
        'Please do not send passwords, payment card or bank details, government identification numbers, health information or other sensitive personal data by email.',
        'Our support email is provided through an email service provider, which processes and stores messages to deliver, filter and protect the mailbox on our behalf.',
        'We keep support correspondence only for as long as necessary to handle your request and for related legal, accounting or claim-record purposes. When that purpose ends, we delete it in the ordinary course, subject to the email provider&rsquo;s backup cycle.',
        'You can ask us to delete or correct your support correspondence at any time using the contact details in this Policy. Some correspondence may need to be retained where the law requires it or for a legal claim.',
      ),
    ].join(''),
  },
  {
    id: 'recipients',
    title: 'Third-Party Recipients and Service Providers',
    html: [
      table(
        'Recipients and service providers',
        ['Recipient', 'Data involved', 'Purpose and privacy information'],
        [
          [
            'Google Play / Google Play Games Services',
            'Google account authentication; saved-game snapshot containing save data and local identifiers; achievement unlocks; Play Games profile information shown under your settings.',
            'Google provides Play Games and stores data in your Google account under the ' + googlePrivacy + '.',
          ],
          [
            'Google Play Billing (Pro purchase)',
            'Product identifier, purchase state, purchase token (passed to Google for acknowledgement), acknowledgement state and order records held by Google Play.',
            'Google Play processes payments and order records under Google Play terms and the ' +
              googlePrivacy +
              '. The Game stores only a local Pro flag.',
          ],
          [
            'Google Mobile Ads (AdMob) and Google UMP',
            'IP address (approximate location), advertising ID or app set ID, ad and app interactions, diagnostics, consent choices.',
            'Google and its advertising partners process this as described in the ' +
              googlePrivacy +
              ', ' +
              admobDisclosure +
              ' and Google&rsquo;s UMP consent terms.',
          ],
          [
            'Google Play store platform',
            'Install and update information, Google Play account data, reviews, ratings, platform diagnostics and Android vitals.',
            'Google processes this independently under the ' +
              googlePrivacy +
              ' for app distribution and store services. We receive only public reviews and aggregate reports.',
          ],
          [
            'Email service provider (support mailbox)',
            'Email address, message, attachments and email headers you send to us.',
            'Processes and stores messages to operate our support mailbox. We use it only as described in the support section.',
          ],
          [
            'Website hosting and infrastructure for www.tinkerfern.work',
            'Technical data and aggregate page views for this Policy page.',
            'Handled under the <a href="/privacy">TinkerFern website privacy policy</a>.',
          ],
        ],
      ),
      p(
        'We do not share data with data brokers, social networks, analytics vendors, crash-reporting vendors or other advertising networks beyond the Google services described in this Policy. We cannot share your local game files with anyone unless you sign in to Play Games (which uploads the snapshot to your Google account) or we receive your support email. We may disclose information if required by law, to protect rights and safety, or in connection with a legal claim, subject to applicable law.',
      ),
    ].join(''),
  },
  {
    id: 'no-sale',
    title: 'No Monetary Sale of Personal Data',
    html: [
      p(
        'The publisher does not sell your personal data for money, does not rent or trade personal data, does not buy data about you from data brokers and offers no financial incentive in exchange for personal data. The publisher does not receive your save data, Play Games credentials, payment details or individual advertising data.',
      ),
      p(
        'Depending on your region, your choices and the ad configuration, the Google Mobile Ads SDK&rsquo;s disclosure of device or advertising identifiers, IP address and ad or app interactions to Google for interest-based advertising may be considered "sharing" (or a "sale" for other valuable consideration) under US state privacy laws. Where that is the case, you can opt out using <strong>Settings → Privacy → Privacy choices</strong> when Google UMP offers a privacy options form, the Android and Google ad controls described in this Policy, or by contacting us. We do not knowingly sell or share the personal information of children under 16 without required authorization.',
      ),
    ].join(''),
  },
  {
    id: 'transfers',
    title: 'International Data Transfers',
    html: [
      p(
        'The publisher does not operate a server and does not transfer your local game data to another country except through Google Play Games when you choose to sign in. Support correspondence may be processed and stored by our email service provider in countries where it or its subprocessors operate; we take reasonable steps to use providers that apply appropriate safeguards.',
      ),
      p(
        'Google Play Games, Google Play Billing, Google Play, Google Mobile Ads and Google UMP are provided by Google and may process data in the United States and other countries where Google or its subprocessors operate. Google describes its transfer safeguards (which may include the EU&ndash;US Data Privacy Framework where applicable, adequacy decisions and Standard Contractual Clauses) in the ' +
          googlePrivacy +
          '. For EEA, UK and Swiss users, advertising-related transfers outside those regions are covered by the consent choices collected through UMP where consent is the relevant basis. We do not control Google&rsquo;s independent transfers.',
      ),
      p(
        'For users in Vietnam, Google&rsquo;s cross-border processing may involve a transfer of personal data out of Vietnam. See the Vietnam rights section.',
      ),
    ].join(''),
  },
  {
    id: 'retention',
    title: 'Data Retention',
    html: [
      p(
        'We keep personal data only as long as needed for the purposes described in this Policy or as required by law. The table summarises retention for each category.',
      ),
      table(
        'Retention schedule',
        ['Data', 'Where held', 'Retention'],
        [
          [
            'Game progress, settings, local achievements, local Pro entitlement cache, local identifiers and local counters',
            'Your device (app-private storage)',
            'Until you use Erase all progress, clear the app&rsquo;s storage or uninstall the Game (some local files are kept on Erase all progress as described in the deletion section). No developer copy is kept.',
          ],
          [
            'Previous save and conflict backups',
            'Your device (<code>save.dat.bak</code>, <code>conflict/</code>)',
            'The previous save is replaced on later saves. Conflict backups are pruned when a new backup is written and the older file is more than 30 days old; otherwise until app storage is cleared or the Game is uninstalled. Erase all progress keeps them; clearing storage or uninstalling removes them.',
          ],
          [
            'Play Games saved-game snapshot and achievements',
            'Your Google account / Google Play Games',
            'Controlled by Google and your Play Games settings. In-app Erase all progress asks Play Games to delete the saved-game snapshot when you are signed in and online; achievements are not reset by the Game. Use Google Play Games controls for remaining data.',
          ],
          [
            'Google Play purchases and order records',
            'Google Play and Play Console',
            'Retained by Google under its policies and legal obligations. Play Console order information is used by the publisher only for support, refunds and accounting; the Game does not store it.',
          ],
          [
            'Advertising and diagnostics data handled by Google',
            'Google and its advertising partners',
            'Retained by Google under the ' +
              googlePrivacy +
              ' and AdMob terms. The publisher receives aggregate reports only.',
          ],
          [
            'Support correspondence',
            'Support mailbox and email provider',
            'Only as long as needed to handle your request and for related legal, accounting or claim records; then deleted in the ordinary course, subject to provider backup cycles and legal retention obligations.',
          ],
          [
            'Website data for this Policy page',
            'TinkerFern website infrastructure',
            'Per the <a href="/privacy">TinkerFern website privacy policy</a>.',
          ],
        ],
      ),
    ].join(''),
  },
  {
    id: 'deletion',
    title: 'Deletion and Your Choices',
    html: [
      p(
        'You can delete data and control privacy through the Game, Android settings, Google controls and our contact address:',
      ),
      ul(
        '<strong>Erase all progress in the Game:</strong> open the menu → <strong>Settings</strong> → <strong>Erase all progress</strong> and confirm. The confirmation explains that this starts over: it erases progress on this device and asks Google Play to delete the cloud save, while settings, purchases and conflict backups stay. The Game resets play time, tutorial progress, seen-log and the local achievement cache, clears the last synced save identifier, calls Google Play Games to delete the saved-game snapshot (only when you are signed in and online; the request is asynchronous and may not complete offline), and writes a fresh local save. It keeps your settings, local Pro flag, random local device identifier, daily boost/ad counters and existing conflict backups. It does not delete Play Games achievements, Google Play purchase records or Google advertising data.',
        '<strong>Clear app storage:</strong> Android Settings → Apps → Civimorph → Storage → Clear storage removes the app&rsquo;s private files, including saves, settings, local Pro flag, identifiers, conflict backups and counters.',
        '<strong>Uninstall:</strong> uninstalling the Game removes its app-private storage as well. Reinstalling starts with a new local game; Pro can be restored through Google Play when online, and a cloud save is restored if you sign in again.',
        '<strong>Google Play Games data:</strong> use Google Play Games / your Google Account controls to manage your Play Games profile, achievements and saved games. If an in-app Erase all progress request does not remove the snapshot (for example because you were offline or signed out), delete it in Google Play Games. The publisher cannot access or delete your Google account data directly.',
        '<strong>Google Play purchases and advertising data:</strong> Google Play order history and refunds are handled through Google Play support / your order history; advertising data is controlled through Android Settings → Privacy → Ads, Google ad settings and the UMP privacy choices described in this Policy. The publisher cannot delete Google-held data on your behalf.',
        '<strong>Support correspondence:</strong> email us to request access to, correction of or deletion of the support correspondence you sent us. We may verify your request by replying from the email address you used; we retain only what the law requires or allows for legal claims.',
      ),
    ].join(''),
  },
  {
    id: 'security',
    title: 'Security and Incident Response',
    html: [
      ul(
        'Local files are stored in Android app-private storage protected by the operating system&rsquo;s app sandbox. Android backup is disabled for the Game.',
        'The save file is gzip-compressed with a SHA-256 integrity value for corruption detection. It is not encrypted and has no anti-tamper protection; anyone with access to an unlocked or rooted device may be able to read or modify local files. The local Pro entitlement cache is advisory and is not a security boundary; Google Play is the purchase source of truth.',
        'The Google Play Games, Google Play Billing and Google Mobile Ads SDKs connect to Google over network connections encrypted in transit (TLS/HTTPS) under Google&rsquo;s security practices. The publisher has no server to secure and cannot inspect Google&rsquo;s infrastructure.',
        'We protect support correspondence with reasonable administrative and technical safeguards, including restricting access to authorised persons and using account security features on our email service.',
        'No method of storage or transmission is completely secure. If you believe your device or data has been compromised, contact us and your device manufacturer or Google as appropriate.',
      ),
      p(
        'If we become aware of a personal data breach affecting data we control (for example, our support mailbox), we will investigate, contain the incident, assess the risk and notify affected individuals and/or competent authorities as required by applicable law. The Game does not have publisher user accounts, so we may not be able to identify or contact individual players directly; where notice is required, we may publish information on this page and, if applicable, update our Google Play listing. Google is responsible for incidents affecting its own services and platform.',
      ),
    ].join(''),
  },
  {
    id: 'permissions',
    title: 'Permissions, Sensitive Data and Payments',
    html: [
      p(
        'The merged Android manifest includes: network access and network state (<code>INTERNET</code>, <code>ACCESS_NETWORK_STATE</code>); vibration (<code>VIBRATE</code>); Google Play billing (<code>com.android.vending.BILLING</code>); advertising ID and Android Privacy Sandbox Advertising Services permissions from the Google Mobile Ads SDK (<code>android.permission.AD_ID</code>, <code>com.google.android.gms.permission.AD_ID</code>, <code>ACCESS_ADSERVICES_AD_ID</code>, <code>ACCESS_ADSERVICES_ATTRIBUTION</code>, <code>ACCESS_ADSERVICES_TOPICS</code>); wake lock and foreground service permissions from Google Play services libraries (<code>WAKE_LOCK</code>, <code>FOREGROUND_SERVICE</code>); and an app-internal dynamic-receiver permission. The Game does not request permissions for contacts, camera, microphone, precise or approximate location, storage, phone, SMS or calendar. Vibration is used only for haptic feedback and can be turned off in Settings. Android backup is disabled.',
      ),
      p(
        'We do not intentionally collect special category or sensitive personal data such as health or biometric data, genetic data, precise location, government identifiers, racial or ethnic origin, political opinions, religious beliefs, trade union membership, sex life or sexual orientation, or criminal records. Please do not send such data to us.',
        'Google Play processes payments; the Game never receives or stores payment cards, bank accounts or billing addresses and stores only a local Pro flag. Google Play may collect purchase and order information under its own terms.',
      ),
    ].join(''),
  },
  {
    id: 'children',
    title: "Children's Privacy and Age Requirements",
    html: [
      p(
        'Civimorph is a general-audience strategy game. It is not directed to children under 13, is not enrolled in the Google Play Families programme and does not include social features or child-directed advertising. The Game does not provide an age-verification screen.',
      ),
      p(
        'We do not knowingly collect personal information from children under 13. If you are below the age at which you can consent to data processing in your country (for example under 13 in the United States, under 13 to 16 in the EEA or UK depending on the country, or another age set by local law), please use the Game only with your parent or guardian and do not email us without their involvement. If you believe a child has used the Game or sent personal information to us, contact us and we will delete the support correspondence and help you use Google&rsquo;s controls for Google-held data.',
      ),
      p(
        'If we later decide to direct the Game to children or a mixed audience, we will first implement the required age screening (such as a neutral age screen), Google Play Families requirements, only self-certified advertising SDK versions for child-directed requests, child-directed ad treatment with no interest-based advertising or remarketing, no collection of advertising IDs from children, verifiable parental consent where required, and an updated Privacy Policy before release. This version does not claim compliance with child-directed advertising or Google Play Families requirements.',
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
        'right to erasure, restriction of processing and objection to processing based on legitimate interests (including direct marketing, which we do not carry out);',
        'right to data portability where processing is based on consent or contract and is automated;',
        'right to withdraw consent at any time, without affecting prior lawful processing (including ad consent through Settings → Privacy → Privacy choices when UMP offers a form or via Android/Google ad controls);',
        'right not to be subject to a decision based solely on automated processing that produces legal or similarly significant effects;',
        'right to lodge a complaint with a supervisory authority (your local EEA data protection authority, the UK Information Commissioner&rsquo;s Office (ICO) or the Swiss Federal Data Protection and Information Commissioner (FDPIC)).',
      ),
      p(
        'We respond to requests without undue delay and within one month; that period may be extended by two further months for complex or numerous requests, with notice within one month. Requests are generally free unless manifestly unfounded or excessive. Local game data stays on your device and the publisher does not hold it; support correspondence is under our control. For Google Play Games, Google Play Billing, Google Play platform and AdMob data, Google is the entity to contact for data it controls, and we will assist where the law requires. Our legal bases are set out in the purposes and legal bases section.',
      ),
    ].join(''),
  },
  {
    id: 'rights-us',
    title: 'Your Rights in the United States',
    html: [
      p(
        'If you are a California resident, the California Consumer Privacy Act as amended by the California Privacy Rights Act (CCPA/CPRA) gives you the right to know and access the categories and specific pieces of personal information we have collected, the right to delete, the right to correct, the right to opt out of the sale or sharing of personal information, the right to limit the use and disclosure of sensitive personal information (we do not intentionally collect sensitive personal information), and the right not to be discriminated against for exercising these rights. You may use an authorized agent as described in the rights procedure section. We aim to respond within 45 days and may extend once by up to 45 additional days with notice.',
      ),
      p(
        'The categories, sources, purposes and recipients of personal information are described in this Policy. The publisher does not sell personal information for money. Because the Google Mobile Ads SDK may disclose identifiers, IP address and ad or app interactions to Google for interest-based advertising when permitted, this may be treated as "sharing" or a "sale" under California and other state laws. You can opt out through <strong>Settings → Privacy → Privacy choices</strong> when Google UMP offers a privacy options form, through the Android and Google ad controls described in this Policy, or by contacting us. For this website, browser opt-out signals such as Global Privacy Control are handled under the TinkerFern website privacy policy.',
      ),
      p(
        'Residents of other US states with comprehensive privacy laws (for example Colorado, Connecticut, Virginia, Utah, Texas, Oregon, Montana and other states as they take effect) may have rights to access, correct, delete, obtain a copy, opt out of targeted advertising, sale or profiling, and appeal a denial. We honour applicable rights where we are subject to those laws. We do not knowingly sell or share the personal information of consumers under 16 without required authorization, do not use personal information for financial incentives and do not carry out profiling with legal or similarly significant effects by the publisher.',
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
          '. For data held by Google Play, Google Play Games or Google Ads, use the Google controls described in this Policy. If you are not satisfied, you may lodge a complaint with the competent Vietnamese data protection authority under the law. We will comply with applicable impact-assessment and cross-border transfer filing requirements within the deadlines set by law. Cross-border processing by Google is described in the international transfers section.',
      ),
    ].join(''),
  },
  {
    id: 'rights-other',
    title: 'Your Rights in Other Regions',
    html: [
      ul(
        '<strong>Brazil (LGPD):</strong> you have the rights in Article 18 of Law No. 13.709/2018, including confirmation, access, correction, anonymisation, blocking or elimination of unnecessary data, portability, deletion of data processed with consent, information about sharing and the right to withdraw consent. Legal bases include consent, contract, legitimate interest and legal obligation. Under Article 14, processing children&rsquo;s personal data requires specific and distinguishable consent from a parent or legal representative, in the child&rsquo;s best interest; the Game does not intend to collect children&rsquo;s data. You may complain to the ANPD.',
        '<strong>Canada:</strong> under PIPEDA you may request access to your personal information, request correction and complain to the Office of the Privacy Commissioner of Canada. In Quebec, the private-sector privacy law as modernised by Law 25 requires parental or tutor consent to collect personal information from a minor under 14 unless clearly for the minor&rsquo;s benefit; you may contact the Commission d&rsquo;accès à l&rsquo;information du Québec.',
        '<strong>Australia:</strong> the Privacy Act 1988 and Australian Privacy Principles give you rights to access and correct your personal information and to complain to the OAIC. The Privacy (Children&rsquo;s Online Privacy) Code 2026 was registered on 10 December 2026 and commences on 10 December 2027 (at least 12 months after registration); it applies to online services likely to be accessed by children and young people under 18. We will assess and implement any applicable requirements before the Code commences.',
        '<strong>Japan:</strong> under the APPI you may request disclosure, correction, suspension of use or cessation of third-party provision, and you may complain to the Personal Information Protection Commission (PPC). PPC guidance generally requires consent from a legal representative for children around 12 to 15 years of age and younger, depending on the data and circumstances.',
        '<strong>South Korea:</strong> under the PIPA you have rights to access, correct, delete and suspend processing and to withdraw consent, and may complain to the Personal Information Protection Commission (PIPC). Consent from a legal representative is required to process personal data of a child under 14, and cross-border transfer requirements apply.',
        '<strong>Switzerland:</strong> the FADP rights are described in the EEA, UK and Switzerland section.',
        'Other countries may grant additional rights; contact us and we will handle your request in accordance with applicable local law.',
      ),
    ].join(''),
  },
  {
    id: 'exercise-rights',
    title: 'How to Exercise Your Rights, Authorized Agents and Appeals',
    html: [
      p(`Send requests to ${mail} with the subject "Civimorph Privacy Request". Please tell us:`),
      ul(
        'the right you want to exercise (for example access, correction, deletion, objection or withdrawal of consent);',
        'your country or state of residence, so we can apply the right legal procedure;',
        'the email address you used to contact support and the approximate date or subject of the message, if your request concerns support correspondence;',
        'whether the request concerns local device data, Play Games cloud data, Play Billing/order data, advertising data or support correspondence.',
      ),
      p(
        'We may verify a request by asking you to reply from the email address that holds the correspondence or by asking for information needed to locate the records. We will not ask for government identification unless it is strictly necessary to verify a request, and we will never ask for your Google password. For local data, the fastest method is the in-app Erase all progress, clearing app storage or uninstalling. For Google Play Games, Play Billing, Google Play and ad data, the publisher does not receive the individual records and cannot access your Google account; we will direct you to Google&rsquo;s controls (Settings → Privacy → Privacy choices when UMP offers it, Android ad settings, Google ad settings, Google Play Games settings and Google Play order/support) and assist where the law requires.',
      ),
      p(
        'You may use an authorized agent to submit a request on your behalf. We may require written permission signed by you that authorizes the agent to act for you, and we may contact you directly to verify your identity and authorization. For California requests, an authorized agent must be authorized by you and, where the agent is a commercial entity, registered with the California Secretary of State as required by the CCPA; we may deny a request from an agent who cannot provide proof of authorization. If you are in the United States and we decline a request, you may appeal by replying to our response within 30 days or the period stated in our response. We will review the appeal, provide a written explanation and, if the appeal is denied, tell you how to complain to your state Attorney General. This Policy is available in English and Vietnamese; contact us if you need it in an accessible format.',
      ),
    ].join(''),
  },
  {
    id: 'tracking-signals',
    title: 'Cookies, Tracking Technologies and Opt-Out Signals',
    html: [
      p(
        'The Game is an Android app, not a website. It uses no browser cookies, web beacons or tracking pixels. It uses the local files described in this Policy and the Google Play Games, Billing and Mobile Ads SDKs described in this Policy, which may store and access identifiers on your device as described in Google&rsquo;s policies. Android&rsquo;s advertising ID controls are the main device-level opt-out for advertising; in-app privacy choices are available through Settings → Privacy → Privacy choices when Google UMP offers them.',
      ),
      p(
        'This Policy page is hosted on tinkerfern.work. Visits to the website are governed by the <a href="/privacy">TinkerFern website privacy policy</a>: the site sets no tracking or advertising cookies, stores only local preferences (theme, favorite and recent tool IDs) in localStorage, and on the production domain uses cookieless Vercel Web Analytics for aggregate page views and allowlisted events. The website excludes visitors sending Do Not Track or Global Privacy Control signals from analytics as described in that policy. Those browser signals do not automatically change in-app ad consent; use the UMP privacy choices or Android/Google controls for the Game.',
      ),
    ].join(''),
  },
  {
    id: 'automated-decisions',
    title: 'Automated Decision-Making and Profiling',
    html: [
      p(
        'The publisher does not use your personal data for automated decision-making that produces legal or similarly significant effects, and does not carry out profiling about you. Game mechanics, save rules, ad frequency limits and local counters are deterministic rules applied locally on your device; they are not decisions about your personal characteristics.',
      ),
      p(
        'Google may use data for ad delivery, measurement and fraud prevention, including interest-based advertising where consent and choices permit. That processing is described in Google&rsquo;s policies; you can control it through the UMP form, <strong>Settings → Privacy → Privacy choices</strong> when offered, Android ad settings and Google ad settings.',
      ),
    ].join(''),
  },
  {
    id: 'changes',
    title: 'Changes to This Privacy Policy',
    html: [
      p(
        'We may update this Privacy Policy to reflect changes to the Game, its Google integrations, legal requirements or the publisher&rsquo;s practices. The updated Policy will be posted on this page with a new version number, effective date and last-updated date, and the hosted policy link in the Game and the Google Play listing will be updated before or when the change takes effect. If we make material changes, we will provide notice as required by law and, where a change relies on consent, ask for consent again before the change takes effect.',
      ),
      p(
        'The Game has no publisher account system or mailing list, so we cannot send individual Policy-change emails. Please review this page periodically. If you do not agree with an updated Policy, you can stop using the Game, erase your progress, clear local data and uninstall the Game, and use Google&rsquo;s controls for Google-held data.',
      ),
    ].join(''),
  },
  {
    id: 'complaints',
    title: 'Complaints and Regulatory Authorities',
    html: [
      p(
        'Please contact us first so we can try to resolve your concern. You also have the right to complain to a data protection or privacy authority, including: your local EEA data protection authority; the UK Information Commissioner&rsquo;s Office (ICO); the Swiss Federal Data Protection and Information Commissioner (FDPIC); the California Privacy Protection Agency or California Attorney General or another state Attorney General; the competent Vietnamese data protection authority; the Brazilian National Data Protection Authority (ANPD); the Office of the Privacy Commissioner of Canada or the Commission d&rsquo;accès à l&rsquo;information du Québec; the Office of the Australian Information Commissioner (OAIC); the Japanese Personal Information Protection Commission (PPC); and the Korean Personal Information Protection Commission (PIPC).',
      ),
      p(
        'This Policy is not a contract and does not limit any mandatory rights you have under applicable law. It is governed by the laws that apply to the publisher and, where mandatory, the laws of your place of residence.',
      ),
    ].join(''),
  },
  {
    id: 'document-status',
    title: 'Version, Effective Date and Language',
    html: [
      p(
        '<strong>Version 1.0</strong>, effective and last updated December 30, 2026. This is the Policy for Civimorph: Merge &amp; Evolve version 2.0.0 for Android and supersedes any earlier version of this Policy for the Game. It describes the production Google Play integrations and local data practices in the current release configuration. Before enabling any new service, SDK, payment feature, advertising network or data-processing feature, we will update this Policy and our Google Play Data safety declaration and, where required, obtain consent.',
      ),
      p(
        'This Policy is published at <a href="https://www.tinkerfern.work/privacy/civimorph">www.tinkerfern.work/privacy/civimorph</a> (English) and <a href="https://www.tinkerfern.work/vi/privacy/civimorph">www.tinkerfern.work/vi/privacy/civimorph</a> (Vietnamese). The in-game Privacy policy page includes a button to open this hosted Policy. The English and Vietnamese versions are intended to be equivalent and are updated together. If there is an inconsistency and applicable law permits, the English version prevails.',
      ),
      p(`For privacy questions or requests, contact ${mail} or use the ${contactPage}.`),
    ].join(''),
  },
];
