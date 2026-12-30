# Civimorph Privacy Policy — Final (English and Vietnamese)

- **Game:** Civimorph: Merge & Evolve (Android version 2.0.0)
- **Publisher:** XingZhuang (TinkerFern brand)
- **Policy version:** 1.0
- **Effective date / last updated:** December 30, 2026
- **Published URLs:** https://www.tinkerfern.work/privacy/civimorph (English) · https://www.tinkerfern.work/vi/privacy/civimorph (Vietnamese)
- **Privacy and support contact:** qingxun5201314@gmail.com
- **Scope of this final policy:** describes the current implementation (local-only game data; Google Play distribution platform; support email). Google Play Games Services, Google Play Billing, Google AdMob and Google UMP are **not enabled** in this version.
- **Source of truth:** the published policy pages in the TinkerFern website repository (`src/data/civimorph-privacy-en.ts`, `src/data/civimorph-privacy-vi.ts`, `src/components/legal/CivimorphPolicyLayout.astro`). This Markdown file is generated from the same built content and is kept byte-aligned with the website.

---

## English

<a id="en-introduction"></a>

### 1. Introduction and Scope

This Privacy Policy explains how personal data is handled when you use **Civimorph: Merge & Evolve** ("Civimorph", "the Game", "we", "us" or "our"), an Android game published by XingZhuang under the TinkerFern brand. It also explains how we handle information you send to us when you contact support.

Policy version 1.0 is effective from December 30, 2026 and applies to Civimorph version 2.0.0 for Android, including the production Google Play integrations described in this Policy: optional Google Play Games Services sign-in, saved games and achievements; Google Play Billing for the one-time Pro purchase; and Google Mobile Ads (AdMob) with Google User Messaging Platform (UMP) consent for the free version. The publisher does not operate a server, game account system or analytics/crash-reporting SDK.

This Policy does not cover visits to the TinkerFern website as a whole, other TinkerFern applications, or third-party websites and services. Website visits are governed by the [TinkerFern website privacy policy](https://www.tinkerfern.work/privacy). Google Play and other Google services you use are governed by Google’s own terms and privacy policies.

<a id="en-publisher"></a>

### 2. Publisher, Controller and Contact

Civimorph is published by **XingZhuang**, which operates the TinkerFern brand and website ([www.tinkerfern.work](https://www.tinkerfern.work/)). For the processing described in this Policy that we direct (principally the Game, local data and support communications), the publisher is the controller. Google processes data for its own services as described in Google’s policies; where Google acts as a processor or independent controller, its role is governed by its terms.

| Item | Details |
| --- | --- |
| Application | Civimorph: Merge & Evolve for Android, version 2.0.0 |
| Publisher / controller | XingZhuang (TinkerFern brand) |
| Website | [www.tinkerfern.work](https://www.tinkerfern.work/) |
| Privacy and support contact | [qingxun5201314@gmail.com](mailto:qingxun5201314@gmail.com) or the [TinkerFern contact page](https://www.tinkerfern.work/contact) |
| Policy version and effective date | Version 1.0 — December 30, 2026 |

The Game does not operate its own account system, so we cannot identify you from a player name or in-game profile. If you contact us by email, we use the email address you write from.

<a id="en-summary"></a>

### 3. Summary of Key Practices

- **Local game data.** Progress, settings, local achievements, weekly/daily counters, random local identifiers, local unlock state and backups are stored in the app’s private storage on your device.
- **Optional Google Play Games.** If you sign in, your saved game and achievements are stored in your Google Play Games account. You can play without signing in; the Game does not request your player name, avatar, email or friends list.
- **Google Play Billing.** Google Play processes the one-time Pro purchase. The Game stores only a local Pro flag and never receives your payment card or bank details.
- **Ads.** Free players may see Google AdMob rewarded and interstitial ads; the Google Mobile Ads SDK may collect and share device/advertising identifiers, IP address (approximate location), app/ad interactions and diagnostics as described by Google. Google UMP manages consent and privacy choices. Pro disables ads.
- **No publisher server or account.** The Game has no sign-up, login, publisher-run backend, database, chat, leaderboard or user profile. The publisher does not receive your save data or advertising data.
- **No publisher analytics or crash SDK.** The Game contains no Firebase Analytics, Crashlytics, Sentry, attribution or other developer telemetry SDK.
- **Google Play platform.** Google Play processes app distribution, store account data, reviews and platform diagnostics under Google’s own policies.
- **Your choices.** Use Settings → Privacy → Privacy choices to change ad consent choices when Google UMP offers them, open the full policy online from Settings, erase progress or clear local data, and contact us for privacy requests.
- **Children.** The Game is a general-audience strategy game and is not directed to children under 13. It does not include an age-verification screen and does not claim Google Play Families compliance.

<a id="en-application"></a>

### 4. Application Covered and Current Configuration

| Item | Details |
| --- | --- |
| Game name | Civimorph: Merge & Evolve |
| Version covered | Android version 2.0.0 |
| Distribution | Google Play (Android) |
| Policy version | 1.0, effective December 30, 2026 |
| Google services | Optional Google Play Games Services (sign-in, saved games, achievements); Google Play Billing (one-time Pro purchase); Google AdMob with Google UMP (free-version rewarded and interstitial ads). No banner ads. |
| Publisher server / accounts | None. The publisher has no server, account system, database or analytics/crash SDK. |
| In-app privacy controls | Settings → Privacy includes Privacy choices (UMP), Privacy policy (summary plus a button to open this hosted Policy) and Contact support (email address and email button). Settings → Erase all progress starts over and asks Google Play to delete the cloud save when signed in. |

Our Google Play Data safety declaration will be kept consistent with this Policy and the release build: the publisher does not collect or receive data from the Game itself; Google Play, Google Play Games, Google Play Billing and Google Mobile Ads process data as described in this Policy. If a future version adds another SDK, account feature or data practice, we will update this Policy and the Data safety declaration before the change takes effect.

<a id="en-local-data"></a>

### 5. Data Stored Locally on Your Device

The Game stores the following categories of data in its private app storage (`user://` in the Godot engine, which maps to app-private storage on Android). Other apps cannot read this storage and we cannot access it remotely.

| Category | What it includes | Purpose |
| --- | --- | --- |
| Game progress | Civilization age, resources, buildings, cities, wonders, laws, relics, inventions, universe count, statistics and play time. | Save and restore your game on your device and, if you sign in, in your Play Games saved-game snapshot. |
| Save metadata and local identifiers | A random save identifier, a random local device identifier, save timestamps, total play seconds, age, turn count, universe count and progress value. | Manage local saves, cloud sync/conflict decisions and backups. |
| Settings and local state | Music, sound effects, haptics, reduced motion, high-contrast panels, battery saver, language, tutorial step, seen-log, local achievement cache, daily boost and ad counters, last full-screen ad timestamp and last sync time. | Remember your preferences, continue the tutorial, display achievements, enforce ad/boost limits and schedule cloud sync. |
| Local Pro entitlement cache | A true/false value recording that the Pro purchase was last reported as owned by Google Play. | Keep Pro available offline across launches. Google Play purchase state remains the source of truth when online. |
| Local backup and conflict files | The previous save (`save.dat.bak`) and conflict/recovery backups in `conflict/`. | Recover from interrupted saves and preserve the discarded copy when a local/cloud save conflict is resolved or a cloud save cannot be read. |

The files used are `save.dat`, `save.dat.bak`, `local.cfg`, `entitlement.cfg` and files in `conflict/` (a desktop development mock may use a local fake-cloud file, which is not used in the Android production build). Android backup is disabled for the Game (`allowBackup=false`), so the app does not include these files in Android cloud backup. Clearing app storage or uninstalling removes them as described in the deletion section.

<a id="en-save-data"></a>

### 6. Save Data, Local Identifiers and Backups

The save file uses the `NSV2` format: a 4-byte identifier, a 32-byte SHA-256 integrity value and gzip-compressed JSON. The maximum decompressed size accepted is 1 MiB. The SHA-256 value detects accidental corruption; it is not encryption and is not an anti-tamper or security feature.

- The save file contains the game state and metadata listed in the previous section. It does not contain your name, email address, phone number, contacts, photos, precise location, advertising ID or any hardware identifier.
- The random local device identifier is generated from 8 random bytes (16 hexadecimal characters) on first run and stored in `local.cfg`. It is not derived from your Google account, Android ID, IMEI, MAC address or advertising ID. It is used to distinguish devices for save/conflict handling and is included in the save metadata that may be uploaded to your Play Games snapshot if you sign in.
- A previous save is kept as `save.dat.bak` when a new save replaces it. When a local/cloud conflict is resolved or a cloud save cannot be read, the Game may write a backup copy to `conflict/`. Conflict backups are pruned only when a new backup is written and the older file is more than 30 days old; otherwise they remain until app storage is cleared or the Game is uninstalled. Erase all progress does not delete existing conflict backups.

<a id="en-purposes-legal-bases"></a>

### 7. Purposes and Legal Bases for Processing

We use data for the purposes below. Where the GDPR, UK GDPR or Swiss FADP applies, we rely on the stated legal bases for the processing we direct. Google describes the legal bases for its own processing in its privacy policy and terms.

| Processing | Purpose | Legal basis |
| --- | --- | --- |
| Local game data on your device | Provide the Game, remember settings and keep progress on your device. | Performance of a contract or steps at your request before using the Game (Art. 6(1)(b) GDPR); legitimate interests in reliable operation where applicable. |
| Optional Play Games sign-in, saved games and achievements | Back up and sync your progress and unlock achievements in your Google Play Games account when you choose to use that feature. | Steps at your request / performance of a contract (Art. 6(1)(b) GDPR) or consent where required. Google processes account authentication under its own terms. |
| Google Play Billing Pro purchase and local entitlement cache | Process and restore your one-time Pro purchase and keep Pro available offline. | Performance of a contract (Art. 6(1)(b) GDPR); legal obligation where applicable. Google Play processes payments and order records under its own terms. |
| Advertising, consent and ad-related identifiers | Show rewarded and interstitial ads to free players, measure ads, prevent fraud and respect consent choices. | Consent (Art. 6(1)(a) GDPR and ePrivacy/UK PECR where required) collected through Google UMP; legitimate interests in funding a free game and preventing fraud/abuse where consent is not required; Google relies on its own bases for its processing. |
| Support correspondence | Respond to questions, bug reports, privacy requests and related follow-up; protect legal rights. | Legitimate interests in supporting users and operating our business (Art. 6(1)(f) GDPR), steps at your request (Art. 6(1)(b) GDPR) or consent where you choose to provide optional information; legal obligation where applicable. |
| Legal and compliance obligations | Comply with tax, accounting, consumer, privacy and other legal requirements, and establish or defend legal claims. | Legal obligation (Art. 6(1)(c) GDPR) or legitimate interests (Art. 6(1)(f) GDPR). |

- We do not intend to process special category data and ask that you do not send it to us.
- We do not use your data for automated decision-making that produces legal or similarly significant effects, and we do not carry out profiling by the publisher.
- Where processing relies on consent, you may withdraw it at any time without affecting processing that occurred before withdrawal. For advertising consent, use Settings → Privacy → Privacy choices when offered or the Android/Google controls described in this Policy. Where processing relies on legitimate interests, you may object by contacting us; we will stop unless we have compelling legitimate grounds or a legal requirement.

<a id="en-play-games"></a>

### 8. Google Play Games Services

Signing in to Google Play Games Services is optional. You can play without signing in; in that case no saved-game snapshot or achievement is sent to Google. When you sign in (for example from Settings → Google Play save), the production build uses Google Play Games Services for saved games and achievements.

- **Account authentication:** Google handles Play Games sign-in and authentication under the [Google Privacy Policy](https://policies.google.com/privacy). The Game reads whether you are signed in and does not request or store your player name, player ID, avatar, email address or friends list. The Game does not call leaderboard, events or player-profile APIs.
- **Saved games:** the saved-game snapshot is named `nightside_main`. Its description shows a progress value in the format `K x.xx`; its play-time/progress values are derived from your total play seconds. The snapshot content is the same `NSV2` save file described in the save-data section, including its random save and device identifiers.
- **Achievements:** the Game defines 20 logical achievements (for example `ach_fire`, `ach_smart`, `ach_type6` and `ach_legacy`) mapped to Google Play Games achievement IDs. Unlocks are sent to Play Games when you are signed in and are retried after sign-in; a local cache in `local.cfg` drives the in-game achievement display. Play Games may show achievements and profile details to others according to your Play Games settings.
- **Sync and conflicts:** while signed in, the Game syncs with your saved-game snapshot after sign-in, when the app is paused/resumed, and periodically while playing (about every five minutes). If a local save and a cloud snapshot contain independent progress, the Game shows a conflict screen and asks you to keep the local save or the cloud save; the discarded copy is saved locally as a backup. If a cloud snapshot cannot be decoded, the Game does not overwrite it, keeps a local backup and tries again later. Google Play Games may itself resolve some snapshot conflicts using the plugin’s play-time/progress rules.
- **Sign-out:** you can play without Play Games or disconnect it through Google Play Games / your Google Account settings or by clearing the Game’s data or uninstalling. While signed out, cloud features stop working and local play continues.

<a id="en-billing"></a>

### 9. Google Play Billing and Pro Purchase

The one-time Pro purchase is processed by Google Play Billing under the product identifier `nightside_pro` (the internal product ID; the product is displayed as Pro). The product is non-consumable and is never consumed. The Game queries product details and existing purchases, starts the Google Play purchase flow when you choose to buy, acknowledges purchases, and checks purchases again on connection and when the app returns to the foreground so Pro can be restored. Prices shown on Android come from Google Play.

- The Game never receives or stores your payment card, bank account or billing address. Google Play handles payment processing.
- The purchase token returned by Google Play is passed to Google for acknowledgement and is not stored by the Game. The Game stores only the resulting true/false Pro flag in `entitlement.cfg`.
- If a successful purchase query shows that the product is no longer owned (for example after a refund or revocation), the Game clears the local Pro flag. If the query fails because of a connection problem, the local flag is preserved. Refund requests are handled by Google Play and the publisher under Google Play policies.
- Google Play keeps order and purchase records under its own policies and legal obligations. The publisher may see order information in Play Console (such as order ID, purchase time, product, buyer email or region and refund status) for support, refunds and accounting.
- Erase all progress does not remove Pro; the Game keeps the Pro flag and Google Play remains the source of truth for the purchase.

<a id="en-admob"></a>

### 10. Advertising and Google AdMob

The free version of the Game displays ads through the Google Mobile Ads SDK (AdMob) with Google UMP consent management. Ads are disabled for Pro users and are not shown while Pro is active. For a non-Pro player, the Game starts the advertising/consent flow at app startup; if you buy Pro during a session in which ads have already started, the Game stops loading and showing ads immediately, but the Google Mobile Ads SDK may already have been initialized earlier in that session. If you own Pro at launch, the Game does not start the advertising SDK.

Google’s advertising SDK may collect and share the categories of data described in Google’s [Google AdMob Play data disclosure](https://developers.google.com/admob/android/privacy/play-data-disclosure) and [Google Privacy Policy](https://policies.google.com/privacy), which may include IP address (from which approximate location can be derived), app interactions and ad interactions, diagnostic information, device or advertising identifiers such as the Android advertising ID (AAID), and app set ID. Google uses this data for advertising, analytics, fraud prevention and abuse prevention, as further described in Google’s policies. The publisher does not receive this data directly and sees only aggregated reports in AdMob.

- The production configuration sets the maximum ad content rating to PG. No banner ads are used.
- Optional rewarded ads: `away_double` is offered once per welcome-back dialog to double the away reward; `boost` is offered in the boost dialog and is limited to 6 boosts per local calendar day. Rewards are granted only when Google reports the ad was completed and earned; closing early, no-fill or ad failure grants nothing and does not consume the offer.
- Interstitial ads: shown only after closing a draft (civic choice) dialog or after closing the rule dialog for a newly reached age. They require the tutorial to be finished and the first era to be complete, at least 20 minutes of total play time, at least 10 minutes since any previous full-screen ad (rewarded or interstitial), and no more than 4 interstitials per local calendar day. They are skipped when an active crisis has two or fewer turns remaining, at app launch, around the Pro gate/era transition, and whenever Pro is active.
- While a full-screen or rewarded ad is open, gameplay pauses and does not count as away time. Limits use the device’s local date and the Game’s local counters; clearing app data or changing the device date can reset or alter local counters.

<a id="en-ump"></a>

### 11. Google UMP and Consent Choices

Before initializing the Google Mobile Ads SDK, the production build runs Google’s User Messaging Platform (UMP) `update_consent_info` flow. If Google reports that consent is required for your region, the Game loads and displays the UMP consent form. The Mobile Ads SDK is initialized only when the resulting consent status is `NOT_REQUIRED` or `OBTAINED`. If the status remains `REQUIRED` or is unknown — for example, the form failed to load, was closed without a choice, or the network is unavailable — the SDK is not initialized and no ads are loaded for that session. The Game remains playable without ads.

- When you submit choices in the UMP form, including choosing not to consent to certain uses, Google applies your choices when serving ads (for example, limited or non-personalized ads where applicable under Google’s policies). Where Google reports that a privacy options entry is required, use **Settings → Privacy → Privacy choices** to open the UMP privacy options form and review or change your choices. Where Google reports that no privacy choices need changing on your device, the Game displays a short message saying so instead of opening a form; if the form is unavailable, it shows a message and you can use the Google/Android controls described below.
- Settings → Privacy → Privacy policy opens an in-game summary and a button to open this hosted Policy at `www.tinkerfern.work/privacy/civimorph` (the URL is shown on the page). Opening or reading the Privacy Policy is not a consent form and does not change your ad choices.
- You can also control advertising through your device and Google account: open Android Settings → Privacy → Ads (wording varies by Android version and manufacturer) to delete or reset your advertising ID and opt out of ads personalization; manage ad personalization in Google’s ad settings (for example My Ad Center or Google Ads Settings); or buy Pro to disable ads in the Game.
- Google Play Data safety and Google UMP messages for the EEA, UK, Switzerland and supported US states must be configured and verified by the publisher before release; where a UMP form is not required in your region, the Game will not show one.

<a id="en-google-play-store"></a>

### 12. Google Play Store Platform

Civimorph is distributed through Google Play. Google Play is an independent Google platform: it processes app installation and updates, your Google Play account information, reviews and ratings, pre-launch reports and Android vitals (crash and performance diagnostics) under the [Google Privacy Policy](https://policies.google.com/privacy) and Google Play terms. That processing is controlled by Google, not by us.

If you publish a review or rating on Google Play, it may be visible publicly and to us. We may see public review text and aggregate store statistics (such as installs, ratings and Android vitals summaries) in Play Console. We do not receive your Google account details, payment details or individual diagnostics from Google Play. Anything you include in a public review is public; please do not include personal or sensitive information in reviews.

Our Google Play Data safety declaration is prepared under the [Google Play Data safety guidance](https://support.google.com/googleplay/android-developer/answer/10787469) and must match the actual app version and this Policy.

<a id="en-no-server"></a>

### 13. No Developer Server, Account System or Tracking SDKs

Civimorph has no publisher-operated account system, login, user profile, chat, leaderboard, cloud database or backend server. The publisher does not receive your game progress, local identifiers or advertising data. The Game does not contain a publisher analytics, crash-reporting or attribution SDK. The third-party SDKs in the Game are the Google Play Games Services, Google Play Billing and Google Mobile Ads/UMP integrations described in this Policy.

Civimorph communicates directly with Google services from your device. If a future update adds a publisher server, another SDK or another data-processing service, we will update this Policy and, where required, provide choices before the change takes effect.

<a id="en-support"></a>

### 14. Support Communications

The in-game Contact support page shows our support email address ([qingxun5201314@gmail.com](mailto:qingxun5201314@gmail.com)) and an email button; it also notes that privacy and personal-data requests can be sent to that address. You can also use the [contact page](https://www.tinkerfern.work/contact). If you email us, we receive your email address, the content of your message, any attachments you choose to send and standard email header information. We use this information only to respond to your question, troubleshoot a reported issue, handle a privacy request or protect our legal rights. We do not use support emails for marketing and do not add you to a mailing list.

- Please do not send passwords, payment card or bank details, government identification numbers, health information or other sensitive personal data by email.
- Our support email is provided through an email service provider, which processes and stores messages to deliver, filter and protect the mailbox on our behalf.
- We keep support correspondence only for as long as necessary to handle your request and for related legal, accounting or claim-record purposes. When that purpose ends, we delete it in the ordinary course, subject to the email provider’s backup cycle.
- You can ask us to delete or correct your support correspondence at any time using the contact details in this Policy. Some correspondence may need to be retained where the law requires it or for a legal claim.

<a id="en-recipients"></a>

### 15. Third-Party Recipients and Service Providers

| Recipient | Data involved | Purpose and privacy information |
| --- | --- | --- |
| Google Play / Google Play Games Services | Google account authentication; saved-game snapshot containing save data and local identifiers; achievement unlocks; Play Games profile information shown under your settings. | Google provides Play Games and stores data in your Google account under the [Google Privacy Policy](https://policies.google.com/privacy). |
| Google Play Billing (Pro purchase) | Product identifier, purchase state, purchase token (passed to Google for acknowledgement), acknowledgement state and order records held by Google Play. | Google Play processes payments and order records under Google Play terms and the [Google Privacy Policy](https://policies.google.com/privacy). The Game stores only a local Pro flag. |
| Google Mobile Ads (AdMob) and Google UMP | IP address (approximate location), advertising ID or app set ID, ad and app interactions, diagnostics, consent choices. | Google and its advertising partners process this as described in the [Google Privacy Policy](https://policies.google.com/privacy), [Google AdMob Play data disclosure](https://developers.google.com/admob/android/privacy/play-data-disclosure) and Google’s UMP consent terms. |
| Google Play store platform | Install and update information, Google Play account data, reviews, ratings, platform diagnostics and Android vitals. | Google processes this independently under the [Google Privacy Policy](https://policies.google.com/privacy) for app distribution and store services. We receive only public reviews and aggregate reports. |
| Email service provider (support mailbox) | Email address, message, attachments and email headers you send to us. | Processes and stores messages to operate our support mailbox. We use it only as described in the support section. |
| Website hosting and infrastructure for www.tinkerfern.work | Technical data and aggregate page views for this Policy page. | Handled under the [TinkerFern website privacy policy](https://www.tinkerfern.work/privacy). |

We do not share data with data brokers, social networks, analytics vendors, crash-reporting vendors or other advertising networks beyond the Google services described in this Policy. We cannot share your local game files with anyone unless you sign in to Play Games (which uploads the snapshot to your Google account) or we receive your support email. We may disclose information if required by law, to protect rights and safety, or in connection with a legal claim, subject to applicable law.

<a id="en-no-sale"></a>

### 16. No Monetary Sale of Personal Data

The publisher does not sell your personal data for money, does not rent or trade personal data, does not buy data about you from data brokers and offers no financial incentive in exchange for personal data. The publisher does not receive your save data, Play Games credentials, payment details or individual advertising data.

Depending on your region, your choices and the ad configuration, the Google Mobile Ads SDK’s disclosure of device or advertising identifiers, IP address and ad or app interactions to Google for interest-based advertising may be considered "sharing" (or a "sale" for other valuable consideration) under US state privacy laws. Where that is the case, you can opt out using **Settings → Privacy → Privacy choices** when Google UMP offers a privacy options form, the Android and Google ad controls described in this Policy, or by contacting us. We do not knowingly sell or share the personal information of children under 16 without required authorization.

<a id="en-transfers"></a>

### 17. International Data Transfers

The publisher does not operate a server and does not transfer your local game data to another country except through Google Play Games when you choose to sign in. Support correspondence may be processed and stored by our email service provider in countries where it or its subprocessors operate; we take reasonable steps to use providers that apply appropriate safeguards.

Google Play Games, Google Play Billing, Google Play, Google Mobile Ads and Google UMP are provided by Google and may process data in the United States and other countries where Google or its subprocessors operate. Google describes its transfer safeguards (which may include the EU–US Data Privacy Framework where applicable, adequacy decisions and Standard Contractual Clauses) in the [Google Privacy Policy](https://policies.google.com/privacy). For EEA, UK and Swiss users, advertising-related transfers outside those regions are covered by the consent choices collected through UMP where consent is the relevant basis. We do not control Google’s independent transfers.

For users in Vietnam, Google’s cross-border processing may involve a transfer of personal data out of Vietnam. See the Vietnam rights section.

<a id="en-retention"></a>

### 18. Data Retention

We keep personal data only as long as needed for the purposes described in this Policy or as required by law. The table summarises retention for each category.

| Data | Where held | Retention |
| --- | --- | --- |
| Game progress, settings, local achievements, local Pro entitlement cache, local identifiers and local counters | Your device (app-private storage) | Until you use Erase all progress, clear the app’s storage or uninstall the Game (some local files are kept on Erase all progress as described in the deletion section). No developer copy is kept. |
| Previous save and conflict backups | Your device (`save.dat.bak`, `conflict/`) | The previous save is replaced on later saves. Conflict backups are pruned when a new backup is written and the older file is more than 30 days old; otherwise until app storage is cleared or the Game is uninstalled. Erase all progress keeps them; clearing storage or uninstalling removes them. |
| Play Games saved-game snapshot and achievements | Your Google account / Google Play Games | Controlled by Google and your Play Games settings. In-app Erase all progress asks Play Games to delete the saved-game snapshot when you are signed in and online; achievements are not reset by the Game. Use Google Play Games controls for remaining data. |
| Google Play purchases and order records | Google Play and Play Console | Retained by Google under its policies and legal obligations. Play Console order information is used by the publisher only for support, refunds and accounting; the Game does not store it. |
| Advertising and diagnostics data handled by Google | Google and its advertising partners | Retained by Google under the [Google Privacy Policy](https://policies.google.com/privacy) and AdMob terms. The publisher receives aggregate reports only. |
| Support correspondence | Support mailbox and email provider | Only as long as needed to handle your request and for related legal, accounting or claim records; then deleted in the ordinary course, subject to provider backup cycles and legal retention obligations. |
| Website data for this Policy page | TinkerFern website infrastructure | Per the [TinkerFern website privacy policy](https://www.tinkerfern.work/privacy). |

<a id="en-deletion"></a>

### 19. Deletion and Your Choices

You can delete data and control privacy through the Game, Android settings, Google controls and our contact address:

- **Erase all progress in the Game:** open the menu → **Settings** → **Erase all progress** and confirm. The confirmation explains that this starts over: it erases progress on this device and asks Google Play to delete the cloud save, while settings, purchases and conflict backups stay. The Game resets play time, tutorial progress, seen-log and the local achievement cache, clears the last synced save identifier, calls Google Play Games to delete the saved-game snapshot (only when you are signed in and online; the request is asynchronous and may not complete offline), and writes a fresh local save. It keeps your settings, local Pro flag, random local device identifier, daily boost/ad counters and existing conflict backups. It does not delete Play Games achievements, Google Play purchase records or Google advertising data.
- **Clear app storage:** Android Settings → Apps → Civimorph → Storage → Clear storage removes the app’s private files, including saves, settings, local Pro flag, identifiers, conflict backups and counters.
- **Uninstall:** uninstalling the Game removes its app-private storage as well. Reinstalling starts with a new local game; Pro can be restored through Google Play when online, and a cloud save is restored if you sign in again.
- **Google Play Games data:** use Google Play Games / your Google Account controls to manage your Play Games profile, achievements and saved games. If an in-app Erase all progress request does not remove the snapshot (for example because you were offline or signed out), delete it in Google Play Games. The publisher cannot access or delete your Google account data directly.
- **Google Play purchases and advertising data:** Google Play order history and refunds are handled through Google Play support / your order history; advertising data is controlled through Android Settings → Privacy → Ads, Google ad settings and the UMP privacy choices described in this Policy. The publisher cannot delete Google-held data on your behalf.
- **Support correspondence:** email us to request access to, correction of or deletion of the support correspondence you sent us. We may verify your request by replying from the email address you used; we retain only what the law requires or allows for legal claims.

<a id="en-security"></a>

### 20. Security and Incident Response

- Local files are stored in Android app-private storage protected by the operating system’s app sandbox. Android backup is disabled for the Game.
- The save file is gzip-compressed with a SHA-256 integrity value for corruption detection. It is not encrypted and has no anti-tamper protection; anyone with access to an unlocked or rooted device may be able to read or modify local files. The local Pro entitlement cache is advisory and is not a security boundary; Google Play is the purchase source of truth.
- The Google Play Games, Google Play Billing and Google Mobile Ads SDKs connect to Google over network connections encrypted in transit (TLS/HTTPS) under Google’s security practices. The publisher has no server to secure and cannot inspect Google’s infrastructure.
- We protect support correspondence with reasonable administrative and technical safeguards, including restricting access to authorised persons and using account security features on our email service.
- No method of storage or transmission is completely secure. If you believe your device or data has been compromised, contact us and your device manufacturer or Google as appropriate.

If we become aware of a personal data breach affecting data we control (for example, our support mailbox), we will investigate, contain the incident, assess the risk and notify affected individuals and/or competent authorities as required by applicable law. The Game does not have publisher user accounts, so we may not be able to identify or contact individual players directly; where notice is required, we may publish information on this page and, if applicable, update our Google Play listing. Google is responsible for incidents affecting its own services and platform.

<a id="en-permissions"></a>

### 21. Permissions, Sensitive Data and Payments

The merged Android manifest includes: network access and network state (`INTERNET`, `ACCESS_NETWORK_STATE`); vibration (`VIBRATE`); Google Play billing (`com.android.vending.BILLING`); advertising ID and Android Privacy Sandbox Advertising Services permissions from the Google Mobile Ads SDK (`android.permission.AD_ID`, `com.google.android.gms.permission.AD_ID`, `ACCESS_ADSERVICES_AD_ID`, `ACCESS_ADSERVICES_ATTRIBUTION`, `ACCESS_ADSERVICES_TOPICS`); wake lock and foreground service permissions from Google Play services libraries (`WAKE_LOCK`, `FOREGROUND_SERVICE`); and an app-internal dynamic-receiver permission. The Game does not request permissions for contacts, camera, microphone, precise or approximate location, storage, phone, SMS or calendar. Vibration is used only for haptic feedback and can be turned off in Settings. Android backup is disabled.

We do not intentionally collect special category or sensitive personal data such as health or biometric data, genetic data, precise location, government identifiers, racial or ethnic origin, political opinions, religious beliefs, trade union membership, sex life or sexual orientation, or criminal records. Please do not send such data to us.

Google Play processes payments; the Game never receives or stores payment cards, bank accounts or billing addresses and stores only a local Pro flag. Google Play may collect purchase and order information under its own terms.

<a id="en-children"></a>

### 22. Children's Privacy and Age Requirements

Civimorph is a general-audience strategy game. It is not directed to children under 13, is not enrolled in the Google Play Families programme and does not include social features or child-directed advertising. The Game does not provide an age-verification screen.

We do not knowingly collect personal information from children under 13. If you are below the age at which you can consent to data processing in your country (for example under 13 in the United States, under 13 to 16 in the EEA or UK depending on the country, or another age set by local law), please use the Game only with your parent or guardian and do not email us without their involvement. If you believe a child has used the Game or sent personal information to us, contact us and we will delete the support correspondence and help you use Google’s controls for Google-held data.

If we later decide to direct the Game to children or a mixed audience, we will first implement the required age screening (such as a neutral age screen), Google Play Families requirements, only self-certified advertising SDK versions for child-directed requests, child-directed ad treatment with no interest-based advertising or remarketing, no collection of advertising IDs from children, verifiable parental consent where required, and an updated Privacy Policy before release. This version does not claim compliance with child-directed advertising or Google Play Families requirements.

<a id="en-rights-eea"></a>

### 23. Your Rights in the EEA, UK and Switzerland

If you are in the EEA, the UK or Switzerland, you have the rights described below under the GDPR, UK GDPR and Data Protection Act 2018 (as amended by the Data (Use and Access) Act 2025, whose data protection provisions are in force from 19 June 2026) and the Swiss Federal Act on Data Protection (FADP):

- right to be informed about the controller, purposes, legal bases, recipients, transfers, retention and your rights;
- right of access to personal data we hold about you and a copy;
- right to rectification of inaccurate or incomplete data;
- right to erasure, restriction of processing and objection to processing based on legitimate interests (including direct marketing, which we do not carry out);
- right to data portability where processing is based on consent or contract and is automated;
- right to withdraw consent at any time, without affecting prior lawful processing (including ad consent through Settings → Privacy → Privacy choices when UMP offers a form or via Android/Google ad controls);
- right not to be subject to a decision based solely on automated processing that produces legal or similarly significant effects;
- right to lodge a complaint with a supervisory authority (your local EEA data protection authority, the UK Information Commissioner’s Office (ICO) or the Swiss Federal Data Protection and Information Commissioner (FDPIC)).

We respond to requests without undue delay and within one month; that period may be extended by two further months for complex or numerous requests, with notice within one month. Requests are generally free unless manifestly unfounded or excessive. Local game data stays on your device and the publisher does not hold it; support correspondence is under our control. For Google Play Games, Google Play Billing, Google Play platform and AdMob data, Google is the entity to contact for data it controls, and we will assist where the law requires. Our legal bases are set out in the purposes and legal bases section.

<a id="en-rights-us"></a>

### 24. Your Rights in the United States

If you are a California resident, the California Consumer Privacy Act as amended by the California Privacy Rights Act (CCPA/CPRA) gives you the right to know and access the categories and specific pieces of personal information we have collected, the right to delete, the right to correct, the right to opt out of the sale or sharing of personal information, the right to limit the use and disclosure of sensitive personal information (we do not intentionally collect sensitive personal information), and the right not to be discriminated against for exercising these rights. You may use an authorized agent as described in the rights procedure section. We aim to respond within 45 days and may extend once by up to 45 additional days with notice.

The categories, sources, purposes and recipients of personal information are described in this Policy. The publisher does not sell personal information for money. Because the Google Mobile Ads SDK may disclose identifiers, IP address and ad or app interactions to Google for interest-based advertising when permitted, this may be treated as "sharing" or a "sale" under California and other state laws. You can opt out through **Settings → Privacy → Privacy choices** when Google UMP offers a privacy options form, through the Android and Google ad controls described in this Policy, or by contacting us. For this website, browser opt-out signals such as Global Privacy Control are handled under the TinkerFern website privacy policy.

Residents of other US states with comprehensive privacy laws (for example Colorado, Connecticut, Virginia, Utah, Texas, Oregon, Montana and other states as they take effect) may have rights to access, correct, delete, obtain a copy, opt out of targeted advertising, sale or profiling, and appeal a denial. We honour applicable rights where we are subject to those laws. We do not knowingly sell or share the personal information of consumers under 16 without required authorization, do not use personal information for financial incentives and do not carry out profiling with legal or similarly significant effects by the publisher.

<a id="en-rights-vietnam"></a>

### 25. Your Rights in Vietnam

Vietnam’s Personal Data Protection Law No. 91/2025/QH15, effective 1 January 2026, and its implementing Decree No. 356/2025/NĐ-CP, effective 1 January 2026 (which replaced Decree No. 13/2023/NĐ-CP), give data subjects rights that include: to be informed about processing; to consent or not consent and to withdraw consent; to access, view and correct personal data; to request provision, deletion, restriction of processing or objection to processing; to complain, denounce, bring a lawsuit or claim damages; and the other rights set out in the law. Children’s personal data and the rights of persons with limited civil capacity are exercised by their legal representative in accordance with the law; where processing of a child’s data would publish or disclose information about the private life or personal secrets of a child aged 7 or older, the law requires the consent of both the child and the legal representative. We do not intend any such processing.

You can exercise your rights by contacting us at [qingxun5201314@gmail.com](mailto:qingxun5201314@gmail.com). For data held by Google Play, Google Play Games or Google Ads, use the Google controls described in this Policy. If you are not satisfied, you may lodge a complaint with the competent Vietnamese data protection authority under the law. We will comply with applicable impact-assessment and cross-border transfer filing requirements within the deadlines set by law. Cross-border processing by Google is described in the international transfers section.

<a id="en-rights-other"></a>

### 26. Your Rights in Other Regions

- **Brazil (LGPD):** you have the rights in Article 18 of Law No. 13.709/2018, including confirmation, access, correction, anonymisation, blocking or elimination of unnecessary data, portability, deletion of data processed with consent, information about sharing and the right to withdraw consent. Legal bases include consent, contract, legitimate interest and legal obligation. Under Article 14, processing children’s personal data requires specific and distinguishable consent from a parent or legal representative, in the child’s best interest; the Game does not intend to collect children’s data. You may complain to the ANPD.
- **Canada:** under PIPEDA you may request access to your personal information, request correction and complain to the Office of the Privacy Commissioner of Canada. In Quebec, the private-sector privacy law as modernised by Law 25 requires parental or tutor consent to collect personal information from a minor under 14 unless clearly for the minor’s benefit; you may contact the Commission d’accès à l’information du Québec.
- **Australia:** the Privacy Act 1988 and Australian Privacy Principles give you rights to access and correct your personal information and to complain to the OAIC. The Privacy (Children’s Online Privacy) Code 2026 was registered on 10 December 2026 and commences on 10 December 2027 (at least 12 months after registration); it applies to online services likely to be accessed by children and young people under 18. We will assess and implement any applicable requirements before the Code commences.
- **Japan:** under the APPI you may request disclosure, correction, suspension of use or cessation of third-party provision, and you may complain to the Personal Information Protection Commission (PPC). PPC guidance generally requires consent from a legal representative for children around 12 to 15 years of age and younger, depending on the data and circumstances.
- **South Korea:** under the PIPA you have rights to access, correct, delete and suspend processing and to withdraw consent, and may complain to the Personal Information Protection Commission (PIPC). Consent from a legal representative is required to process personal data of a child under 14, and cross-border transfer requirements apply.
- **Switzerland:** the FADP rights are described in the EEA, UK and Switzerland section.
- Other countries may grant additional rights; contact us and we will handle your request in accordance with applicable local law.

<a id="en-exercise-rights"></a>

### 27. How to Exercise Your Rights, Authorized Agents and Appeals

Send requests to [qingxun5201314@gmail.com](mailto:qingxun5201314@gmail.com) with the subject "Civimorph Privacy Request". Please tell us:

- the right you want to exercise (for example access, correction, deletion, objection or withdrawal of consent);
- your country or state of residence, so we can apply the right legal procedure;
- the email address you used to contact support and the approximate date or subject of the message, if your request concerns support correspondence;
- whether the request concerns local device data, Play Games cloud data, Play Billing/order data, advertising data or support correspondence.

We may verify a request by asking you to reply from the email address that holds the correspondence or by asking for information needed to locate the records. We will not ask for government identification unless it is strictly necessary to verify a request, and we will never ask for your Google password. For local data, the fastest method is the in-app Erase all progress, clearing app storage or uninstalling. For Google Play Games, Play Billing, Google Play and ad data, the publisher does not receive the individual records and cannot access your Google account; we will direct you to Google’s controls (Settings → Privacy → Privacy choices when UMP offers it, Android ad settings, Google ad settings, Google Play Games settings and Google Play order/support) and assist where the law requires.

You may use an authorized agent to submit a request on your behalf. We may require written permission signed by you that authorizes the agent to act for you, and we may contact you directly to verify your identity and authorization. For California requests, an authorized agent must be authorized by you and, where the agent is a commercial entity, registered with the California Secretary of State as required by the CCPA; we may deny a request from an agent who cannot provide proof of authorization. If you are in the United States and we decline a request, you may appeal by replying to our response within 30 days or the period stated in our response. We will review the appeal, provide a written explanation and, if the appeal is denied, tell you how to complain to your state Attorney General. This Policy is available in English and Vietnamese; contact us if you need it in an accessible format.

<a id="en-tracking-signals"></a>

### 28. Cookies, Tracking Technologies and Opt-Out Signals

The Game is an Android app, not a website. It uses no browser cookies, web beacons or tracking pixels. It uses the local files described in this Policy and the Google Play Games, Billing and Mobile Ads SDKs described in this Policy, which may store and access identifiers on your device as described in Google’s policies. Android’s advertising ID controls are the main device-level opt-out for advertising; in-app privacy choices are available through Settings → Privacy → Privacy choices when Google UMP offers them.

This Policy page is hosted on tinkerfern.work. Visits to the website are governed by the [TinkerFern website privacy policy](https://www.tinkerfern.work/privacy): the site sets no tracking or advertising cookies, stores only local preferences (theme, favorite and recent tool IDs) in localStorage, and on the production domain uses cookieless Vercel Web Analytics for aggregate page views and allowlisted events. The website excludes visitors sending Do Not Track or Global Privacy Control signals from analytics as described in that policy. Those browser signals do not automatically change in-app ad consent; use the UMP privacy choices or Android/Google controls for the Game.

<a id="en-automated-decisions"></a>

### 29. Automated Decision-Making and Profiling

The publisher does not use your personal data for automated decision-making that produces legal or similarly significant effects, and does not carry out profiling about you. Game mechanics, save rules, ad frequency limits and local counters are deterministic rules applied locally on your device; they are not decisions about your personal characteristics.

Google may use data for ad delivery, measurement and fraud prevention, including interest-based advertising where consent and choices permit. That processing is described in Google’s policies; you can control it through the UMP form, **Settings → Privacy → Privacy choices** when offered, Android ad settings and Google ad settings.

<a id="en-changes"></a>

### 30. Changes to This Privacy Policy

We may update this Privacy Policy to reflect changes to the Game, its Google integrations, legal requirements or the publisher’s practices. The updated Policy will be posted on this page with a new version number, effective date and last-updated date, and the hosted policy link in the Game and the Google Play listing will be updated before or when the change takes effect. If we make material changes, we will provide notice as required by law and, where a change relies on consent, ask for consent again before the change takes effect.

The Game has no publisher account system or mailing list, so we cannot send individual Policy-change emails. Please review this page periodically. If you do not agree with an updated Policy, you can stop using the Game, erase your progress, clear local data and uninstall the Game, and use Google’s controls for Google-held data.

<a id="en-complaints"></a>

### 31. Complaints and Regulatory Authorities

Please contact us first so we can try to resolve your concern. You also have the right to complain to a data protection or privacy authority, including: your local EEA data protection authority; the UK Information Commissioner’s Office (ICO); the Swiss Federal Data Protection and Information Commissioner (FDPIC); the California Privacy Protection Agency or California Attorney General or another state Attorney General; the competent Vietnamese data protection authority; the Brazilian National Data Protection Authority (ANPD); the Office of the Privacy Commissioner of Canada or the Commission d’accès à l’information du Québec; the Office of the Australian Information Commissioner (OAIC); the Japanese Personal Information Protection Commission (PPC); and the Korean Personal Information Protection Commission (PIPC).

This Policy is not a contract and does not limit any mandatory rights you have under applicable law. It is governed by the laws that apply to the publisher and, where mandatory, the laws of your place of residence.

<a id="en-document-status"></a>

### 32. Version, Effective Date and Language

**Version 1.0**, effective and last updated December 30, 2026. This is the Policy for Civimorph: Merge & Evolve version 2.0.0 for Android and supersedes any earlier version of this Policy for the Game. It describes the production Google Play integrations and local data practices in the current release configuration. Before enabling any new service, SDK, payment feature, advertising network or data-processing feature, we will update this Policy and our Google Play Data safety declaration and, where required, obtain consent.

This Policy is published at [www.tinkerfern.work/privacy/civimorph](https://www.tinkerfern.work/privacy/civimorph) (English) and [www.tinkerfern.work/vi/privacy/civimorph](https://www.tinkerfern.work/vi/privacy/civimorph) (Vietnamese). The in-game Privacy policy page includes a button to open this hosted Policy. The English and Vietnamese versions are intended to be equivalent and are updated together. If there is an inconsistency and applicable law permits, the English version prevails.

For privacy questions or requests, contact [qingxun5201314@gmail.com](mailto:qingxun5201314@gmail.com) or use the [contact page](https://www.tinkerfern.work/contact).

---

## Tiếng Việt

<a id="vi-introduction"></a>

### 1. Giới thiệu và phạm vi

Chính sách quyền riêng tư này giải thích cách dữ liệu cá nhân được xử lý khi bạn sử dụng **Civimorph: Merge & Evolve** ("Civimorph", "Trò chơi", "chúng tôi"), một trò chơi Android do XingZhuang phát hành dưới thương hiệu TinkerFern. Chính sách cũng giải thích cách chúng tôi xử lý thông tin bạn gửi khi liên hệ hỗ trợ.

Phiên bản Chính sách 1.0 có hiệu lực từ ngày 30 tháng 12 năm 2026 và áp dụng cho Civimorph phiên bản 2.0.0 cho Android, bao gồm các tích hợp Google Play chính thức được mô tả trong Chính sách này: đăng nhập, lưu trò chơi và thành tựu tùy chọn qua Google Play Games Services; Google Play Billing cho giao dịch mua Pro một lần; và Google Mobile Ads (AdMob) cùng sự đồng ý qua Google User Messaging Platform (UMP) cho phiên bản miễn phí. Nhà phát hành không vận hành máy chủ, hệ thống tài khoản trò chơi hay SDK phân tích/báo lỗi.

Chính sách này không điều chỉnh toàn bộ lượt truy cập trang web TinkerFern, các ứng dụng khác của TinkerFern hoặc trang web và dịch vụ của bên thứ ba. Lượt truy cập trang web được điều chỉnh bởi [chính sách quyền riêng tư của trang web TinkerFern](https://www.tinkerfern.work/privacy). Google Play và các dịch vụ Google khác bạn sử dụng được điều chỉnh bởi điều khoản và chính sách quyền riêng tư riêng của Google.

<a id="vi-publisher"></a>

### 2. Nhà phát hành, bên kiểm soát và liên hệ

Civimorph do **XingZhuang** phát hành, đơn vị vận hành thương hiệu và trang web TinkerFern ([www.tinkerfern.work](https://www.tinkerfern.work/)). Đối với hoạt động xử lý do chúng tôi chỉ đạo được mô tả trong Chính sách này (chủ yếu là Trò chơi, dữ liệu cục bộ và liên lạc hỗ trợ), nhà phát hành là bên kiểm soát. Google xử lý dữ liệu cho các dịch vụ của mình theo chính sách của Google; khi Google là bên xử lý hoặc bên kiểm soát độc lập, vai trò của Google được điều chỉnh bởi điều khoản của Google.

| Hạng mục | Chi tiết |
| --- | --- |
| Ứng dụng | Civimorph: Merge & Evolve cho Android, phiên bản 2.0.0 |
| Nhà phát hành / bên kiểm soát | XingZhuang (thương hiệu TinkerFern) |
| Trang web | [www.tinkerfern.work](https://www.tinkerfern.work/) |
| Liên hệ quyền riêng tư và hỗ trợ | [qingxun5201314@gmail.com](mailto:qingxun5201314@gmail.com) hoặc [trang liên hệ TinkerFern](https://www.tinkerfern.work/contact) |
| Phiên bản chính sách và ngày hiệu lực | Phiên bản 1.0 — 30 tháng 12 năm 2026 |

Trò chơi không vận hành hệ thống tài khoản riêng nên chúng tôi không thể nhận dạng bạn từ tên người chơi hoặc hồ sơ trong trò chơi. Nếu bạn liên hệ qua email, chúng tôi sử dụng địa chỉ email bạn gửi.

<a id="vi-summary"></a>

### 3. Tóm tắt các thực tiễn chính

- **Dữ liệu trò chơi cục bộ.** Tiến trình, cài đặt, thành tựu cục bộ, bộ đếm theo ngày, mã nhận dạng cục bộ ngẫu nhiên, trạng thái mở khóa cục bộ và bản sao lưu được lưu trong bộ nhớ riêng của ứng dụng trên thiết bị.
- **Google Play Games tùy chọn.** Nếu bạn đăng nhập, bản lưu và thành tựu được lưu trong tài khoản Google Play Games của bạn. Bạn có thể chơi mà không đăng nhập; Trò chơi không yêu cầu tên người chơi, ảnh đại diện, email hoặc danh sách bạn bè.
- **Google Play Billing.** Google Play xử lý giao dịch mua Pro một lần. Trò chơi chỉ lưu cờ Pro cục bộ và không bao giờ nhận thông tin thẻ hay tài khoản ngân hàng của bạn.
- **Quảng cáo.** Người chơi miễn phí có thể thấy quảng cáo có thưởng và xen kẽ của Google AdMob; SDK Google Mobile Ads có thể thu thập và chia sẻ mã nhận dạng thiết bị/quảng cáo, địa chỉ IP (vị trí gần đúng), tương tác với ứng dụng/quảng cáo và dữ liệu chẩn đoán theo mô tả của Google. Google UMP quản lý sự đồng ý và lựa chọn quyền riêng tư. Pro tắt quảng cáo.
- **Không có máy chủ hay tài khoản của nhà phát hành.** Trò chơi không có đăng ký, đăng nhập, máy chủ nội bộ, cơ sở dữ liệu, trò chuyện, bảng xếp hạng hay hồ sơ người dùng do nhà phát hành vận hành. Nhà phát hành không nhận dữ liệu lưu hay dữ liệu quảng cáo của bạn.
- **Không có SDK phân tích hay báo lỗi của nhà phát hành.** Trò chơi không chứa Firebase Analytics, Crashlytics, Sentry, SDK quy kết hay SDK đo lường nào khác của nhà phát hành.
- **Nền tảng Google Play.** Google Play xử lý việc phân phối ứng dụng, dữ liệu tài khoản cửa hàng, đánh giá và chẩn đoán nền tảng theo chính sách riêng của Google.
- **Lựa chọn của bạn.** Dùng Cài đặt → Quyền riêng tư → Lựa chọn quyền riêng tư để thay đổi lựa chọn đồng ý quảng cáo khi Google UMP cung cấp biểu mẫu, mở toàn bộ chính sách trực tuyến từ Cài đặt, xóa tiến trình hoặc dữ liệu cục bộ, và liên hệ chúng tôi cho yêu cầu quyền riêng tư.
- **Trẻ em.** Trò chơi là trò chơi chiến lược dành cho đối tượng phổ thông, không hướng đến trẻ em dưới 13 tuổi. Trò chơi không có màn hình xác minh độ tuổi và không tuyên bố tuân thủ chương trình Gia đình của Google Play.

<a id="vi-application"></a>

### 4. Ứng dụng được áp dụng và cấu hình hiện tại

| Hạng mục | Chi tiết |
| --- | --- |
| Tên trò chơi | Civimorph: Merge & Evolve |
| Phiên bản áp dụng | Phiên bản Android 2.0.0 |
| Kênh phân phối | Google Play (Android) |
| Phiên bản chính sách | 1.0, hiệu lực ngày 30 tháng 12 năm 2026 |
| Dịch vụ Google | Google Play Games Services tùy chọn (đăng nhập, lưu trò chơi, thành tựu); Google Play Billing (mua Pro một lần); Google AdMob cùng Google UMP (quảng cáo có thưởng và xen kẽ cho bản miễn phí). Không có quảng cáo banner. |
| Máy chủ / tài khoản nhà phát hành | Không có. Nhà phát hành không có máy chủ, hệ thống tài khoản, cơ sở dữ liệu hay SDK phân tích/báo lỗi. |
| Kiểm soát quyền riêng tư trong ứng dụng | Cài đặt → Quyền riêng tư gồm Lựa chọn quyền riêng tư (UMP), Chính sách quyền riêng tư (tóm tắt và nút mở Chính sách trực tuyến) và Liên hệ hỗ trợ (địa chỉ email và nút gửi email). Cài đặt → Xóa toàn bộ tiến trình bắt đầu lại và yêu cầu Google Play xóa bản lưu đám mây khi đã đăng nhập. |

Khai báo An toàn dữ liệu trên Google Play sẽ được giữ nhất quán với Chính sách này và bản phát hành: bản thân Trò chơi không thu thập hoặc nhận dữ liệu cho nhà phát hành; Google Play, Google Play Games, Google Play Billing và Google Mobile Ads xử lý dữ liệu như mô tả trong Chính sách này. Nếu phiên bản sau thêm SDK, tính năng tài khoản hoặc thực tiễn dữ liệu mới, chúng tôi sẽ cập nhật Chính sách này và khai báo An toàn dữ liệu trước khi thay đổi có hiệu lực.

<a id="vi-local-data"></a>

### 5. Dữ liệu được lưu cục bộ trên thiết bị của bạn

Trò chơi lưu các nhóm dữ liệu sau trong bộ nhớ riêng của ứng dụng (`user://` trong Godot, ánh xạ tới bộ nhớ riêng của ứng dụng trên Android). Ứng dụng khác không thể đọc bộ nhớ này và chúng tôi không thể truy cập từ xa.

| Nhóm | Nội dung | Mục đích |
| --- | --- | --- |
| Tiến trình chơi | Thời đại văn minh, tài nguyên, công trình, thành phố, kỳ quan, định luật, di vật, phát minh, số vũ trụ, thống kê và thời gian chơi. | Lưu và khôi phục trò chơi trên thiết bị và, nếu bạn đăng nhập, trong bản lưu Google Play Games. |
| Siêu dữ liệu bản lưu và mã nhận dạng cục bộ | Mã bản lưu ngẫu nhiên, mã thiết bị cục bộ ngẫu nhiên, thời điểm lưu, tổng số giây chơi, thời đại, số lượt, số vũ trụ và giá trị tiến trình. | Quản lý bản lưu, quyết định đồng bộ/xung đột đám mây và bản sao lưu. |
| Cài đặt và trạng thái cục bộ | Nhạc, hiệu ứng âm thanh, rung, giảm chuyển động, bảng tương phản cao, tiết kiệm pin, ngôn ngữ, bước hướng dẫn, nhật ký đã xem, bộ nhớ đệm thành tựu cục bộ, bộ đếm tăng tốc và quảng cáo theo ngày, thời điểm quảng cáo toàn màn hình gần nhất và thời điểm đồng bộ gần nhất. | Ghi nhớ tùy chọn, tiếp tục hướng dẫn, hiển thị thành tựu, áp dụng giới hạn quảng cáo/tăng tốc và lên lịch đồng bộ đám mây. |
| Bộ nhớ đệm quyền lợi Pro cục bộ | Giá trị đúng/sai ghi nhận rằng Google Play báo giao dịch Pro thuộc sở hữu của bạn gần nhất. | Giữ Pro khả dụng khi ngoại tuyến qua các lần mở ứng dụng. Trạng thái giao dịch Google Play vẫn là nguồn xác định khi trực tuyến. |
| Tệp sao lưu và xung đột cục bộ | Bản lưu trước (`save.dat.bak`) và bản sao lưu xung đột/khôi phục trong `conflict/`. | Khôi phục khi lưu bị gián đoạn và giữ bản bị loại bỏ khi giải quyết xung đột bản lưu cục bộ/đám mây hoặc khi không đọc được bản lưu đám mây. |

Các tệp được dùng gồm `save.dat`, `save.dat.bak`, `local.cfg`, `entitlement.cfg` và các tệp trong `conflict/` (bản giả lập phát triển trên máy tính có thể dùng tệp đám mây giả cục bộ, không dùng trong bản phát hành Android chính thức). Sao lưu Android bị tắt cho Trò chơi (`allowBackup=false`), nên ứng dụng không đưa các tệp này vào bản sao lưu đám mây của Android. Xóa bộ nhớ ứng dụng hoặc gỡ cài đặt sẽ xóa chúng theo mục xóa dữ liệu.

<a id="vi-save-data"></a>

### 6. Dữ liệu lưu, mã nhận dạng cục bộ và bản sao lưu

Tệp lưu dùng định dạng `NSV2`: 4 byte nhận dạng, 32 byte giá trị toàn vẹn SHA-256 và JSON nén gzip. Kích thước tối đa sau giải nén được chấp nhận là 1 MiB. Giá trị SHA-256 phát hiện hỏng dữ liệu ngoài ý muốn; đây không phải mã hóa và không phải tính năng chống giả mạo hay bảo mật.

- Tệp lưu chứa trạng thái trò chơi và siêu dữ liệu nêu ở mục trước. Tệp không chứa tên, địa chỉ email, số điện thoại, danh bạ, ảnh, vị trí chính xác, mã quảng cáo hay mã phần cứng.
- Mã thiết bị cục bộ ngẫu nhiên được tạo từ 8 byte ngẫu nhiên (16 ký tự thập lục phân) ở lần chạy đầu và lưu trong `local.cfg`. Mã không bắt nguồn từ tài khoản Google, Android ID, IMEI, địa chỉ MAC hay mã quảng cáo. Mã dùng để phân biệt thiết bị khi xử lý bản lưu/xung đột và được đưa vào siêu dữ liệu bản lưu có thể được tải lên bản lưu Google Play Games nếu bạn đăng nhập.
- Bản lưu trước được giữ làm `save.dat.bak` khi bản lưu mới thay thế. Khi giải quyết xung đột cục bộ/đám mây hoặc không đọc được bản lưu đám mây, Trò chơi có thể ghi bản sao lưu vào `conflict/`. Bản sao lưu xung đột chỉ được dọn khi bản sao lưu mới được ghi và tệp cũ hơn 30 ngày; nếu không, chúng tồn tại đến khi xóa bộ nhớ ứng dụng hoặc gỡ cài đặt. Xóa toàn bộ tiến trình không xóa các bản sao lưu xung đột hiện có.

<a id="vi-purposes-legal-bases"></a>

### 7. Mục đích và cơ sở pháp lý cho việc xử lý

Chúng tôi sử dụng dữ liệu cho các mục đích dưới đây. Khi GDPR, UK GDPR hoặc FADP của Thụy Sĩ áp dụng, chúng tôi dựa vào cơ sở pháp lý được nêu cho hoạt động xử lý do chúng tôi chỉ đạo. Google mô tả cơ sở pháp lý cho hoạt động xử lý của mình trong chính sách và điều khoản của Google.

| Hoạt động xử lý | Mục đích | Cơ sở pháp lý |
| --- | --- | --- |
| Dữ liệu trò chơi cục bộ trên thiết bị | Cung cấp Trò chơi, ghi nhớ cài đặt và giữ tiến trình trên thiết bị. | Thực hiện hợp đồng hoặc các bước theo yêu cầu của bạn trước khi dùng Trò chơi (Điều 6(1)(b) GDPR); lợi ích hợp pháp trong vận hành ổn định khi áp dụng. |
| Đăng nhập, lưu trò chơi và thành tựu Google Play Games tùy chọn | Sao lưu và đồng bộ tiến trình, mở khóa thành tựu trong tài khoản Google Play Games khi bạn chọn dùng. | Các bước theo yêu cầu / thực hiện hợp đồng (Điều 6(1)(b) GDPR) hoặc sự đồng ý khi cần. Google xử lý xác thực tài khoản theo điều khoản của Google. |
| Mua Pro qua Google Play Billing và bộ nhớ đệm quyền lợi cục bộ | Xử lý và khôi phục giao dịch mua Pro một lần, giữ Pro khả dụng khi ngoại tuyến. | Thực hiện hợp đồng (Điều 6(1)(b) GDPR); nghĩa vụ pháp lý khi áp dụng. Google Play xử lý thanh toán và hồ sơ đơn hàng theo điều khoản của Google. |
| Quảng cáo, sự đồng ý và mã nhận dạng liên quan quảng cáo | Hiển thị quảng cáo có thưởng và xen kẽ cho người chơi miễn phí, đo lường quảng cáo, phòng chống gian lận và tôn trọng lựa chọn đồng ý. | Sự đồng ý (Điều 6(1)(a) GDPR và ePrivacy/PECR Vương quốc Anh khi cần) thu thập qua Google UMP; lợi ích hợp pháp trong việc duy trì trò chơi miễn phí và phòng chống gian lận/lạm dụng khi không cần sự đồng ý; Google dựa vào cơ sở riêng của mình cho hoạt động xử lý của Google. |
| Thư từ hỗ trợ | Trả lời câu hỏi, báo lỗi, yêu cầu quyền riêng tư và theo dõi liên quan; bảo vệ quyền hợp pháp. | Lợi ích hợp pháp trong việc hỗ trợ người dùng và vận hành hoạt động (Điều 6(1)(f) GDPR), các bước theo yêu cầu (Điều 6(1)(b) GDPR) hoặc sự đồng ý khi bạn cung cấp thông tin tùy chọn; nghĩa vụ pháp lý khi áp dụng. |
| Nghĩa vụ pháp lý và tuân thủ | Tuân thủ yêu cầu về thuế, kế toán, tiêu dùng, quyền riêng tư và pháp luật khác; xác lập hoặc bảo vệ khiếu nại pháp lý. | Nghĩa vụ pháp lý (Điều 6(1)(c) GDPR) hoặc lợi ích hợp pháp (Điều 6(1)(f) GDPR). |

- Chúng tôi không dự định xử lý dữ liệu thuộc loại đặc biệt và đề nghị bạn không gửi các dữ liệu đó cho chúng tôi.
- Chúng tôi không dùng dữ liệu của bạn cho quyết định tự động tạo ra hậu quả pháp lý hoặc tương tự đáng kể và nhà phát hành không tạo hồ sơ về bạn.
- Khi việc xử lý dựa trên sự đồng ý, bạn có thể rút lại bất cứ lúc nào mà không ảnh hưởng đến hoạt động xử lý đã diễn ra trước đó. Đối với sự đồng ý quảng cáo, hãy dùng Cài đặt → Quyền riêng tư → Lựa chọn quyền riêng tư khi được cung cấp hoặc điều khiển Android/Google tại Chính sách này. Khi việc xử lý dựa trên lợi ích hợp pháp, bạn có thể phản đối bằng cách liên hệ chúng tôi; chúng tôi sẽ dừng lại trừ khi có lý do hợp pháp thuyết phục hoặc nghĩa vụ pháp lý.

<a id="vi-play-games"></a>

### 8. Dịch vụ Google Play Games

Đăng nhập Google Play Games Services là tùy chọn. Bạn có thể chơi mà không đăng nhập; khi đó không có bản lưu hay thành tựu nào được gửi đến Google. Khi bạn đăng nhập (ví dụ từ Cài đặt → Lưu trên Google Play), bản phát hành chính thức dùng Google Play Games Services cho bản lưu trò chơi và thành tựu.

- **Xác thực tài khoản:** Google xử lý đăng nhập và xác thực Play Games theo [Chính sách quyền riêng tư của Google](https://policies.google.com/privacy). Trò chơi đọc trạng thái đã đăng nhập hay chưa và không yêu cầu hoặc lưu tên người chơi, mã người chơi, ảnh đại diện, địa chỉ email hay danh sách bạn bè. Trò chơi không gọi API bảng xếp hạng, sự kiện hay hồ sơ người chơi.
- **Bản lưu trò chơi:** bản lưu có tên `nightside_main`. Phần mô tả hiển thị giá trị tiến trình theo định dạng `K x.xx`; giá trị thời gian chơi/tiến trình dựa trên tổng số giây chơi. Nội dung bản lưu chính là tệp `NSV2` mô tả tại mục dữ liệu lưu, bao gồm mã bản lưu và mã thiết bị ngẫu nhiên.
- **Thành tựu:** Trò chơi định nghĩa 20 thành tựu logic (ví dụ `ach_fire`, `ach_smart`, `ach_type6` và `ach_legacy`) được ánh xạ tới mã thành tựu Google Play Games. Thành tựu được gửi đến Play Games khi bạn đăng nhập và được thử lại sau khi đăng nhập; bộ nhớ đệm cục bộ trong `local.cfg` điều khiển màn hình thành tựu trong trò chơi. Play Games có thể hiển thị thành tựu và thông tin hồ sơ với người khác tùy theo cài đặt Play Games của bạn.
- **Đồng bộ và xung đột:** khi đã đăng nhập, Trò chơi đồng bộ với bản lưu trò chơi sau khi đăng nhập, khi ứng dụng tạm dừng/tiếp tục và định kỳ trong lúc chơi (khoảng mỗi 5 phút). Nếu bản lưu cục bộ và bản lưu đám mây chứa tiến trình độc lập, Trò chơi hiển thị màn hình xung đột và hỏi bạn giữ bản lưu cục bộ hay bản lưu đám mây; bản bị loại bỏ được lưu cục bộ làm bản sao lưu. Nếu không thể giải mã bản lưu đám mây, Trò chơi không ghi đè lên bản đó, lưu bản sao lưu cục bộ và thử lại sau. Bản thân Google Play Games có thể tự giải quyết một số xung đột bản lưu theo quy tắc thời gian chơi/tiến trình của plugin.
- **Đăng xuất:** bạn có thể chơi không cần Play Games hoặc ngắt kết nối qua ứng dụng/cài đặt Google Play Games, tài khoản Google, hoặc bằng cách xóa dữ liệu Trò chơi hay gỡ cài đặt. Khi đăng xuất, tính năng đám mây ngừng hoạt động và chơi cục bộ vẫn tiếp tục.

<a id="vi-billing"></a>

### 9. Google Play Billing và giao dịch mua Pro

Giao dịch mua Pro một lần được Google Play Billing xử lý với mã sản phẩm `nightside_pro` (mã sản phẩm nội bộ; sản phẩm hiển thị là Pro). Sản phẩm không tiêu hao và không bao giờ bị tiêu hao. Trò chơi truy vấn thông tin sản phẩm và giao dịch hiện có, bắt đầu quy trình mua của Google Play khi bạn chọn mua, xác nhận giao dịch và kiểm tra lại giao dịch khi kết nối và khi ứng dụng trở lại nền trước để có thể khôi phục Pro. Giá hiển thị trên Android do Google Play cung cấp.

- Trò chơi không bao giờ nhận hoặc lưu thẻ thanh toán, tài khoản ngân hàng hay địa chỉ thanh toán của bạn. Google Play xử lý thanh toán.
- Mã token giao dịch do Google Play trả về được chuyển cho Google để xác nhận và không được Trò chơi lưu lại. Trò chơi chỉ lưu cờ Pro đúng/sai trong `entitlement.cfg`.
- Nếu truy vấn giao dịch thành công cho thấy sản phẩm không còn thuộc sở hữu của bạn (ví dụ sau khi hoàn tiền hoặc thu hồi), Trò chơi xóa cờ Pro cục bộ. Nếu truy vấn lỗi vì sự cố kết nối, cờ cục bộ được giữ nguyên. Yêu cầu hoàn tiền do Google Play và nhà phát hành xử lý theo chính sách của Google Play.
- Google Play lưu hồ sơ đơn hàng và giao dịch theo chính sách và nghĩa vụ pháp lý của Google. Nhà phát hành có thể thấy thông tin đơn hàng trong Play Console (như mã đơn hàng, thời điểm mua, sản phẩm, email hoặc khu vực của người mua và trạng thái hoàn tiền) để hỗ trợ, hoàn tiền và kế toán.
- Xóa toàn bộ tiến trình không xóa Pro; Trò chơi giữ cờ Pro và Google Play vẫn là nơi xác định giao dịch mua.

<a id="vi-admob"></a>

### 10. Quảng cáo và Google AdMob

Phiên bản miễn phí của Trò chơi hiển thị quảng cáo qua SDK Google Mobile Ads (AdMob) cùng quản lý sự đồng ý Google UMP. Quảng cáo bị tắt cho người dùng Pro và không hiển thị khi Pro đang hoạt động. Với người chơi không dùng Pro, Trò chơi bắt đầu luồng quảng cáo/sự đồng ý khi khởi chạy ứng dụng; nếu bạn mua Pro trong cùng phiên mà quảng cáo đã bắt đầu, Trò chơi ngừng tải và hiển thị quảng cáo ngay lập tức, nhưng SDK Google Mobile Ads có thể đã được khởi tạo trước đó trong phiên. Nếu bạn đã có Pro từ lúc khởi chạy, Trò chơi không khởi động SDK quảng cáo.

SDK quảng cáo của Google có thể thu thập và chia sẻ các nhóm dữ liệu được mô tả trong [Công bố dữ liệu Google AdMob trên Google Play](https://developers.google.com/admob/android/privacy/play-data-disclosure) và [Chính sách quyền riêng tư của Google](https://policies.google.com/privacy) của Google, bao gồm địa chỉ IP (có thể suy ra vị trí gần đúng), tương tác trong ứng dụng và với quảng cáo, thông tin chẩn đoán, mã nhận dạng thiết bị hoặc quảng cáo như Android advertising ID (AAID) và mã bộ ứng dụng. Google dùng dữ liệu này cho quảng cáo, phân tích, phòng chống gian lận và lạm dụng, theo mô tả thêm trong chính sách của Google. Nhà phát hành không nhận trực tiếp dữ liệu này và chỉ thấy báo cáo tổng hợp trong AdMob.

- Cấu hình chính thức đặt xếp hạng nội dung quảng cáo tối đa là PG. Không dùng quảng cáo banner.
- Quảng cáo có thưởng tùy chọn: `away_double` được cung cấp một lần cho mỗi hộp thoại chào mừng trở lại để nhân đôi phần thưởng khi vắng mặt; `boost` được cung cấp trong hộp thoại tăng tốc và giới hạn 6 lượt mỗi ngày theo lịch cục bộ. Phần thưởng chỉ được trao khi Google báo quảng cáo đã xem xong và đạt điều kiện nhận thưởng; đóng sớm, không có quảng cáo hoặc quảng cáo lỗi không trao thưởng và không tiêu mất cơ hội.
- Quảng cáo xen kẽ: chỉ hiển thị sau khi đóng hộp thoại dự thảo (lựa chọn dân sự) hoặc sau khi đóng hộp thoại luật mới của thời đại vừa đạt. Yêu cầu hoàn thành hướng dẫn và thời đại đầu tiên, tổng thời gian chơi ít nhất 20 phút, ít nhất 10 phút kể từ quảng cáo toàn màn hình trước đó (có thưởng hoặc xen kẽ), và tối đa 4 quảng cáo xen kẽ mỗi ngày theo lịch cục bộ. Bỏ qua khi khủng hoảng đang hoạt động còn 2 lượt trở xuống, khi khởi chạy ứng dụng, quanh cổng Pro/chuyển thời đại và bất cứ khi nào Pro đang hoạt động.
- Trong lúc quảng cáo toàn màn hình hoặc có thưởng đang mở, lối chơi tạm dừng và không tính là thời gian vắng mặt. Giới hạn dùng ngày theo giờ địa phương của thiết bị và bộ đếm cục bộ của Trò chơi; xóa dữ liệu ứng dụng hoặc thay đổi ngày trên thiết bị có thể đặt lại hoặc làm thay đổi các bộ đếm cục bộ này.

<a id="vi-ump"></a>

### 11. Google UMP và lựa chọn đồng ý

Trước khi khởi tạo SDK Google Mobile Ads, bản phát hành chính thức chạy quy trình `update_consent_info` của Google User Messaging Platform (UMP). Nếu Google báo khu vực của bạn cần sự đồng ý, Trò chơi tải và hiển thị biểu mẫu đồng ý UMP. SDK Mobile Ads chỉ được khởi tạo khi trạng thái đồng ý thu được là `NOT_REQUIRED` hoặc `OBTAINED`. Nếu trạng thái vẫn là `REQUIRED` hoặc chưa xác định — ví dụ biểu mẫu tải lỗi, bị đóng mà không có lựa chọn, hoặc không có mạng — SDK không được khởi tạo và không có quảng cáo nào được tải trong phiên đó. Trò chơi vẫn chơi được khi không có quảng cáo.

- Khi bạn gửi lựa chọn trong biểu mẫu UMP, kể cả lựa chọn không đồng ý cho một số mục đích, Google áp dụng lựa chọn của bạn khi phục vụ quảng cáo (ví dụ quảng cáo giới hạn hoặc không cá nhân hóa khi áp dụng theo chính sách của Google). Khi Google báo cần có mục lựa chọn quyền riêng tư, hãy dùng **Cài đặt → Quyền riêng tư → Lựa chọn quyền riêng tư** để mở biểu mẫu lựa chọn quyền riêng tư UMP và xem lại/thay đổi lựa chọn. Khi Google báo không cần thay đổi lựa chọn quyền riêng tư nào trên thiết bị, Trò chơi hiển thị thông báo ngắn thay vì mở biểu mẫu; nếu biểu mẫu không khả dụng, Trò chơi hiển thị thông báo và bạn có thể dùng điều khiển Google/Android bên dưới.
- Cài đặt → Quyền riêng tư → Chính sách quyền riêng tư mở bản tóm tắt trong trò chơi và nút mở Chính sách trực tuyến tại `www.tinkerfern.work/privacy/civimorph` (URL được hiển thị trên trang). Mở hoặc đọc Chính sách quyền riêng tư không phải là biểu mẫu đồng ý và không thay đổi lựa chọn quảng cáo của bạn.
- Bạn cũng có thể kiểm soát quảng cáo qua thiết bị và tài khoản Google: mở Cài đặt Android → Quyền riêng tư → Quảng cáo (cách gọi tùy phiên bản Android và nhà sản xuất) để xóa hoặc đặt lại mã quảng cáo và từ chối cá nhân hóa quảng cáo; quản lý cá nhân hóa quảng cáo trong cài đặt quảng cáo của Google (ví dụ My Ad Center hoặc Google Ads Settings); hoặc mua Pro để tắt quảng cáo trong Trò chơi.
- Khai báo An toàn dữ liệu Google Play và thông báo UMP cho EEA, Vương quốc Anh, Thụy Sĩ và các bang Hoa Kỳ được hỗ trợ phải được nhà phát hành cấu hình và xác minh trước khi phát hành; nếu khu vực của bạn không bắt buộc biểu mẫu UMP, Trò chơi sẽ không hiển thị biểu mẫu đó.

<a id="vi-google-play-store"></a>

### 12. Nền tảng cửa hàng Google Play

Civimorph được phân phối qua Google Play. Google Play là nền tảng độc lập của Google: nền tảng xử lý việc cài đặt và cập nhật ứng dụng, thông tin tài khoản Google Play của bạn, đánh giá và xếp hạng, báo cáo trước phát hành và Android vitals (chẩn đoán sự cố và hiệu năng) theo [Chính sách quyền riêng tư của Google](https://policies.google.com/privacy) và điều khoản Google Play. Hoạt động xử lý đó do Google kiểm soát, không phải chúng tôi.

Nếu bạn đăng đánh giá hoặc xếp hạng trên Google Play, nội dung đó có thể hiển thị công khai và với chúng tôi. Chúng tôi có thể thấy nội dung đánh giá công khai và thống kê cửa hàng tổng hợp (như lượt cài đặt, xếp hạng và tóm tắt Android vitals) trong Play Console. Chúng tôi không nhận thông tin tài khoản Google, thông tin thanh toán hay chẩn đoán cá nhân từ Google Play. Bất cứ điều gì bạn đưa vào đánh giá công khai đều là công khai; vui lòng không đưa thông tin cá nhân hoặc nhạy cảm vào đánh giá.

Khai báo An toàn dữ liệu trên Google Play được lập theo [hướng dẫn An toàn dữ liệu của Google Play](https://support.google.com/googleplay/android-developer/answer/10787469) và phải khớp với phiên bản ứng dụng thực tế và Chính sách này.

<a id="vi-no-server"></a>

### 13. Không có máy chủ, hệ thống tài khoản hay SDK theo dõi của nhà phát hành

Civimorph không có hệ thống tài khoản, đăng nhập, hồ sơ người dùng, trò chuyện, bảng xếp hạng, cơ sở dữ liệu đám mây hay máy chủ nội bộ do nhà phát hành vận hành. Nhà phát hành không nhận tiến trình chơi, mã nhận dạng cục bộ hay dữ liệu quảng cáo của bạn. Trò chơi không chứa SDK phân tích, báo lỗi hay quy kết của nhà phát hành. Các SDK bên thứ ba trong Trò chơi là các tích hợp Google Play Games Services, Google Play Billing và Google Mobile Ads/UMP được mô tả trong Chính sách này.

Civimorph giao tiếp trực tiếp với các dịch vụ Google từ thiết bị của bạn. Nếu bản cập nhật sau thêm máy chủ, SDK hoặc dịch vụ xử lý dữ liệu khác của nhà phát hành, chúng tôi sẽ cập nhật Chính sách này và cung cấp lựa chọn khi cần trước khi thay đổi có hiệu lực.

<a id="vi-support"></a>

### 14. Liên lạc hỗ trợ

Trang Liên hệ hỗ trợ trong trò chơi hiển thị địa chỉ email hỗ trợ ([qingxun5201314@gmail.com](mailto:qingxun5201314@gmail.com)) và nút gửi email; trang cũng ghi chú rằng yêu cầu về dữ liệu cá nhân và quyền riêng tư có thể gửi tới địa chỉ này. Bạn cũng có thể dùng [trang liên hệ](https://www.tinkerfern.work/contact). Nếu bạn gửi email, chúng tôi nhận địa chỉ email, nội dung tin nhắn, tệp đính kèm bạn chọn gửi và thông tin tiêu đề email thông thường. Chúng tôi chỉ dùng thông tin này để trả lời câu hỏi, khắc phục sự cố được báo, xử lý yêu cầu quyền riêng tư hoặc bảo vệ quyền hợp pháp. Chúng tôi không dùng email hỗ trợ cho tiếp thị và không thêm bạn vào danh sách gửi thư.

- Vui lòng không gửi mật khẩu, thông tin thẻ thanh toán hoặc ngân hàng, số giấy tờ tùy thân, thông tin sức khỏe hoặc dữ liệu cá nhân nhạy cảm khác qua email.
- Email hỗ trợ được cung cấp qua nhà cung cấp dịch vụ email; nhà cung cấp xử lý và lưu tin nhắn để chuyển, lọc và bảo vệ hộp thư thay mặt chúng tôi.
- Chúng tôi giữ thư từ hỗ trợ chỉ trong thời gian cần thiết để xử lý yêu cầu của bạn và cho các mục đích pháp lý, kế toán hoặc hồ sơ khiếu nại liên quan. Khi mục đích đó kết thúc, chúng tôi xóa theo quy trình thông thường, tùy thuộc chu kỳ sao lưu của nhà cung cấp email.
- Bạn có thể yêu cầu chúng tôi xóa hoặc chỉnh sửa thư từ hỗ trợ bất cứ lúc nào theo thông tin liên hệ trong Chính sách này. Một số thư từ có thể cần được giữ khi pháp luật yêu cầu hoặc cho khiếu nại pháp lý.

<a id="vi-recipients"></a>

### 15. Bên nhận dữ liệu và nhà cung cấp dịch vụ bên thứ ba

| Bên nhận | Dữ liệu liên quan | Mục đích và thông tin quyền riêng tư |
| --- | --- | --- |
| Google Play / Google Play Games Services | Xác thực tài khoản Google; bản lưu trò chơi chứa dữ liệu lưu và mã nhận dạng cục bộ; mở khóa thành tựu; thông tin hồ sơ Play Games hiển thị theo cài đặt của bạn. | Google cung cấp Play Games và lưu dữ liệu trong tài khoản Google của bạn theo [Chính sách quyền riêng tư của Google](https://policies.google.com/privacy). |
| Google Play Billing (giao dịch mua Pro) | Mã sản phẩm, trạng thái giao dịch, mã token giao dịch (chuyển cho Google để xác nhận), trạng thái xác nhận và hồ sơ đơn hàng do Google Play nắm giữ. | Google Play xử lý thanh toán và hồ sơ đơn hàng theo điều khoản Google Play và [Chính sách quyền riêng tư của Google](https://policies.google.com/privacy). Trò chơi chỉ lưu cờ Pro cục bộ. |
| Google Mobile Ads (AdMob) và Google UMP | Địa chỉ IP (vị trí gần đúng), mã quảng cáo hoặc mã bộ ứng dụng, tương tác với quảng cáo và ứng dụng, dữ liệu chẩn đoán, lựa chọn đồng ý. | Google và các đối tác quảng cáo xử lý theo mô tả trong [Chính sách quyền riêng tư của Google](https://policies.google.com/privacy), [Công bố dữ liệu Google AdMob trên Google Play](https://developers.google.com/admob/android/privacy/play-data-disclosure) và điều khoản UMP của Google. |
| Nền tảng cửa hàng Google Play | Thông tin cài đặt và cập nhật, dữ liệu tài khoản Google Play, đánh giá, xếp hạng, chẩn đoán nền tảng và Android vitals. | Google xử lý độc lập theo [Chính sách quyền riêng tư của Google](https://policies.google.com/privacy) cho việc phân phối ứng dụng và dịch vụ cửa hàng. Chúng tôi chỉ nhận đánh giá công khai và báo cáo tổng hợp. |
| Nhà cung cấp dịch vụ email (hộp thư hỗ trợ) | Địa chỉ email, tin nhắn, tệp đính kèm và tiêu đề email bạn gửi cho chúng tôi. | Xử lý và lưu tin nhắn để vận hành hộp thư hỗ trợ. Chúng tôi chỉ dùng theo mục hỗ trợ. |
| Lưu trữ trang web và hạ tầng cho www.tinkerfern.work | Dữ liệu kỹ thuật và lượt xem trang tổng hợp cho trang Chính sách này. | Được xử lý theo [chính sách quyền riêng tư của trang web TinkerFern](https://www.tinkerfern.work/privacy). |

Chúng tôi không chia sẻ dữ liệu với nhà môi giới dữ liệu, mạng xã hội, nhà cung cấp phân tích, nhà cung cấp báo lỗi hay mạng quảng cáo khác ngoài các dịch vụ Google mô tả trong Chính sách này. Chúng tôi không thể chia sẻ tệp trò chơi cục bộ của bạn với bất kỳ ai trừ khi bạn đăng nhập Play Games (tải bản lưu lên tài khoản Google của bạn) hoặc gửi email hỗ trợ cho chúng tôi. Chúng tôi có thể tiết lộ thông tin khi pháp luật yêu cầu, để bảo vệ quyền và an toàn hoặc liên quan đến khiếu nại pháp lý, theo pháp luật hiện hành.

<a id="vi-no-sale"></a>

### 16. Không bán dữ liệu cá nhân vì tiền

Nhà phát hành không bán dữ liệu cá nhân của bạn để lấy tiền, không cho thuê hay trao đổi dữ liệu cá nhân, không mua dữ liệu về bạn từ nhà môi giới dữ liệu và không đưa ra lợi ích tài chính để đổi lấy dữ liệu cá nhân. Nhà phát hành không nhận dữ liệu lưu, thông tin xác thực Google Play Games, thông tin thanh toán hay dữ liệu quảng cáo ở cấp cá nhân của bạn.

Tùy theo khu vực, lựa chọn của bạn và cấu hình quảng cáo, việc SDK Google Mobile Ads tiết lộ mã nhận dạng thiết bị hoặc quảng cáo, địa chỉ IP và tương tác với quảng cáo hoặc ứng dụng cho Google để cá nhân hóa quảng cáo có thể được coi là "chia sẻ" (hoặc "bán" để đổi lấy lợi ích có giá trị khác) theo luật quyền riêng tư của các bang Hoa Kỳ. Khi đó, bạn có thể từ chối bằng **Cài đặt → Quyền riêng tư → Lựa chọn quyền riêng tư** khi Google UMP cung cấp biểu mẫu lựa chọn quyền riêng tư, điều khiển quảng cáo Android và Google tại Chính sách này, hoặc liên hệ chúng tôi. Chúng tôi không cố ý bán hoặc chia sẻ thông tin cá nhân của trẻ em dưới 16 tuổi khi chưa có sự cho phép theo yêu cầu của pháp luật.

<a id="vi-transfers"></a>

### 17. Chuyển dữ liệu quốc tế

Nhà phát hành không vận hành máy chủ và không chuyển dữ liệu trò chơi cục bộ của bạn sang quốc gia khác, ngoại trừ qua Google Play Games khi bạn chọn đăng nhập. Thư từ hỗ trợ có thể được nhà cung cấp dịch vụ email của chúng tôi xử lý và lưu tại các quốc gia nơi họ hoặc nhà xử lý phụ hoạt động; chúng tôi áp dụng biện pháp hợp lý để dùng nhà cung cấp có biện pháp bảo vệ phù hợp.

Google Play Games, Google Play Billing, Google Play, Google Mobile Ads và Google UMP do Google cung cấp và có thể xử lý dữ liệu tại Hoa Kỳ và các quốc gia khác nơi Google hoặc nhà xử lý phụ hoạt động. Google mô tả biện pháp bảo vệ chuyển dữ liệu (có thể gồm EU–US Data Privacy Framework khi áp dụng, quyết định đầy đủ và Điều khoản hợp đồng chuẩn) trong [Chính sách quyền riêng tư của Google](https://policies.google.com/privacy). Đối với người dùng EEA, Vương quốc Anh và Thụy Sĩ, việc chuyển dữ liệu liên quan đến quảng cáo ra ngoài các khu vực này được điều chỉnh bởi lựa chọn đồng ý thu thập qua UMP khi sự đồng ý là cơ sở áp dụng. Chúng tôi không kiểm soát hoạt động chuyển dữ liệu độc lập của Google.

Đối với người dùng tại Việt Nam, hoạt động xử lý xuyên biên giới của Google có thể liên quan đến việc chuyển dữ liệu cá nhân ra khỏi Việt Nam. Xem mục quyền của bạn tại Việt Nam.

<a id="vi-retention"></a>

### 18. Thời hạn lưu trữ

Chúng tôi giữ dữ liệu cá nhân chỉ trong thời gian cần thiết cho các mục đích mô tả trong Chính sách này hoặc theo yêu cầu của pháp luật. Bảng dưới đây tóm tắt thời hạn lưu trữ cho từng nhóm.

| Dữ liệu | Nơi lưu giữ | Thời hạn lưu trữ |
| --- | --- | --- |
| Tiến trình chơi, cài đặt, thành tựu cục bộ, bộ nhớ đệm quyền lợi Pro, mã nhận dạng và bộ đếm cục bộ | Thiết bị của bạn (bộ nhớ riêng của ứng dụng) | Cho đến khi bạn dùng Xóa toàn bộ tiến trình, xóa bộ nhớ ứng dụng hoặc gỡ cài đặt Trò chơi (một số tệp cục bộ được giữ lại khi Xóa toàn bộ tiến trình theo mục xóa dữ liệu). Nhà phát hành không giữ bản sao. |
| Bản lưu trước và bản sao lưu xung đột | Thiết bị của bạn (`save.dat.bak`, `conflict/`) | Bản lưu trước được thay thế ở các lần lưu sau. Bản sao lưu xung đột được dọn khi bản sao lưu mới được ghi và tệp cũ hơn 30 ngày; nếu không, tồn tại đến khi xóa bộ nhớ ứng dụng hoặc gỡ cài đặt. Xóa toàn bộ tiến trình giữ lại chúng; xóa bộ nhớ hoặc gỡ cài đặt sẽ xóa chúng. |
| Bản lưu và thành tựu Google Play Games | Tài khoản Google / Google Play Games của bạn | Do Google và cài đặt Play Games của bạn kiểm soát. Xóa toàn bộ tiến trình trong ứng dụng yêu cầu Google Play Games xóa bản lưu khi bạn đăng nhập và trực tuyến; Trò chơi không đặt lại thành tựu. Dùng điều khiển Google Play Games cho dữ liệu còn lại. |
| Giao dịch mua và hồ sơ đơn hàng Google Play | Google Play và Play Console | Do Google lưu theo chính sách và nghĩa vụ pháp lý của Google. Nhà phát hành chỉ dùng thông tin đơn hàng trong Play Console cho hỗ trợ, hoàn tiền và kế toán; Trò chơi không lưu thông tin này. |
| Dữ liệu quảng cáo và chẩn đoán do Google xử lý | Google và các đối tác quảng cáo của Google | Do Google lưu theo [Chính sách quyền riêng tư của Google](https://policies.google.com/privacy) và điều khoản AdMob. Nhà phát hành chỉ nhận báo cáo tổng hợp. |
| Thư từ hỗ trợ | Hộp thư hỗ trợ và nhà cung cấp email | Chỉ trong thời gian cần thiết để xử lý yêu cầu và cho hồ sơ pháp lý, kế toán hoặc khiếu nại liên quan; sau đó xóa theo quy trình thông thường, tùy thuộc chu kỳ sao lưu của nhà cung cấp và nghĩa vụ lưu trữ pháp lý. |
| Dữ liệu trang web cho trang Chính sách này | Hạ tầng trang web TinkerFern | Theo [chính sách quyền riêng tư của trang web TinkerFern](https://www.tinkerfern.work/privacy). |

<a id="vi-deletion"></a>

### 19. Xóa dữ liệu và lựa chọn của bạn

Bạn có thể xóa dữ liệu và kiểm soát quyền riêng tư qua Trò chơi, cài đặt Android, điều khiển của Google và địa chỉ liên hệ của chúng tôi:

- **Xóa toàn bộ tiến trình trong Trò chơi:** mở menu → **Cài đặt** → **Xóa toàn bộ tiến trình** và xác nhận. Hộp thoại xác nhận giải thích rằng thao tác này bắt đầu lại: xóa tiến trình trên thiết bị này và yêu cầu Google Play xóa bản lưu đám mây, trong khi cài đặt, giao dịch mua và bản sao lưu xung đột được giữ lại. Trò chơi đặt lại thời gian chơi, tiến độ hướng dẫn, nhật ký đã xem và bộ nhớ đệm thành tựu cục bộ, xóa mã bản lưu đã đồng bộ gần nhất, gọi Google Play Games để xóa bản lưu trò chơi (chỉ khi bạn đăng nhập và trực tuyến; yêu cầu này bất đồng bộ và có thể không hoàn tất khi ngoại tuyến) và ghi bản lưu cục bộ mới. Thao tác giữ lại cài đặt, cờ Pro cục bộ, mã thiết bị cục bộ ngẫu nhiên, bộ đếm tăng tốc/quảng cáo theo ngày và các bản sao lưu xung đột hiện có. Thao tác không xóa thành tựu Play Games, hồ sơ giao dịch Google Play hay dữ liệu quảng cáo Google.
- **Xóa bộ nhớ ứng dụng:** Cài đặt Android → Ứng dụng → Civimorph → Bộ nhớ → Xóa bộ nhớ sẽ xóa các tệp riêng của ứng dụng, gồm bản lưu, cài đặt, cờ Pro cục bộ, mã nhận dạng, bản sao lưu xung đột và bộ đếm.
- **Gỡ cài đặt:** gỡ cài đặt Trò chơi cũng xóa bộ nhớ riêng của ứng dụng. Cài đặt lại sẽ bắt đầu trò chơi cục bộ mới; Pro có thể được khôi phục qua Google Play khi trực tuyến và bản lưu đám mây được khôi phục nếu bạn đăng nhập lại.
- **Dữ liệu Google Play Games:** dùng Google Play Games / điều khiển Tài khoản Google để quản lý hồ sơ Play Games, thành tựu và bản lưu. Nếu yêu cầu Xóa toàn bộ tiến trình trong ứng dụng không xóa được bản lưu (ví dụ vì ngoại tuyến hoặc đã đăng xuất), hãy xóa trong Google Play Games. Nhà phát hành không thể truy cập hoặc xóa trực tiếp dữ liệu tài khoản Google của bạn.
- **Giao dịch mua Google Play và dữ liệu quảng cáo:** lịch sử đơn hàng và hoàn tiền Google Play được xử lý qua hỗ trợ Google Play / lịch sử đơn hàng của bạn; dữ liệu quảng cáo được kiểm soát qua Cài đặt Android → Quyền riêng tư → Quảng cáo, cài đặt quảng cáo Google và lựa chọn UMP mô tả trong Chính sách này. Nhà phát hành không thể xóa dữ liệu do Google nắm giữ thay bạn.
- **Thư từ hỗ trợ:** gửi email để yêu cầu truy cập, chỉnh sửa hoặc xóa thư từ hỗ trợ bạn đã gửi. Chúng tôi có thể xác minh bằng cách trả lời từ địa chỉ email bạn đã dùng; chúng tôi chỉ giữ lại phần pháp luật yêu cầu hoặc cho phép cho khiếu nại pháp lý.

<a id="vi-security"></a>

### 20. Bảo mật và ứng phó sự cố

- Tệp cục bộ được lưu trong bộ nhớ riêng của ứng dụng Android, được bảo vệ bởi hộp cát ứng dụng của hệ điều hành. Sao lưu Android bị tắt cho Trò chơi.
- Tệp lưu được nén gzip với giá trị toàn vẹn SHA-256 để phát hiện hỏng dữ liệu. Tệp không được mã hóa và không có bảo vệ chống giả mạo; người có quyền truy cập vào thiết bị đang mở khóa hoặc đã root có thể đọc hoặc sửa tệp cục bộ. Bộ nhớ đệm quyền lợi Pro cục bộ chỉ mang tính tham khảo, không phải ranh giới bảo mật; Google Play là nơi xác định giao dịch mua.
- Các SDK Google Play Games, Google Play Billing và Google Mobile Ads kết nối với Google qua kết nối mạng được mã hóa khi truyền (TLS/HTTPS) theo thực tiễn bảo mật của Google. Nhà phát hành không có máy chủ để bảo vệ và không thể kiểm tra hạ tầng của Google.
- Chúng tôi bảo vệ thư từ hỗ trợ bằng biện pháp quản lý và kỹ thuật hợp lý, gồm giới hạn quyền truy cập cho người được ủy quyền và dùng tính năng bảo mật tài khoản của dịch vụ email.
- Không phương thức lưu trữ hoặc truyền tải nào an toàn tuyệt đối. Nếu bạn cho rằng thiết bị hoặc dữ liệu của mình bị xâm phạm, hãy liên hệ chúng tôi và nhà sản xuất thiết bị hoặc Google khi phù hợp.

Nếu chúng tôi biết được vi phạm dữ liệu cá nhân ảnh hưởng đến dữ liệu do chúng tôi kiểm soát (ví dụ hộp thư hỗ trợ), chúng tôi sẽ điều tra, ngăn chặn sự cố, đánh giá rủi ro và thông báo cho người bị ảnh hưởng và/hoặc cơ quan có thẩm quyền theo pháp luật hiện hành. Trò chơi không có tài khoản người dùng của nhà phát hành nên chúng tôi có thể không nhận dạng hoặc liên hệ trực tiếp từng người chơi; khi pháp luật yêu cầu thông báo, chúng tôi có thể công bố thông tin trên trang này và cập nhật trang Google Play nếu áp dụng. Google chịu trách nhiệm về sự cố ảnh hưởng đến dịch vụ và nền tảng của Google.

<a id="vi-permissions"></a>

### 21. Quyền truy cập, dữ liệu nhạy cảm và thanh toán

Manifest Android hợp nhất bao gồm: truy cập mạng và trạng thái mạng (`INTERNET`, `ACCESS_NETWORK_STATE`); rung (`VIBRATE`); thanh toán Google Play (`com.android.vending.BILLING`); mã quảng cáo và quyền Dịch vụ Quảng cáo của Android Privacy Sandbox từ SDK Google Mobile Ads (`android.permission.AD_ID`, `com.google.android.gms.permission.AD_ID`, `ACCESS_ADSERVICES_AD_ID`, `ACCESS_ADSERVICES_ATTRIBUTION`, `ACCESS_ADSERVICES_TOPICS`); quyền đánh thức và dịch vụ nền từ thư viện Google Play services (`WAKE_LOCK`, `FOREGROUND_SERVICE`); và quyền bộ nhận động nội bộ của ứng dụng. Trò chơi không yêu cầu quyền danh bạ, máy ảnh, micrô, vị trí chính xác hoặc gần đúng, bộ nhớ, điện thoại, SMS hay lịch. Rung chỉ dùng cho phản hồi xúc giác và có thể tắt trong Cài đặt. Sao lưu Android bị tắt.

Chúng tôi không cố ý thu thập hoặc xử lý dữ liệu cá nhân thuộc loại đặc biệt hoặc nhạy cảm như dữ liệu sức khỏe hay sinh trắc học, dữ liệu di truyền, vị trí chính xác, số giấy tờ tùy thân, nguồn gốc chủng tộc hoặc dân tộc, quan điểm chính trị, tín ngưỡng tôn giáo, tư cách thành viên công đoàn, đời sống tình dục hoặc xu hướng tình dục, hay hồ sơ tội phạm. Vui lòng không gửi các dữ liệu đó cho chúng tôi.

Google Play xử lý thanh toán; Trò chơi không bao giờ nhận hoặc lưu thẻ thanh toán, tài khoản ngân hàng hay địa chỉ thanh toán và chỉ lưu cờ Pro cục bộ. Google Play có thể thu thập thông tin mua hàng và đơn hàng theo điều khoản riêng của Google.

<a id="vi-children"></a>

### 22. Quyền riêng tư của trẻ em và yêu cầu về độ tuổi

Civimorph là trò chơi chiến lược dành cho đối tượng phổ thông. Trò chơi không hướng đến trẻ em dưới 13 tuổi, không tham gia chương trình Gia đình của Google Play và không có tính năng xã hội hay quảng cáo hướng đến trẻ em. Trò chơi không có màn hình xác minh độ tuổi.

Chúng tôi không cố ý thu thập thông tin cá nhân của trẻ em dưới 13 tuổi. Nếu bạn dưới độ tuổi được phép tự đồng ý xử lý dữ liệu tại quốc gia của mình (ví dụ dưới 13 tuổi tại Hoa Kỳ, dưới 13 đến 16 tuổi tại EEA hoặc Vương quốc Anh tùy quốc gia, hoặc độ tuổi khác theo luật địa phương), vui lòng chỉ dùng Trò chơi với cha mẹ hoặc người giám hộ và không gửi email cho chúng tôi khi không có sự tham gia của họ. Nếu bạn tin rằng một trẻ em đã dùng Trò chơi hoặc gửi thông tin cá nhân cho chúng tôi, hãy liên hệ; chúng tôi sẽ xóa thư từ hỗ trợ và giúp bạn dùng công cụ của Google đối với dữ liệu do Google nắm giữ.

Nếu sau này chúng tôi quyết định hướng Trò chơi đến trẻ em hoặc đối tượng hỗn hợp, trước tiên chúng tôi sẽ triển khai màn hình kiểm tra độ tuổi theo yêu cầu (như màn hình tuổi trung lập), yêu cầu của chính sách Gia đình Google Play, chỉ dùng phiên bản SDK quảng cáo tự chứng nhận cho yêu cầu hướng đến trẻ em, cách đối xử quảng cáo hướng đến trẻ em không có quảng cáo dựa trên sở thích hay tiếp thị lại, không thu thập mã quảng cáo từ trẻ em, sự đồng ý có thể xác minh của cha mẹ khi luật yêu cầu và cập nhật Chính sách trước khi phát hành. Phiên bản này không tuyên bố tuân thủ quảng cáo hướng đến trẻ em hoặc chương trình Gia đình Google Play.

<a id="vi-rights-eea"></a>

### 23. Quyền của bạn tại EEA, Vương quốc Anh và Thụy Sĩ

Nếu bạn ở EEA, Vương quốc Anh hoặc Thụy Sĩ, bạn có các quyền dưới đây theo GDPR, UK GDPR và Đạo luật Bảo vệ dữ liệu 2018 (được sửa đổi bởi Đạo luật Dữ liệu (Sử dụng và Truy cập) 2025, có các quy định bảo vệ dữ liệu có hiệu lực từ ngày 19 tháng 6 năm 2026) và Luật Liên bang về Bảo vệ dữ liệu (FADP) của Thụy Sĩ:

- quyền được thông tin về bên kiểm soát, mục đích, cơ sở pháp lý, bên nhận, chuyển dữ liệu, thời hạn lưu trữ và quyền của bạn;
- quyền truy cập dữ liệu cá nhân chúng tôi nắm giữ về bạn và nhận bản sao;
- quyền đính chính dữ liệu không chính xác hoặc chưa đầy đủ;
- quyền xóa dữ liệu, hạn chế xử lý và phản đối việc xử lý dựa trên lợi ích hợp pháp (gồm tiếp thị trực tiếp, hoạt động chúng tôi không thực hiện);
- quyền chuyển dữ liệu khi việc xử lý dựa trên sự đồng ý hoặc hợp đồng và được thực hiện tự động;
- quyền rút lại sự đồng ý bất cứ lúc nào mà không ảnh hưởng đến hoạt động xử lý hợp pháp trước đó (gồm sự đồng ý quảng cáo qua Cài đặt → Quyền riêng tư → Lựa chọn quyền riêng tư khi UMP cung cấp biểu mẫu hoặc qua điều khiển quảng cáo Android/Google);
- quyền không bị đưa ra quyết định chỉ dựa trên xử lý tự động tạo ra hậu quả pháp lý hoặc tương tự đáng kể;
- quyền khiếu nại đến cơ quan giám sát (cơ quan bảo vệ dữ liệu địa phương tại EEA, Văn phòng Ủy viên Thông tin Vương quốc Anh (ICO) hoặc Ủy viên Liên bang về Bảo vệ dữ liệu và Thông tin Thụy Sĩ (FDPIC)).

Chúng tôi phản hồi yêu cầu không chậm trễ quá mức và trong vòng một tháng; thời hạn này có thể được kéo dài thêm hai tháng đối với yêu cầu phức tạp hoặc số lượng lớn, với thông báo trong vòng một tháng. Yêu cầu thường miễn phí trừ khi rõ ràng vô căn cứ hoặc quá mức. Dữ liệu trò chơi cục bộ vẫn trên thiết bị của bạn và nhà phát hành không nắm giữ; thư từ hỗ trợ do chúng tôi kiểm soát. Đối với dữ liệu Google Play Games, Google Play Billing, nền tảng Google Play và AdMob, Google là bên cần liên hệ cho dữ liệu do Google kiểm soát và chúng tôi sẽ hỗ trợ khi pháp luật yêu cầu. Cơ sở pháp lý của chúng tôi được nêu tại mục mục đích và cơ sở pháp lý.

<a id="vi-rights-us"></a>

### 24. Quyền của bạn tại Hoa Kỳ

Nếu bạn cư trú tại California, Đạo luật Quyền riêng tư Người tiêu dùng California được sửa đổi bởi Đạo luật Quyền riêng tư California (CCPA/CPRA) cho bạn quyền biết và truy cập các nhóm và phần cụ thể của thông tin cá nhân chúng tôi đã thu thập, quyền xóa, quyền đính chính, quyền từ chối việc bán hoặc chia sẻ thông tin cá nhân, quyền hạn chế sử dụng và tiết lộ thông tin cá nhân nhạy cảm (chúng tôi không cố ý thu thập thông tin cá nhân nhạy cảm) và quyền không bị phân biệt đối xử khi thực hiện các quyền này. Bạn có thể dùng người đại diện được ủy quyền theo mục thực hiện quyền bên dưới. Chúng tôi cố gắng phản hồi trong 45 ngày và có thể gia hạn một lần tối đa 45 ngày kèm thông báo.

Các nhóm, nguồn, mục đích và bên nhận thông tin cá nhân được mô tả trong Chính sách này. Nhà phát hành không bán thông tin cá nhân của bạn để lấy tiền. Vì SDK Google Mobile Ads có thể tiết lộ mã nhận dạng, địa chỉ IP và tương tác với quảng cáo hoặc ứng dụng cho Google để cá nhân hóa quảng cáo khi được phép, việc này có thể được coi là "chia sẻ" hoặc "bán" theo luật California và các bang khác. Bạn có thể từ chối qua **Cài đặt → Quyền riêng tư → Lựa chọn quyền riêng tư** khi Google UMP cung cấp biểu mẫu lựa chọn quyền riêng tư, qua điều khiển quảng cáo Android và Google tại Chính sách này, hoặc bằng cách liên hệ chúng tôi. Đối với trang web này, tín hiệu từ chối ở cấp trình duyệt như Global Privacy Control được xử lý theo chính sách quyền riêng tư của trang web TinkerFern.

Cư dân các bang khác của Hoa Kỳ có luật quyền riêng tư toàn diện (ví dụ Colorado, Connecticut, Virginia, Utah, Texas, Oregon, Montana và các bang khác khi có hiệu lực) có thể có quyền truy cập, đính chính, xóa, nhận bản sao, từ chối quảng cáo nhắm mục tiêu, bán hoặc tạo hồ sơ, và khiếu nại quyết định từ chối. Chúng tôi tôn trọng các quyền áp dụng khi thuộc phạm vi các luật đó. Chúng tôi không cố ý bán hoặc chia sẻ thông tin cá nhân của người tiêu dùng dưới 16 tuổi khi chưa có sự cho phép theo yêu cầu của pháp luật, không dùng thông tin cá nhân cho lợi ích tài chính và nhà phát hành không tạo hồ sơ gây hậu quả pháp lý hoặc tương tự đáng kể.

<a id="vi-rights-vietnam"></a>

### 25. Quyền của bạn tại Việt Nam

Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 có hiệu lực từ ngày 01 tháng 01 năm 2026 và Nghị định số 356/2025/NĐ-CP hướng dẫn thi hành có hiệu lực từ ngày 01 tháng 01 năm 2026 (thay thế Nghị định số 13/2023/NĐ-CP) quy định các quyền của chủ thể dữ liệu bao gồm: được biết về hoạt động xử lý; đồng ý hoặc không đồng ý và rút lại sự đồng ý; xem, chỉnh sửa hoặc yêu cầu chỉnh sửa dữ liệu cá nhân; yêu cầu cung cấp, xóa, hạn chế xử lý hoặc phản đối xử lý dữ liệu cá nhân; khiếu nại, tố cáo, khởi kiện, yêu cầu bồi thường thiệt hại; và các quyền khác theo luật. Dữ liệu cá nhân của trẻ em và quyền của người bị mất hoặc hạn chế năng lực hành vi dân sự được người đại diện theo pháp luật thực hiện theo luật; việc xử lý dữ liệu cá nhân của trẻ em nhằm công bố, tiết lộ thông tin về đời sống riêng tư, bí mật cá nhân của trẻ em từ đủ 07 tuổi trở lên phải có sự đồng ý của trẻ em và người đại diện theo pháp luật. Chúng tôi không dự định thực hiện hoạt động xử lý như vậy.

Bạn có thể thực hiện quyền bằng cách liên hệ chúng tôi tại [qingxun5201314@gmail.com](mailto:qingxun5201314@gmail.com). Đối với dữ liệu do Google Play, Google Play Games hoặc Google Ads nắm giữ, hãy dùng điều khiển của Google được mô tả trong Chính sách này. Nếu không hài lòng, bạn có thể khiếu nại đến cơ quan bảo vệ dữ liệu cá nhân có thẩm quyền của Việt Nam theo pháp luật. Chúng tôi sẽ tuân thủ các nghĩa vụ nộp hồ sơ đánh giá tác động và chuyển dữ liệu xuyên biên giới theo thời hạn pháp luật. Hoạt động xử lý xuyên biên giới của Google được mô tả tại mục chuyển dữ liệu quốc tế.

<a id="vi-rights-other"></a>

### 26. Quyền của bạn tại các khu vực khác

- **Brazil (LGPD):** bạn có các quyền tại Điều 18 Luật số 13.709/2018, gồm xác nhận, truy cập, đính chính, ẩn danh hóa, chặn hoặc xóa dữ liệu không cần thiết, chuyển dữ liệu, xóa dữ liệu được xử lý dựa trên sự đồng ý, thông tin về chia sẻ và quyền rút lại sự đồng ý. Cơ sở pháp lý gồm sự đồng ý, hợp đồng, lợi ích hợp pháp và nghĩa vụ pháp lý. Theo Điều 14, xử lý dữ liệu cá nhân của trẻ em cần sự đồng ý cụ thể và riêng biệt của cha mẹ hoặc người đại diện theo pháp luật, vì lợi ích tốt nhất của trẻ em; Trò chơi không dự định thu thập dữ liệu của trẻ em. Bạn có thể khiếu nại đến ANPD.
- **Canada:** theo PIPEDA, bạn có thể yêu cầu truy cập thông tin cá nhân, yêu cầu đính chính và khiếu nại đến Văn phòng Ủy viên Quyền riêng tư Canada. Tại Quebec, luật quyền riêng tư khu vực tư nhân được hiện đại hóa bởi Luật 25 yêu cầu sự đồng ý của cha mẹ hoặc người giám hộ để thu thập thông tin cá nhân của trẻ dưới 14 tuổi, trừ khi rõ ràng vì lợi ích của trẻ; bạn có thể liên hệ Commission d’accès à l’information du Québec.
- **Úc:** Luật Quyền riêng tư 1988 và Nguyên tắc Quyền riêng tư của Úc cho bạn quyền truy cập, đính chính thông tin cá nhân và khiếu nại đến OAIC. Bộ Quy tắc Quyền riêng tư Trực tuyến cho Trẻ em 2026 được đăng ký ngày 10 tháng 12 năm 2026 và có hiệu lực từ ngày 10 tháng 12 năm 2027 (ít nhất 12 tháng sau ngày đăng ký); bộ quy tắc áp dụng cho dịch vụ trực tuyến có khả năng được trẻ em và người dưới 18 tuổi truy cập. Chúng tôi sẽ đánh giá và triển khai mọi yêu cầu áp dụng trước khi bộ quy tắc có hiệu lực.
- **Nhật Bản:** theo APPI, bạn có thể yêu cầu công bố, chỉnh sửa, tạm dừng sử dụng hoặc ngừng cung cấp cho bên thứ ba và khiếu nại đến Ủy ban Bảo vệ Thông tin Cá nhân (PPC). Hướng dẫn của PPC thường yêu cầu sự đồng ý của người đại diện theo pháp luật đối với trẻ em khoảng 12 đến 15 tuổi trở xuống, tùy dữ liệu và hoàn cảnh.
- **Hàn Quốc:** theo PIPA, bạn có quyền truy cập, chỉnh sửa, xóa, tạm dừng xử lý, rút lại sự đồng ý và khiếu nại đến Ủy ban Bảo vệ Thông tin Cá nhân (PIPC). Cần sự đồng ý của người đại diện theo pháp luật để xử lý dữ liệu cá nhân của trẻ dưới 14 tuổi và các yêu cầu chuyển dữ liệu xuyên biên giới cũng áp dụng.
- **Thụy Sĩ:** quyền theo FADP được mô tả tại mục EEA, Vương quốc Anh và Thụy Sĩ.
- Các quốc gia khác có thể quy định thêm quyền; hãy liên hệ chúng tôi và chúng tôi sẽ xử lý yêu cầu theo pháp luật địa phương áp dụng.

<a id="vi-exercise-rights"></a>

### 27. Cách thực hiện quyền, người đại diện được ủy quyền và khiếu nại

Gửi yêu cầu đến [qingxun5201314@gmail.com](mailto:qingxun5201314@gmail.com) với tiêu đề "Civimorph Privacy Request". Vui lòng cho chúng tôi biết:

- quyền bạn muốn thực hiện (ví dụ truy cập, đính chính, xóa, phản đối hoặc rút lại sự đồng ý);
- quốc gia hoặc bang bạn cư trú để chúng tôi áp dụng quy trình pháp lý phù hợp;
- địa chỉ email bạn đã dùng để liên hệ hỗ trợ và ngày hoặc tiêu đề gần đúng của tin nhắn, nếu yêu cầu liên quan đến thư từ hỗ trợ;
- yêu cầu liên quan đến dữ liệu thiết bị cục bộ, dữ liệu đám mây Play Games, dữ liệu Play Billing/đơn hàng, dữ liệu quảng cáo hay thư từ hỗ trợ.

Chúng tôi có thể xác minh yêu cầu bằng cách đề nghị bạn trả lời từ địa chỉ email đang giữ thư từ hoặc cung cấp thông tin cần thiết để tìm hồ sơ. Chúng tôi sẽ không yêu cầu giấy tờ tùy thân của chính phủ trừ khi thực sự cần thiết để xác minh yêu cầu, và sẽ không bao giờ yêu cầu mật khẩu Google của bạn. Đối với dữ liệu cục bộ, cách nhanh nhất là Xóa toàn bộ tiến trình trong ứng dụng, xóa bộ nhớ ứng dụng hoặc gỡ cài đặt. Đối với dữ liệu Google Play Games, Play Billing, Google Play và quảng cáo, nhà phát hành không nhận hồ sơ cá nhân và không thể truy cập tài khoản Google của bạn; chúng tôi sẽ chỉ cho bạn điều khiển của Google (Lựa chọn quyền riêng tư khi UMP cung cấp, cài đặt quảng cáo Android, cài đặt quảng cáo Google, cài đặt Google Play Games và hỗ trợ/lịch sử đơn hàng Google Play) và hỗ trợ khi pháp luật yêu cầu.

Bạn có thể dùng người đại diện được ủy quyền để gửi yêu cầu thay mình. Chúng tôi có thể yêu cầu văn bản ủy quyền có chữ ký của bạn cho phép người đại diện hành động thay bạn, và có thể liên hệ trực tiếp với bạn để xác minh danh tính và ủy quyền. Đối với yêu cầu tại California, người đại diện phải được bạn ủy quyền và, nếu là pháp nhân thương mại, phải đăng ký với Bộ trưởng Ngoại vụ California theo yêu cầu của CCPA; chúng tôi có thể từ chối yêu cầu từ người đại diện không cung cấp được bằng chứng ủy quyền. Nếu bạn ở Hoa Kỳ và chúng tôi từ chối yêu cầu, bạn có thể khiếu nại bằng cách trả lời phản hồi của chúng tôi trong vòng 30 ngày hoặc thời hạn nêu trong phản hồi. Chúng tôi sẽ xem xét khiếu nại, giải thích bằng văn bản và, nếu khiếu nại bị từ chối, cho biết cách khiếu nại đến Tổng chưởng lý bang của bạn. Chính sách này có bằng tiếng Anh và tiếng Việt; hãy liên hệ chúng tôi nếu bạn cần định dạng tiếp cận thuận tiện hơn.

<a id="vi-tracking-signals"></a>

### 28. Cookie, công nghệ theo dõi và tín hiệu từ chối

Trò chơi là ứng dụng Android, không phải trang web. Trò chơi không dùng cookie trình duyệt, web beacon hay pixel theo dõi. Trò chơi dùng các tệp cục bộ mô tả trong Chính sách này và các SDK Google Play Games, Billing và Mobile Ads mô tả trong Chính sách này, có thể lưu và truy cập mã nhận dạng trên thiết bị theo chính sách của Google. Điều khiển mã quảng cáo của Android là cách từ chối chính ở cấp thiết bị đối với quảng cáo; lựa chọn quyền riêng tư trong ứng dụng có tại Cài đặt → Quyền riêng tư → Lựa chọn quyền riêng tư khi Google UMP cung cấp.

Trang Chính sách này được lưu trữ trên tinkerfern.work. Lượt truy cập trang web được điều chỉnh bởi [chính sách quyền riêng tư của trang web TinkerFern](https://www.tinkerfern.work/privacy): trang không đặt cookie theo dõi hoặc quảng cáo, chỉ lưu tùy chọn cục bộ (chủ đề, mã công cụ yêu thích và gần đây) trong localStorage, và trên tên miền sản xuất dùng Vercel Web Analytics không cookie cho lượt xem trang tổng hợp và sự kiện trong danh sách cho phép. Trang web loại trừ khỏi phân tích những khách truy cập gửi tín hiệu Do Not Track hoặc Global Privacy Control theo chính sách đó. Các tín hiệu trình duyệt này không tự động thay đổi sự đồng ý quảng cáo trong ứng dụng; hãy dùng lựa chọn quyền riêng tư UMP hoặc điều khiển Android/Google cho Trò chơi.

<a id="vi-automated-decisions"></a>

### 29. Quyết định tự động và tạo hồ sơ

Nhà phát hành không dùng dữ liệu cá nhân của bạn cho quyết định tự động tạo ra hậu quả pháp lý hoặc tương tự đáng kể và không tạo hồ sơ về bạn. Cơ chế trò chơi, quy tắc bản lưu, giới hạn tần suất quảng cáo và bộ đếm cục bộ là các quy tắc xác định được áp dụng cục bộ trên thiết bị, không phải quyết định về đặc điểm cá nhân của bạn.

Google có thể dùng dữ liệu để phân phối quảng cáo, đo lường và phòng chống gian lận, bao gồm quảng cáo dựa trên sở thích khi sự đồng ý và lựa chọn cho phép. Hoạt động xử lý đó được mô tả trong chính sách của Google; bạn có thể kiểm soát qua biểu mẫu UMP, **Cài đặt → Quyền riêng tư → Lựa chọn quyền riêng tư** khi được cung cấp, cài đặt quảng cáo Android và cài đặt quảng cáo Google.

<a id="vi-changes"></a>

### 30. Thay đổi Chính sách quyền riêng tư này

Chúng tôi có thể cập nhật Chính sách quyền riêng tư này để phản ánh thay đổi của Trò chơi, tích hợp Google, yêu cầu pháp lý hoặc thực tiễn của nhà phát hành. Chính sách cập nhật sẽ được đăng trên trang này với số phiên bản, ngày hiệu lực và ngày cập nhật mới, và liên kết chính sách trong Trò chơi cùng trang Google Play sẽ được cập nhật trước hoặc khi thay đổi có hiệu lực. Nếu có thay đổi quan trọng, chúng tôi sẽ thông báo theo yêu cầu của pháp luật và, nếu thay đổi dựa trên sự đồng ý, sẽ xin lại sự đồng ý trước khi thay đổi có hiệu lực.

Trò chơi không có hệ thống tài khoản nhà phát hành hay danh sách gửi thư nên chúng tôi không thể gửi email riêng về thay đổi chính sách. Vui lòng xem lại trang này định kỳ. Nếu bạn không đồng ý với chính sách cập nhật, bạn có thể ngừng dùng Trò chơi, xóa tiến trình, xóa dữ liệu cục bộ và gỡ cài đặt Trò chơi, đồng thời dùng điều khiển của Google đối với dữ liệu do Google nắm giữ.

<a id="vi-complaints"></a>

### 31. Khiếu nại và cơ quan quản lý

Vui lòng liên hệ chúng tôi trước để chúng tôi cố gắng giải quyết mối quan ngại của bạn. Bạn cũng có quyền khiếu nại đến cơ quan bảo vệ dữ liệu hoặc quyền riêng tư, bao gồm: cơ quan bảo vệ dữ liệu địa phương tại EEA; Văn phòng Ủy viên Thông tin Vương quốc Anh (ICO); Ủy viên Liên bang về Bảo vệ dữ liệu và Thông tin Thụy Sĩ (FDPIC); Cơ quan Bảo vệ Quyền riêng tư California hoặc Tổng chưởng lý California hoặc Tổng chưởng lý bang khác; cơ quan bảo vệ dữ liệu cá nhân có thẩm quyền của Việt Nam; Cơ quan Quốc gia về Bảo vệ Dữ liệu của Brazil (ANPD); Văn phòng Ủy viên Quyền riêng tư Canada hoặc Commission d’accès à l’information du Québec; Văn phòng Ủy viên Thông tin Úc (OAIC); Ủy ban Bảo vệ Thông tin Cá nhân Nhật Bản (PPC); và Ủy ban Bảo vệ Thông tin Cá nhân Hàn Quốc (PIPC).

Chính sách này không phải hợp đồng và không giới hạn bất kỳ quyền bắt buộc nào của bạn theo pháp luật hiện hành. Chính sách được điều chỉnh bởi pháp luật áp dụng cho nhà phát hành và, khi bắt buộc, pháp luật nơi bạn cư trú.

<a id="vi-document-status"></a>

### 32. Phiên bản, ngày hiệu lực và ngôn ngữ

**Phiên bản 1.0**, có hiệu lực và cập nhật lần cuối ngày 30 tháng 12 năm 2026. Đây là Chính sách cho Civimorph: Merge & Evolve phiên bản 2.0.0 cho Android và thay thế mọi phiên bản trước đó của Chính sách này cho Trò chơi. Chính sách mô tả các tích hợp Google Play chính thức và thực tiễn dữ liệu cục bộ trong cấu hình phát hành hiện tại. Trước khi bật dịch vụ, SDK, tính năng thanh toán, mạng quảng cáo hoặc xử lý dữ liệu mới, chúng tôi sẽ cập nhật Chính sách này và khai báo An toàn dữ liệu trên Google Play, đồng thời xin sự đồng ý khi pháp luật yêu cầu.

Chính sách này được công bố tại [www.tinkerfern.work/vi/privacy/civimorph](https://www.tinkerfern.work/vi/privacy/civimorph) (tiếng Việt) và [www.tinkerfern.work/privacy/civimorph](https://www.tinkerfern.work/privacy/civimorph) (tiếng Anh). Trang Chính sách quyền riêng tư trong trò chơi có nút mở Chính sách trực tuyến này. Phiên bản tiếng Anh và tiếng Việt được dự định tương đương và cập nhật cùng nhau. Nếu có sự không nhất quán và pháp luật hiện hành cho phép, phiên bản tiếng Anh được ưu tiên.

Đối với câu hỏi hoặc yêu cầu về quyền riêng tư, hãy liên hệ [qingxun5201314@gmail.com](mailto:qingxun5201314@gmail.com) hoặc dùng [trang liên hệ](https://www.tinkerfern.work/contact).
