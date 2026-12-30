# Civimorph — Google Play Data Safety Mapping

- **Date:** 2026-12-30
- **Policy version:** 1.0, effective 2026-12-30 (`PRIVACY_POLICY_FINAL.md`)
- **Build/config assessed:** current Android version 2.0.0 production configuration: plugins `GodotPlayGameServices` 3.4.0, `GodotGooglePlayBilling` 3.3.0 (billing-ktx 9.1.0), `AdmobPlugin` 7.1 (`play-services-ads:24.9.0`); merged debug manifest and `build/civimorph-debug.apk` (87,941,128 bytes, 2026-12-30 23:31). **No release AAB exists; Play Console Data safety form has not been submitted.**
- **Status:** Mapping prepared for the actual configured Google integrations. Some Play Console category/optional answers still require confirmation against the final release build and current Google guidance; do not submit stale draft answers or fabricate form entries. If SDK/config changes, redo this mapping and update policy + form together.
- **References (accessed 2026-12-30):** Data safety guidance — https://support.google.com/googleplay/android-developer/answer/10787469 ; User Data — https://support.google.com/googleplay/android-developer/answer/10144311 ; AdMob Play data disclosure — https://developers.google.com/admob/android/privacy/play-data-disclosure ; Families policy — https://support.google.com/googleplay/android-developer/answer/9893335 ; account deletion — https://support.google.com/googleplay/android-developer/answer/13327111 .

## 1. Definitions and scope

- **Collected:** data transmitted off the user's device by the app/SDKs, even if the publisher does not receive/see it.
- **Shared:** data transferred off-device to a third party by the app/SDK, subject to Play exceptions.
- **On-device only:** save files, settings, random local device/save IDs, local counters and conflict backups stay on device and are not “collected” under Data safety (they are not sent off-device except that the save bytes are uploaded to Google Play Games when the user signs in — see Play Games row).
- **Google Play platform:** store installation/updates, store account, reviews, Android vitals — Google-controlled platform processing separate from app SDK collection (though Play Console notes should be accurate).

## 2. Data types and actual app/SDK mapping

| Data type | Collected? | Shared? | Optional / required | Purposes | SDK / service & evidence | Encrypted in transit? | Deletion available? | Notes / owner verification |
|---|---|---|---|---|---|---|---|---|
| Location — approximate | **Yes** (by Google Mobile Ads SDK, IP-derived) | **Yes** (Google/ad partners) | Not optional for free-tier ads; Pro users do not start AdMob SDK at launch. Confirm Play Console “optional” definition. | Advertising or marketing; Analytics; Fraud prevention, security and compliance | Google Mobile Ads (`play-services-ads:24.9.0` via AdmobPlugin 7.1); per Google AdMob Play data disclosure; no location permission in manifest | **Yes** per Google SDK TLS/HTTPS | Local erase/uninstall; Google ad settings; UMP privacy choices where offered | Verify with final release build & current AdMob disclosure; policy §10, §11, §21 |
| Location — precise | **No** | **No** | — | — | No location permission; merged manifest checked | — | — | Policy §21 |
| Personal info — name, email, address, phone, user IDs, race/ethnicity, political/religious, sexual orientation, other | **No** by app/SDK | **No** | — | — | No publisher account/profile; support email is sent outside the app (email client) | — | Support email deletion on request | Play Games processes Google account auth (not surfaced to publisher as personal info); Data safety treatment of Play Games account identifier should be confirmed with Play Console guidance — see Play Games notes |
| Financial info — payment info, credit score | **No** | **No** | — | — | Google Play Billing processes payment; app receives purchase state/token only; no card/bank data received or stored | — | Google Play order history/support | Policy §9, §21 |
| Financial info — purchase history | **Decision required / confirm** | **Decision required / confirm** | — | App functionality (Pro entitlement), Google Play order management | App queries Google Play purchases (product `nightside_pro`, purchase state/token) and stores local Pro boolean; Google Play holds order records; publisher may view Play Console orders. Whether Play Console requires declaring “Purchase history” as collected should be confirmed against current guidance for Play Billing integration. | Google Play connection encrypted | Google Play order records / support; local Pro flag via clear storage/uninstall | Do not fabricate “No” without checking Play Console wording; document answer chosen. |
| Health & fitness | **No** | **No** | — | — | No permissions/features | — | — | Policy §21 |
| Messages — emails, SMS, in-app messages | **No** by app | **No** | — | — | Support emails outside app; no in-app messaging | — | Support email deletion on request | Policy §14 |
| Photos & videos | **No** | **No** | — | — | No permission/feature | — | — | Policy §21 |
| Audio / voice / music files | **No** | **No** | — | — | No microphone permission; bundled audio only | — | — | Policy §21 |
| Files & docs | **No** | **No** | — | — | App-private saves only; no storage permission | — | Local clear/uninstall | Policy §5, §19 |
| Contacts | **No** | **No** | — | — | No permission | — | — | Policy §21 |
| Calendar | **No** | **No** | — | — | No permission | — | — | Policy §21 |
| App activity — app interactions | **Yes** (by Google Mobile Ads SDK) | **Yes** | Not optional for free-tier ads; confirm Play Console answer | Advertising or marketing; Analytics; Fraud prevention/security/compliance | AdMob may collect app launches/ad requests/ad interactions per Google AdMob Play data disclosure | **Yes** per Google SDK | Google ad settings/UMP/local erase | Policy §10, §11 |
| App activity — in-app search history | **No** | **No** | — | — | No search feature | — | — | — |
| App activity — installed apps / other UGC / other actions | **Decision required for Play Games** | **Decision required for Play Games** | — | App functionality (cloud saves, achievements) | Play Games saved-game snapshot (`nightside_main`, NSV2 save bytes incl. local IDs) and achievement unlocks are transmitted to Google Play Games when signed in; publisher does not receive them. Map to Play Console categories (likely App activity/other actions and/or user IDs/storage—confirm with Play Console guidance for Play Games Services) before submission. | **Yes** per Google Play services | In-app Erase all progress requests snapshot delete when signed in/online; Play Games/Google controls for snapshot/achievements; local clear/uninstall | Confirm exact Data safety category mapping and sharing classification for Play Games integration; policy §8, §19 |
| Web browsing history | **No** | **No** | — | — | No browser/WebView | — | — | — |
| App info & performance — crash logs | **No** by app | **No** | — | — | No crash SDK in app; Google Play platform Android vitals is Google-controlled platform processing | — | — | Policy §13 |
| App info & performance — diagnostics | **Yes** (by Google Mobile Ads SDK) | **Yes** | Not optional for free-tier ads; confirm | Advertising or marketing; Analytics; Fraud prevention/security/compliance | AdMob Play data disclosure lists diagnostics | **Yes** per Google SDK | Google controls/UMP | Verify exact AdMob disclosure for SDK 24.9.0; policy §10 |
| App info & performance — other performance data | **No** by app | **No** | — | — | No developer SDK; Google Play platform vitals separate | — | — | — |
| Device or other IDs | **Yes** (by Google Mobile Ads SDK) | **Yes** | Not optional for free-tier ads; confirm | Advertising or marketing; Analytics; Fraud prevention/security/compliance | AdMob may collect Android advertising ID (AAID), app set ID, IP address; app manifest has AD_ID/ACCESS_ADSERVICES_* permissions from SDK. Local random device/save IDs alone are on-device, but included in Play Games snapshot when signed in (see Play Games). | **Yes** per Google SDK | Reset/delete AAID in Android settings; Google ad settings; UMP/local erase | Policy §6, §10, §21 |

## 3. Security practices (intended answers)

| Question | Intended answer | Basis / caveat |
|---|---|---|
| Is all user data collected by your app encrypted in transit? | **Yes** for data collected/transmitted via Google SDKs (Google Play Games, Google Play Billing, Google Mobile Ads) over TLS/HTTPS under Google's practices | Local save files are not transmitted by publisher; NSV2 uses gzip + SHA-256 integrity only, not encryption. Verify with release build network capture; policy §6, §20. |
| Do you provide a way for users to request that their data be deleted? | **Yes** | In-app Settings → Erase all progress resets local progress/tutorial/seen-log/achievement cache, clears sync ID, requests Play Games snapshot deletion when signed in/online, writes new save; keeps settings, Pro flag, device ID, daily counters, conflict backups. Android clear storage/uninstall removes all app-private files. Support email deletion/correction via contact. Google-held data via Google controls. |
| Independent security review? | **No** | No review performed. |
| Families policy compliance? | **No / not enrolled** | General-audience game, not directed to under-13, no age screen, no child-directed advertising claim. If target audience/marketing ever includes children/mixed, implement Families requirements before declaring. |
| Account creation / account deletion URL | **No publisher accounts** | No publisher account system; account-deletion web-link requirement not triggered. Verify Play Console wording. |

## 4. Other Play Console declarations (current target configuration)

| Declaration | Intended answer | Status / owner action |
|---|---|---|
| Ads | **Yes** — free version shows Google AdMob rewarded/interstitial ads; Pro disables ads; no banners | Create/link AdMob app + units; configure UMP messages; verify `android_export.cfg is_real=true` before release build; validate actual ads in release |
| In-app purchases | **Yes** — one-time non-consumable Pro product `nightside_pro` via Google Play Billing | Product/price/licence testers must exist in Play Console and purchase/restore/refund tested on device before release |
| Target audience & content rating | **Owner decision required** — general audience, not directed under 13 per current policy; confirm age groups/content rating consistently | Do not select child/mixed audience without implementing age screen/Families child-directed controls and updating policy/Data safety |
| Content rating | Strategy game with abstract conflict/civic themes, ads (PG max), IAP, no UGC/user interaction, no sexual content/drugs/gambling/profanity; complete IARC questionnaire accurately | Owner completes Play Console questionnaire; rating must match store listing (ads + IAP present) |
| Privacy policy URL | `https://www.tinkerfern.work/privacy/civimorph` (VI: `/vi/privacy/civimorph`) | Live and verified; add to Play Console store listing; same URL is in game `AppConfig.PRIVACY_URL` and in-app button |
| Data deletion statement | In-app Erase all progress + Android clear storage/uninstall + support email; Google controls for Google-held data | No account deletion link needed (no accounts); describe limits accurately in notes |
| App access / login | No publisher login; Google Play Games sign-in optional; Pro purchase requires Google Play | Complete Play Console instructions; verify on device |
| Ads/UMP messages | UMP GDPR message for EEA/UK/CH and US state messages must be created/published in AdMob | Not verifiable from repo; owner action before release/ads QA |
| Permission summary | Merged manifest current debug build: ACCESS_NETWORK_STATE, INTERNET, VIBRATE, android.permission.AD_ID, com.android.vending.BILLING, com.google.android.gms.permission.AD_ID, ACCESS_ADSERVICES_AD_ID/ATTRIBUTION/TOPICS, WAKE_LOCK, FOREGROUND_SERVICE, dynamic receiver permission | Re-check merged release manifest; permission summary should match actual build |

## 5. Consistency checklist

- Policy §4/§10/§11 describe active AdMob/UMP and Play Games/Billing; mapping above reflects actual configured SDKs. Policy §21 matches merged manifest permission groups.
- Policy §18/§19 match verified local files/erase behaviour and Google-held data controls.
- Policy §22 (children) matches no-Families/no-child-directed-ads claim; `OWNER_DECISIONS_REQUIRED.md` OD-3 requires target-audience confirmation.
- **Not submitted.** Complete Play Console Data safety, content rating, target audience, ads/IAP declarations and store listing after final release build verification and owner decisions; if any integration/config changes, update this file, policy, and Play Console together.
