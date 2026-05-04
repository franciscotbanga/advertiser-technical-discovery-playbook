# Pixel Implementation Checklist

> **When to use:** After discovery, when you need to verify the TikTok Pixel is actually set up correctly on the advertiser's website. Run this BEFORE looking at server-side. Most "broken tracking" tickets are pixel-side.
>
> **How to verify:** TikTok Pixel Helper Chrome extension + view-source on the advertiser's pages. Live site, not staging.
>
> **Time:** ~20 minutes per advertiser.

---

## 1. Pixel installation

- [ ] Pixel snippet present in `<head>` of every page (not just checkout)
  - *If only on checkout: PageView and ViewContent are missing → no funnel attribution*
- [ ] Pixel ID matches what's configured in TikTok Events Manager
  - *Common mistake: copy-pasted pixel ID from another account/test pixel*
- [ ] No syntax errors in the snippet (TikTok Pixel Helper will flag these)
- [ ] Pixel loads BEFORE GTM or other tag managers if they manage other pixels (load order matters for race conditions)
- [ ] Only ONE TikTok pixel firing per page
  - *If multiple: every event gets sent twice → double-counted*
- [ ] No conflicting `ttq.load()` calls (some platforms install via app + customer also adds it manually)

## 2. PageView

- [ ] `ttq.page()` fires automatically on every page load
- [ ] Visible in TikTok Events Manager → Test Events tab when using `test_event_code`
- [ ] PageView fires AFTER the cookie consent banner (LGPD/GDPR compliance)

## 3. ViewContent (product/category pages)

- [ ] Fires on every product detail page
- [ ] Includes `content_id` matching the SKU/product ID
- [ ] Includes `content_name`, `content_type` (`'product'`)
- [ ] Includes `value` and `currency` if the page shows a price
- [ ] Does NOT fire on home page, listing pages, or non-product pages (use a different event for those)

## 4. AddToCart

- [ ] Fires on the actual click of "Add to Cart", not on page load
- [ ] Includes `content_id`(s) of items added
- [ ] Includes `value` (item price × quantity), `currency`
- [ ] Quantity reflected in `contents` array (not just count of items)
- [ ] Does NOT fire on cart page reload

## 5. InitiateCheckout

- [ ] Fires when the user starts checkout (clicks "Checkout" button)
- [ ] Includes full cart contents and total `value` + `currency`
- [ ] Fires BEFORE payment information is collected

## 6. CompletePayment (Purchase)

- [ ] Fires on the order confirmation page (post-payment)
- [ ] Does NOT fire on page reload (use idempotency / sessionStorage to prevent re-firing)
- [ ] Includes `value` = order total (decide: gross vs net vs subtotal — be consistent)
- [ ] Includes `currency` (ISO 4217: BRL, USD, MXN, EUR, etc.)
- [ ] Includes `contents` array with each purchased item: `content_id`, `quantity`, `price`
- [ ] Includes a unique `event_id` (order number is a good choice)
- [ ] `event_id` value is the SAME as what's sent server-side via Events API (for dedup)

## 7. CompleteRegistration (Lead)

- [ ] Fires on form submit success, not on form view or click
- [ ] Includes `event_id` if also sending server-side
- [ ] If hashed PII included: SHA-256 of normalized email/phone

## 8. Standard parameters across all events

- [ ] `event_id` present and unique per event instance
- [ ] `event_time` (if explicitly set) is Unix epoch SECONDS (not milliseconds)
- [ ] User identifiers (email, phone) — if sent — are SHA-256 hashed
- [ ] Email normalized: lowercased + trimmed BEFORE hashing
- [ ] Phone normalized: digits-only including country code BEFORE hashing
- [ ] No raw PII in any pixel call (this would be both rejected and a compliance violation)

## 9. Test environment

- [ ] `test_event_code` set during development → events go to "Test Events" tab in Events Manager
- [ ] `test_event_code` REMOVED in production → events flow to live attribution
- [ ] Production pixel is verified live in browser DevTools Network tab

## 10. Cookie consent integration (LGPD/GDPR)

- [ ] Pixel does NOT fire before user consent
- [ ] Consent state correctly read by the consent banner provider (OneTrust, CookieYes, Cookiebot, etc.)
- [ ] User opt-out triggers pixel disable for that session
- [ ] Documented in privacy policy

## 11. Cross-checks

- [ ] TikTok Events Manager → "Diagnostics" tab — no critical warnings
- [ ] Match rate (Events Manager → Overview) is acceptable (>50% is healthy for hashed PII)
- [ ] Event delivery rate >95% in last 7 days
- [ ] No events flagged as "duplicate" by TikTok's dedup system

## 12. Known platform-specific gotchas

| Platform | Watch out for |
|---|---|
| **Shopify** | Default app installation may use older pixel snippet — verify version. Customer Events API in Shopify can double-fire. |
| **Vtex** | Custom checkout often skips standard ttq calls — needs manual integration in checkout-vtex-spa-ui-i18n. |
| **Nuvemshop** | TikTok app from Nuvemshop store sometimes doesn't pass `event_id` — verify before claiming dedup works. |
| **WooCommerce** | Conflict with WC's `wc_add_to_cart_message_html` — AddToCart can double-fire on Ajax cart updates. |
| **Webflow** | No native server-side option — Events API requires external integration (Stape, Cloudflare worker). |
| **GTM** | Triggers based on dataLayer must include event_id from a reliable source (order ID, not random) |

---

## After the audit

Document findings in this format:

```
PIXEL AUDIT — [Advertiser Name] — [Date]
Pixel ID: ___________________________

CRITICAL (will block attribution):
- [ ]

HIGH (will degrade reporting accuracy):
- [ ]

MEDIUM (best practice gaps):
- [ ]

LOW (nice-to-have):
- [ ]

NEXT STEPS:
- (specific dev tickets to file, with example code)
```
