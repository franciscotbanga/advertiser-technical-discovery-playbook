# Mobile Measurement Partner (MMP) Checklist — AppsFlyer & Adjust

> **When to use:** Advertiser is running TikTok app-install or app-engagement campaigns. Mobile attribution is fundamentally different from web — events flow through an MMP (AppsFlyer, Adjust, Branch, Singular), NOT directly to TikTok.
>
> **Honest scope note:** Mobile attribution is a deep specialty. This checklist covers the most common failure modes; complex setups (e.g. cross-app attribution, advanced SKAdNetwork postbacks) need a mobile-attribution specialist.
>
> **Time:** ~30 minutes per advertiser.

---

## 1. MMP account & TikTok partnership

- [ ] Advertiser has an active AppsFlyer or Adjust account
- [ ] TikTok is enabled as an integrated partner in the MMP dashboard
  - **AppsFlyer:** Configuration → Integrated Partners → TikTok (Activate)
  - **Adjust:** Network setup → TikTok (Activate)
- [ ] App ID(s) registered in both the MMP and in TikTok For Business
- [ ] TikTok Ads account properly linked (advertiser_id matches both sides)

## 2. SDK installation in the app

- [ ] MMP SDK integrated in the iOS app (CocoaPods/SPM/Carthage)
- [ ] MMP SDK integrated in the Android app (Gradle)
- [ ] SDK initialized in `AppDelegate` (iOS) / `Application.onCreate` (Android) — BEFORE any tracking calls
- [ ] Dev key / API key correct (not test key in production)
- [ ] Latest SDK version (or within 2 minor versions of latest)

## 3. iOS 14.5+ ATT (App Tracking Transparency)

- [ ] ATT prompt implemented and shown at appropriate time
- [ ] `NSUserTrackingUsageDescription` present in Info.plist
- [ ] MMP SDK respects ATT status (doesn't track IDFA when denied)
- [ ] App still functions if user denies ATT (no crash, no degraded UX)
- [ ] Documented strategy for users who deny ATT (rely on SKAdNetwork only)

## 4. SKAdNetwork (Apple's privacy-preserving attribution)

- [ ] `SKAdNetworkItems` in Info.plist includes TikTok's network ID (`238da6jt44.skadnetwork`, `7pj8xy682b.skadnetwork`, `cstr6suwn9.skadnetwork`)
- [ ] Conversion value model defined (TikTok recommends a model — not arbitrary)
- [ ] SKAN postbacks reaching TikTok within the 24-hour window
- [ ] AppsFlyer/Adjust SK4 (multi-postback) configured if using SKAN 4
- [ ] Conversion value mapping documented for the team

## 5. Postbacks & event mapping

- [ ] Standard events mapped to TikTok event names:
  - Install → `Install` (auto)
  - Purchase → `CompletePayment`
  - Registration → `CompleteRegistration`
  - Add to Cart → `AddToCart`
  - View Content → `ViewContent`
  - Subscription → `Subscribe`
- [ ] Revenue events include `value` and `currency` parameters
- [ ] In-app purchase events fire on PURCHASE confirmation (not on tap-to-buy)
- [ ] Postback URLs configured for each event you care about
- [ ] Test postback fired and confirmed received in TikTok Events Manager

## 6. Deep link & deferred deep link

- [ ] Universal Links (iOS) / App Links (Android) configured for TikTok ads
- [ ] OneLink (AppsFlyer) or Deeplink (Adjust) configured for TikTok campaigns
- [ ] Deferred deep linking works: user clicks ad → installs → opens app → lands on the right screen
- [ ] Re-engagement deep links route to relevant in-app screens
- [ ] All deep links tested with a real TikTok ad click flow (not just simulated)

## 7. Data quality & dedup

- [ ] No duplicate installs reported (check MMP install count vs TikTok-reported installs)
- [ ] Re-installs handled correctly (not counted as new installs)
- [ ] Cross-network click attribution working (if TikTok wins, no other network gets credit)
- [ ] Lookback windows match between MMP and TikTok (typically 7d click, 1d view)
- [ ] Match rate >70% for click-through installs

## 8. Reporting reconciliation

- [ ] TikTok Ads Manager install count ≈ MMP install count (within 10%)
- [ ] If significant gap: investigate whether MMP is filtering bots/fraud differently
- [ ] Revenue events match between MMP and TikTok
- [ ] Cohort analysis available in MMP (LTV by install date)

## 9. Known platform-specific gotchas

| Platform | Watch out for |
|---|---|
| **AppsFlyer** | "Re-engagement" vs "Re-attribution" windows — easy to mis-configure. Conversion event names are case-sensitive in S2S postbacks. |
| **Adjust** | Custom event tokens must match what TikTok expects — copy-paste errors common. SKAN setup separate from S2S. |
| **iOS 14.5+** | Many advertisers don't realize that without ATT consent, only SKAN data flows — if SKAN isn't set up, attribution is essentially broken. |
| **Android Privacy Sandbox** | Coming changes will affect Android attribution similarly to iOS — start watching for advertisers' readiness. |
| **In-app browser** | TikTok's in-app browser sometimes breaks deep links — needs special handling. |

## 10. Documentation links to share with advertisers

- AppsFlyer × TikTok integration guide: https://support.appsflyer.com/hc/en-us/articles/360001372285
- Adjust × TikTok integration guide: https://help.adjust.com/en/article/tiktok-for-business
- TikTok For Business mobile setup: https://ads.tiktok.com/help/article?aid=10000457
- SKAdNetwork docs: https://developer.apple.com/documentation/storekit/skadnetwork

---

## After the audit

```
MMP AUDIT — [Advertiser Name] — [Date]
MMP: AppsFlyer / Adjust / Branch / Singular / Other
App ID(s): __________
SKAN configured: yes / no / partial

CRITICAL (no attribution flowing):
- [ ]

HIGH (significant gaps in attribution):
- [ ]

MEDIUM (best practices):
- [ ]

iOS 14.5+ READINESS:
- ATT prompt: ✓ / ✗
- SKAN: ✓ / ✗ / partial
- Strategy for denied ATT: documented / not documented

NEXT STEPS:
- (mobile dev tickets, MMP dashboard changes, TikTok account changes)
```

---

## When to escalate to a mobile-attribution specialist

- Cross-app attribution scenarios (multi-app portfolios)
- Advanced SKAN 4 multi-postback setups
- Custom conversion value models that need TikTok-side review
- Suspected MMP bug (advertiser reports same data twice or 0)
- LAT (Limit Ad Tracking) edge cases on older iOS versions
