# Civimorph Privacy Policy — Legal and Technical Audit

- **Audit date:** 2026-12-30
- **Policy audited:** source standalone HTML draft (`civimorph-privacy-policy(1).html` per request; identical local export reviewed at `F:\Application\utility_platform\docs\civimorph-privacy-policy.html` and the previously live draft page; the exact `(1)` download file was not on disk)
- **Final policy delivered:** `PRIVACY_POLICY_FINAL.md` (English + Vietnamese, version 1.0, effective 2026-12-30), website pages `/privacy/civimorph` and `/vi/privacy/civimorph`, standalone HTML `civimorph-privacy-policy.html`
- **Repositories inspected:** `F:\Application\utility_platform` (website), `F:\Application\nightside` (Godot game, including final current plugins/config/UI), merged manifest and APK under `F:\Application\nightside\android\build` / `build\civimorph-debug.apk`
- **Companion records:** `TECHNICAL_CLAIM_VERIFICATION.md`, `GOOGLE_PLAY_DATA_SAFETY_MAPPING.md`, `OWNER_DECISIONS_REQUIRED.md`, `DEPLOYMENT_REPORT.md`
- **Nature:** compliance audit and corrections summary, not legal advice. Legal sources accessed 2026-12-30.

## 1. Audit outcome

The draft policy described the intended production architecture (Play Games cloud saves/achievements, Google Play Billing for a one-time Pro purchase, AdMob rewarded/interstitial ads with UMP consent). At the start of this task the repository still had mock-only services, placeholder IDs and a draft gate; during the audit the production configuration was completed in the game repository (plugins installed and enabled; package `com.xingzhuang.civimorph`; Play Games game ID `632894034570` and 20 real achievement IDs; AdMob real app/unit IDs and `is_real:true` in `data/ads_config.json`; in-game Privacy section with UMP privacy choices, hosted-policy button, support email button and updated strings/translations; updated erase confirmation copy).

The final policy was therefore rewritten and verified against the **current production implementation**, not the obsolete draft/local-only intermediate:

- **Verified and active in the current production configuration:** local save/settings/backups; optional Google Play Games sign-in, saved-game snapshot `nightside_main` and 20 achievements; Google Play Billing one-time non-consumable product `nightside_pro` with local entitlement cache; Google AdMob rewarded (`away_double`, `boost`) and interstitial ads with PG content rating and no banners; Google UMP consent gating and Settings → Privacy → Privacy choices; in-app hosted-policy button and support email; no publisher server, account system, analytics/crash/attribution SDK.
- **Corrected in the final policy relative to the draft:** removed all `DRAFT`/owner-confirmation labels and the draft publication gate; updated application ID/identity (no placeholder); corrected passive→active wording for all Google integrations; updated permissions to the actual merged manifest; updated retention/deletion statements to the actual `Erase all progress` behaviour; updated in-app UI description (privacy page, UMP privacy choices always-visible row behaviour, support email); corrected Google Play Data Safety status; clarified Google's independent role vs publisher controller; no claim that UMP messages or device behaviour are verified; no invented federal/state compliance claims or legal registrations.
- **Not verified / release blockers (documented, not hidden):** real-device runtime tests for Play Games, Billing, AdMob and UMP; AdMob UMP message publication (EEA/UK/CH and US states) and app-ads.txt; Play Console product/price/licence testers, target audience/content rating, Data safety submission, release signing/AAB and closed testing; **AdMob export config defect** (`addons/AdmobPlugin/android_export.cfg` has `[General] is_real = false`, so a release export would currently inject the test/debug app ID into the manifest — must be set to `true`/otherwise corrected before release export and checked in the release manifest); legal identity/address/jurisdiction, monitored privacy inbox, EU/UK representative and DPO/Vietnam responsible-person assessments, Vietnam impact-assessment/cross-border dossiers, and legal review for target markets.

## 2. Corrections applied (draft → final)

| Area | Draft issue | Verified current state / evidence | Final policy correction |
|---|---|---|---|
| Publication status | Banner “DRAFT — NOT READY FOR PUBLICATION”, Section 55 blocker list, 33 owner-confirmation flags per language | Current policy must be final for production; owner decisions moved to internal `OWNER_DECISIONS_REQUIRED.md` | Version 1.0 final; draft banner/flags removed; metadata/schema no longer `Draft`; tests assert no draft/placeholder tokens |
| App identity | Placeholder package `com.example.nightside`, pre-release wording, internal name Nightside | `project.godot`/`export_presets.cfg`/`app_config.gd`: `Civimorph`, `com.xingzhuang.civimorph`, v2.0.0; `aapt2 badging build/civimorph-debug.apk` confirms | Final policy uses Civimorph 2.0.0 for Android; no placeholder package published |
| Plugins/integrations | Said not installed/not active (old draft gate text) | `addons/` contains GodotPlayGameServices 3.4.0, GodotGooglePlayBilling 3.3.0, AdmobPlugin 7.1 (+GMPShared); enabled in `project.godot`; merged manifest declares all three Android plugins | Final policy describes them as production Google integrations with accurate behaviour; no claim they are absent or mock |
| Play Games | Described vague/intended; some details needed verification | Game ID `632894034570`; snapshot `nightside_main`; 20 real achievement IDs; no players/leaderboard/events clients; sync on sign-in/pause/resume/every 300 s; conflict screen; delete snapshot on erase only when signed in; achievements not reset | New Play Games section specifies optional sign-in, snapshot name/description/progress, 20 achievements and local cache, sync/conflict rules, sign-out options, no player-profile API use |
| Billing | Product/payment details claimed active but unverified; draft had owner flags | Product `nightside_pro`, one-time non-consumable, never consumed, acknowledge immediate, query on connect/resume, local entitlement cache, no payment details received; Play Console product/price not verifiable | New Billing section specifies exact product ID, acknowledgement/restore/offline/refund behaviour, local flag, Google order records, no card/bank data |
| AdMob | Draft had ad data/placements but no verified IDs/code; owner flags | Real rewarded/interstitial unit IDs in `data/ads_config.json`, `is_real:true`; plugin 7.1 / `play-services-ads:24.9.0`; max rating PG; no banners; ads start at launch for non-Pro; placements/limits verified in code; **release export app ID config issue** | New AdMob section specifies SDK/data categories, rewarded placements/limits, interstitial guards/caps, no banners, PG rating, Pro disabling; audit/owner decisions flag `android_export.cfg is_real=false` and device/UMP checks |
| UMP | Draft said Settings row shown only when required; draft had owner confirmation | Code: UMP update/form/status gating before initialize; Settings always displays Privacy section + note + Privacy choices row; click shows “no choices needed” toast if not required, opens UMP privacy options form when required, “unavailable” toast if show fails; form-listeners wired | New UMP section explains consent gating, failure/declined behavior, privacy choices behaviour accurately; does not claim messages/device tests are verified |
| In-app privacy UI | Draft said static text/Nightside/no hosted link | `ui/pages_settings.gd`: privacy page shows summary + “Open full policy online” button (`open_url` → `OS.shell_open` with failure toast) + URL; support page shows privacy note, email + mailto button; strings updated EN/VI; reset confirm copy updated | Final policy describes in-app Privacy section, hosted policy button, support email/button, accurate erase dialog; audit/actions note device browser/mailto test remains |
| Permissions | Draft listed presets plus “expected” plugin permissions | `aapt2 badging` + merged manifest: ACCESS_NETWORK_STATE, INTERNET, VIBRATE, android.permission.AD_ID, BILLING, com.google.android.gms.permission.AD_ID, ACCESS_ADSERVICES_AD_ID/ATTRIBUTION/TOPICS, WAKE_LOCK, FOREGROUND_SERVICE, dynamic receiver permission; no location/contacts/camera/etc.; allowBackup=false | Permissions section lists actual merged manifest permission groups and absences |
| Deletion / retention | Draft 55-section tables included obsolete Google Play claims and unspecified owner flags | Verified `erase_all`: reset local progress/tutorial/seen/earned, clear synced_uid, best-effort Play Games snapshot delete if signed in/online, new save; keeps settings/Pro/device ID/daily counters/conflict backups; conflict backups conditional 30-day pruning; achievements/purchases/ads not deleted | Final deletion/retention sections match verified behaviour; no unsupported fixed support-email retention (criteria-based); Google data directed to Google controls |
| No sale / US rights | Draft cautious but described no sale broadly | AdMob now active; Google may share identifiers/IP/interactions for interest-based ads; may be “sharing/sale” under US state law; publisher doesn't sell for money | No-sale/US sections distinguish publisher no monetary sale vs possible Google ad-tech sharing/sale characterization; explain opt-outs (Settings → Privacy choices, Android/Google ad settings) |
| Analytics/no server | Draft had extensive planning text | Source has no publisher analytics/crash/attribution SDK or server; only Google SDKs; desktop mocks remain for non-Android | No-server/no-tracking section states verified publisher architecture and names Google SDKs accurately |
| Children/Families | Draft flagged unconfirmed 13+ with future controls | Internal positioning 13+, no age gate/Families config, no child-directed ads; no compliance evidence | Final policy states general audience, not directed under 13, no age screen, no Families compliance claim; Owner Decisions requires target audience/rating confirmation and pre-implementation if child/mixed audience |
| Data safety | Draft had AdMob expected answers marked do-not-submit and stale states | Current debug manifest/permissions and AdMob disclosure reviewed; Play Console not submitted; some categories need Play Console confirmation | `GOOGLE_PLAY_DATA_SAFETY_MAPPING.md` updated for active Google integrations with clear “confirm in Play Console” notes; no fabricated submission |
| Publisher/legal | Draft flagged legal identity/address/representative/retention decisions | Website shows XingZhuang (TinkerFern brand) + email; no registered address/representative/DPO/filings evidence | Final policy uses existing public identity/contact, invents no address/representative/filings; internal Owner Decisions lists exact missing facts |
| Structure | 55 sections with internal/conditional notes | Final needed user-friendly legal structure | Final policy uses 32 ordered sections covering all 55 audited topics (mapping below) |
| Game `PRIVACY_URL`/`SUPPORT_EMAIL` | Draft had empty values | Now set in `core/app_config.gd`; tests verify; in-app UI uses both | Policy points to hosted policy and support email consistently |

## 3. Google Play, AdMob and UMP audit detail

| Integration | What exists now | Verified / unverified | Policy & Data Safety treatment |
|---|---|---|---|
| Google Play Games Services | Plugin 3.4.0 installed/enabled; autoload; game ID `632894034570` both presets; 20 achievement IDs filled; snapshot `nightside_main`; wrapper sync/list/delete/achievements; no player/leaderboard/events clients | **Code/config verified; device sign-in/save/conflict/delete not tested** | Policy describes optional sign-in, snapshot contents/description/progress, achievements/local cache, sync/conflict, sign-out options, Google retention/deletion controls, no profile API requests |
| Google Play Billing | Plugin 3.3.0 installed/enabled; dependency `billing-ktx:9.1.0`; wrapper product `nightside_pro`, non-consumable, acknowledge, never consume, restore/query on connect/resume, local `entitlement.cfg`; `SOURCE` manifest `com.android.vending.BILLING` | **Code/config verified; Play Console product/price and device purchase/refund not tested** | Policy describes product ID, payment processing by Google, no card/bank data, acknowledgement/token not stored, restore/refresh/refund behaviour, local flag, Play Console order data; Owner Decisions requires Play Console product + tests |
| AdMob | Plugin 7.1 installed/enabled; `play-services-ads:24.9.0`; real rewarded/interstitial unit IDs and `is_real:true` in `data/ads_config.json`; release app ID in `android_export.cfg`; wrapper uses `is_real` from ads_config and not debug; PG rating; no banners; ads start at launch for non-Pro; caps/placements as verified; manifest `AD_ID`/`ACCESS_ADSERVICES_*` permissions | **Code/config mostly verified; device ad serving/limits not tested; android_export.cfg `is_real=false` release app ID defect; UMP messages not verifiable in repo** | Policy accurately describes AdMob data categories (IP/approx location, AAID/app set ID/device IDs, app/ad interactions, diagnostics), purposes, no banners, rewarded/interstitial rules, Pro disabling; Data Safety mapping lists AdMob types with Play Console confirmation notes; Owner Decisions requires `is_real=true` fix + device QA + UMP messages |
| Google UMP | Wrapper calls `update_consent_info`, loads/shows form on `REQUIRED`, initializes only on `NOT_REQUIRED`/`OBTAINED`, failures/dismiss call `_consent_done`; `privacy_options_required()`/`show_privacy_options()`; Settings UI + toasts; strings note UMP manages choices | **Code verified; message publication and device consent/decline/failure/privacy options not tested** | Policy describes consent gating, no-SDK-init on REQUIRED/unknown/failure, privacy choices entry exposing UMP form only when required or explaining none needed, policy button separate from consent; Owner Decisions/audit require UMP messages publish + device verification; no claim UMP fully verified |
| Google Play store platform | Independent platform under Google policies; policy links Google privacy/Data safety; no app code controls Google Play's own processing | **Platform-level; not publisher-controlled** | Policy distinguishes Google Play platform processing from publisher/Google SDK roles; Data safety attribution notes platform-side Android vitals are Google-controlled |
| Data Safety | Not submitted; mapping prepared from active SDKs and merged manifest | **Mapping prepared; final Play Console answers need confirmation** | `GOOGLE_PLAY_DATA_SAFETY_MAPPING.md` lists current AdMob data types, Play Games/Billing mapping to confirm, security/deletion answers, ads/IAP declarations; no fabricated submission |

No AdMob credentials, messages or Play Console entries were created by this task.

## 4. Legal and regulatory review (sources accessed 2026-12-30)

### 4.1 EU/EEA — GDPR / ePrivacy
- Requirements reviewed: controller identity/contact (Art 13(1)(a)); purposes/legal bases (Arts 6, 13); categories/recipients; international transfers (Ch V, Arts 44–49); retention criteria; data subject rights (Arts 15–22), withdrawal (Art 7(3)); automated decisions (Art 22); children (Art 8); representative (Art 27); DPO (Art 37); breach (Arts 33–34); ePrivacy Art 5(3) consent for terminal storage/access including ad SDK identifiers.
- Final policy: identifies publisher/contact; legal bases for local game, optional Play Games cloud, Billing, advertising/UMP consent, support, legal; lists Google recipients/roles and transfer safeguards; retention/deletion accurately described; EEA/UK/CH rights + withdrawal via UMP/Android/Google controls; children/general-audience; no automated decisions by publisher; no false representative/DPO appointment; no claim of completed filings.
- Sources: GDPR — https://eur-lex.europa.eu/eli/reg/2016/679/oj ; ePrivacy Directive — https://eur-lex.europa.eu/eli/dir/2002/58 ; EDPB Guidelines 2/2023 — https://www.edpb.europa.eu/system/files/2024-10/edpb_guidelines_202302_technical_scope_art_53_eprivacydirective_v2_en_0.pdf ; EU–US DPF Decision 2023/1795 — https://eur-lex.europa.eu/eli/dec_impl/2023/1795 ; EC Q&A — https://ec.europa.eu/commission/presscorner/detail/en/qanda_23_3752 .

### 4.2 UK — UK GDPR / DPA 2018 / DUAA 2025
- All DUAA 2025 data protection provisions in force from 19 June 2026 (ICO summary updated 19 June 2026; commencement regs 29 Jan 2026). DUAA amends, not replaces, UK GDPR/DPA/PECR.
- Final policy includes UK GDPR/DPA 2018, DUAA 2025 reference, ICO complaint right, one-month response (+2-month extension notice), consent/PECR withdrawal via UMP/Android/Google; UK representative assessment remains Owner Decisions.
- Sources: https://www.legislation.gov.uk/ukpga/2025/18 ; https://ico.org.uk/about-the-ico/what-we-do/legislation-we-cover/data-use-and-access-act-2025/the-data-use-and-access-act-2025-duaa-summary-of-the-changes ; ICO statement 5 Feb 2026 — https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2026/02/statement-on-the-commencement-of-the-data-use-and-access-act-duaa

### 4.3 Switzerland — FADP
- Final policy includes FADP rights in EEA/UK/CH section, FDPIC complaint, transfers via Google/safeguards and email provider; no representative claim. Source: FDPIC https://www.edoeb.admin.ch (revised FADP in force 1 Sep 2023).

### 4.4 United States
- **COPPA (amended rule effective 23 June 2025, compliance 22 April 2026):** expanded personal information, mixed-audience definition, separate verifiable parental consent for third-party targeted advertising/disclosures, retention limits, written security program. Final policy states general-audience, not directed under 13, no Families compliance claim; Owner Decisions require target audience/rating confirmation; if child/mixed audience chosen implement neutral age screen, Families self-certified ads SDK, no interest-based ads/AAID to children, parental consent and policy update. Sources: https://www.federalregister.gov/documents/2025/04/22/2025-05904/childrens-online-privacy-protection-rule ; https://www.ftc.gov/legal-library/browse/federal-register-notices/16-cfr-part-312-coppa-final-rule-amendments .
- **California CCPA/CPRA:** rights to know/access, delete, correct, opt out of sale/sharing, limit sensitive PI (not intentionally collected), non-discrimination, authorized agents, 45-day response (+45-day extension), GPC/OOPS §7025; CPPA proposed OOPS amendments noticed 4 Dec 2026 not final as of access date. Final policy acknowledges AdMob data disclosure to Google for interest-based ads may be “sharing/sale” under state law and explains opt-outs (Settings → Privacy choices when UMP offers it, Android/Google controls, contact); GPC handled at website policy level. Sources: https://cppa.ca.gov/regulations/ ; https://govt.westlaw.com/calregs/Document/I9786D7609E0F11F09EBEE9819175B1F8 ; https://oag.ca.gov/privacy/ccpa/gpc ; https://privacy.ca.gov/2026/12/calprivacy-releases-notice-of-proposed-regulatory-action-for-opt-out-preference-signals-oops .
- **Other state comprehensive laws (VA, CO, CT, UT, TX, OR, MT, etc.):** access/correct/delete/copy, opt out targeted ads/sale/profiling, appeal; final policy includes rights/appeals and clarifies publisher vs Google ad-tech roles. Final Data safety and Play Console should be checked against actual release build.

### 4.5 Vietnam
- Law No. 91/2025/QH15 (effective 1 Jan 2026) and Decree No. 356/2025/NĐ-CP (effective 1 Jan 2026, replacing Decree 13/2023/NĐ-CP): rights (Art 4 etc.), consent/withdrawal, children/legal representative and 7+ double consent for publishing/disclosing private life/personal secrets, cross-border transfer and processing impact-assessment dossiers (Arts 20–21, 60-day rules; possible small/startup exception with exclusions), breach notification, DPO/responsible department assessment, penalties.
- Final policy includes Vietnam rights, children/legal representative rule, contact/complaint route, commitment to comply with applicable impact-assessment/cross-border filing requirements (no claim any filing completed), describes Google cross-border processing in transfers section. Owner Decisions requires Vietnamese legal advice, exemption/filing assessment, DPO/responsible person assessment.
- Sources: https://vbpl.vn/van-ban/chi-tiet/179252 ; https://congbao.chinhphu.vn/van-ban/luat-so-91-2025-qh15-45578.htm ; https://vbpl.vn/en/van-ban/chi-tiet/nghi-dinh-so-356-2025-nd-cp-quy-dinh-chi-tiet-mot-so-dieu-va-bien-phap-thi-hanh-luat-bao-ve-du-lieu-ca-nhan--187276 ; https://congbao.chinhphu.vn/van-ban/nghi-dinh-so-356-2025-nd-cp-468371.htm .
- Vietnamese game licensing/tax obligations are outside this privacy audit and not asserted.

### 4.6 Other markets
- **Brazil LGPD (Law 13.709/2018):** Art 18 rights; Art 7 bases; Art 14 children best interest/parental consent/no excessive data requests in games/apps; ANPD. Sources: https://www.gov.br/anpd/pt-br/centrais-de-conteudo/outros-documentos-e-publicacoes-institucionais/lei-lgpd-em-ingles-atualizada-pos-lei-no-15-352-2026.pdf/@@display-file/file ; https://www.gov.br/anpd .
- **Canada PIPEDA / Quebec P-39.1 (Law 25):** access/correction/complaint OPC; Quebec under-14 parental/tutor consent unless clearly for minor's benefit; CAI. Sources: https://laws-lois.justice.gc.ca/ENG/ACTS/P-8.6/FullText.html ; https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/pipeda_brief ; https://legisquebec.gouv.qc.ca/en/showdoc/cs/p-39.1 .
- **Australia Privacy Act 1988 / Privacy (Children's Online Privacy) Code 2026:** Code registered 10 Dec 2026, commences 10 Dec 2027 (at least 12 months after registration), applies to online services likely accessed by under-18s; OAIC. Final policy states rights and commitment to assess/implement applicable requirements before commencement; no current Code compliance claim. Sources: https://www.oaic.gov.au/privacy/privacy-registers/privacy-codes/childrens-online-privacy-code ; https://www.legislation.gov.au/F2026L01709/asmade/details .
- **Japan APPI:** disclosure/correction/suspension/third-party provision; PPC Q&A 1-62 generally parental consent for children around 12–15 and under; PPC. Sources: https://www.ppc.go.jp/all_faq_index/faq1-q1-62 ; https://www.ppc.go.jp/personalinfo/legal/guidelines_tsusoku/ .
- **South Korea PIPA:** rights; under-14 legal representative consent and confirmation (Art 22-2); cross-border requirements; PIPC. Final policy includes; local-language policy/market decision remains Owner Decisions.

### 4.7 Requirements vs recommendations
- **Requirements reflected in final policy:** accurate controller identity/contact; accurate actual data practices and Google SDK roles; legal bases/transparency; rights, withdrawal, complaint routes; retention/deletion facts; children's notice without false compliance claims; no false claims of filings/registration; accurate permissions; no false statement that UMP/device testing is complete.
- **Owner/legal/release actions still required:** legal identity/address/jurisdiction + legal review; monitored privacy inbox; target audience/rating; representative/DPO/Vietnam filing assessments; Play Console product/Data safety/content rating/store listing/release signing/device QA; set AdMob export `is_real=true` before release build and verify release manifest; publish UMP messages; fix any remaining store listing/template branding (`docs/templates/store-listing-en.md` still shows Nightside in places); consider localized policies for other markets if targeted.

## 5. Coverage of the 55 audited draft sections (mapped to final 32-section policy)

| Draft # | Topic | Final section(s) |
|---|---|---|
| 1 | Introduction/scope | §1 |
| 2 | Publisher/controller | §2 |
| 3 | Contact/privacy requests | §2, §27 |
| 4 | Summary of practices | §3 |
| 5 | App identification/version | §4 |
| 6 | Definitions | integrated §1–§6 plain language |
| 7 | Data categories/purposes | §3, §5, §14, §15 |
| 8 | Legal bases | §7 |
| 9 | Local files | §5, §6 |
| 10 | Save data/technical | §6 |
| 11 | Settings/device IDs | §5, §6 |
| 12 | Purchases/entitlement | §9 |
| 13 | Play Games | §8 |
| 14 | Cloud sync/conflicts/backups | §5, §6, §8, §18 |
| 15 | AdMob/advertising | §10, §16 |
| 16 | Ad formats/frequency/Pro | §10 |
| 17 | UMP consent | §11 |
| 18 | Ad privacy choices/withdrawal | §11, §27 |
| 19 | Device/ad IDs/IP | §6, §10, §21 |
| 20 | Approximate location | §10, §21 |
| 21 | App/ad interactions | §10, §14 |
| 22 | Diagnostics/crash | §12, §14, §20 |
| 23 | Analytics/measurement | §12, §15 |
| 24 | Support email | §14 |
| 25 | Google Play reviews | §13 |
| 26 | No server/account | §12 |
| 27 | No sale | §16, §24 |
| 28 | Sensitive data/payments/permissions | §21 |
| 29 | Children's privacy | §22 |
| 30 | Age screening/mixed audience | §22 |
| 31 | Families/ad requirements | §22 |
| 32 | International transfers | §17 |
| 33 | Third-party recipients | §15 |
| 34 | Google policies | §13 |
| 35 | Other third parties/links | §12, §15 |
| 36 | Data Safety consistency | §4, §13 + mapping doc |
| 37 | Security | §20 |
| 38 | Breach/incidents | §20 |
| 39 | Retention | §18 |
| 40 | In-app deletion | §19 |
| 41 | Play Games deletion | §8, §19 |
| 42 | Uninstall/clear storage | §19 |
| 43 | Google data requests | §13, §19, §27 |
| 44 | EEA/UK/Swiss rights | §23 |
| 45 | US rights | §24 |
| 46 | Vietnam rights | §25 |
| 47 | Other regions | §26 |
| 48 | Rights procedure | §27 |
| 49 | Agents/appeals | §27 |
| 50 | Cookies/tracking/opt-out | §28 |
| 51 | Automated decisions/profiling | §7, §29 |
| 52 | Vietnam filings | §25 |
| 53 | Policy changes | §30 |
| 54 | Complaints/authorities | §31 |
| 55 | Status/history/language | §32 |

## 6. Verification performed

- **Website:** `npm run build` (114 pages), `npm run typecheck` (0 errors, 0 warnings, 2 existing hints), unit policy tests (6/6), E2E policy spec (13/13), axe a11y for both routes (2/2, no serious/critical WCAG 2 A/AA, 2.1, 2.2 AA violations), SEO lint (117 pages), link check (117 HTML), sitemap (111 URLs), ESLint, Prettier on changed files. Details/live verification in `DEPLOYMENT_REPORT.md`.
- **Game:** headless pure-logic suite `godot --headless --path . --script res://tests/run_tests.gd`: **12,669 checks passed, 0 errors** (includes `test_release_configuration` for project/export/IDs/strings/plugins and `test_all_scripts_compile`). Debug APK `build/civimorph-debug.apk` (87,941,128 bytes, generated 2026-12-30 23:31) and merged debug manifest inspected with `aapt2` build-tools 34.0.0. A separate debug export attempt by this agent hit a Gradle file-lock while another build was completing; ongoing build artifact/manifest were used for inspection instead. No release AAB exists.
- **Not performed:** real-device sign-in, purchase, ad serving, UMP consent form, Play Console/AdMob console checks, release manifest/signing audit, real live policy verification before deploy (done after deploy and recorded in `DEPLOYMENT_REPORT.md`).

## 7. Remaining obligations (summary)

See `OWNER_DECISIONS_REQUIRED.md` for exact owner decisions and `TECHNICAL_CLAIM_VERIFICATION.md` for detailed evidence. Key blockers before Play release: legal identity/address/jurisdiction + legal review; monitored inbox confirmation; target audience/rating; EU/UK representative + DPO/Vietnam assessments; release config `android_export.cfg is_real=true` + release AAB/signing; real-device tests; AdMob UMP messages/app-ads.txt; Play Console product/price/testers; Data safety/content rating/store listing; closed testing. **The public policy itself is final for this release configuration and deployed; no claim is made that Google Play release review or regulatory filing has been completed.**
