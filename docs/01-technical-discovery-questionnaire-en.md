# Technical Discovery Questionnaire (English)

> **When to use:** First technical call with a new advertiser, OR when you inherit an existing account and need to baseline what's actually set up vs what they think is set up.
>
> **Format:** Ask the questions verbatim or paraphrase. Capture answers section by section. Flag any answer marked *red flag* below for follow-up.
>
> **Time:** ~30 minutes for the full questionnaire. Sections 1–4 cover the bare minimum.

---

## Section 1. Stack & CMS

1. **What platform is your website built on?** (Shopify, WooCommerce, Vtex, Magento, Nuvemshop, Webflow, custom?)
  - *red flag* *"Custom" without a dev contact = implementation will be slow*
2. **Do you use a tag manager?** (Google Tag Manager, Tealium, Adobe Launch, none)
  - *red flag* *"None" + non-trivial pixel needs = recommend GTM before anything else*
3. **Who installed your TikTok Pixel?** (Internal dev, agency, you via no-code tool, came pre-installed with the platform's app)
4. **When was it installed?** (Approximate date)
5. **Has it been changed recently?** (Last 30/60/90 days)

## Section 2. Current pixel state

1. **What's your TikTok Pixel ID?** (Format: 20-char alphanumeric, e.g. `D7AJ10BC77UFKKV38KNG`)
2. **Is the pixel installed on every page or just specific ones?**
  - *red flag* *"Just checkout" = missing PageView and ViewContent events for funnel attribution*
3. **Do you have multiple TikTok pixels?** (Some advertisers have a "test" and "production" pixel running side by side)
  - *red flag* *Multiple pixels firing simultaneously = duplicate events, broken attribution*
4. **Which standard events are you currently firing?** (PageView, ViewContent, AddToCart, InitiateCheckout, CompletePayment, CompleteRegistration, etc.)
5. **Are events firing only on the front-end (pixel) or also server-side (Events API)?**

## Section 3. Event taxonomy & parameters

1. **For your Purchase events, are you sending: `value`, `currency`, `content_ids`?**
  - *red flag* *Missing `currency` = ROAS reporting will be wrong*
  - *red flag* *Missing `content_ids` = no product-level attribution*
2. **Is `value` the gross revenue, net revenue, or order subtotal?** (Different advertisers do different things)
3. **Are you sending `content_type` and `content_name` per item?** (Recommended for catalog matching)
4. **Are you firing a unique `event_id` per event?** (Critical for dedup if also using server-side)
5. **For Lead events, what counts as a Lead in your model?** (Form submit, email signup, demo request, etc.)

## Section 4. Server-side / Events API

1. **Are you using the TikTok Events API (server-side)?**
2. **If yes, what generates the server-side event?** (Webhook from your CMS, custom backend, conversion API gateway like Stape?)
3. **Is the server-side `event_id` the SAME value as the pixel-side `event_id`?** (If different, dedup fails)
  - *red flag* *Different event_ids = double-counting, the #1 dedup ticket*
4. **Are you using a `test_event_code` while developing?** (Should be set in dev, removed in production)
5. **Are you hashing PII (email, phone) with SHA-256 before sending?**
  - *red flag* *Sending raw email/phone = either rejected by TikTok or compliance violation*
6. **Are you sending email and phone normalized first** (email lowercased + trimmed; phone digits-only including country code)?

## Section 5. PII handling & compliance (LGPD)

1. **Do you have a cookie consent banner?** (Required under LGPD for Brazilian users)
2. **Does the pixel fire BEFORE or AFTER the user consents?**
  - *red flag* *Firing before consent = LGPD violation*
3. **Are you sending hashed user identifiers (email, phone, external_id)?**
4. **Do you have an opt-out mechanism for users who request data deletion?**

## Section 6. Mobile strategy

1. **Do you have a mobile app?** (iOS, Android, both)
2. **If yes, are you tracking app installs and in-app purchases?**
3. **Which Mobile Measurement Partner (MMP) are you using?** (AppsFlyer, Adjust, Branch, Singular, none)
4. **Have you configured TikTok in your MMP dashboard?**
5. **Is SKAdNetwork configured for iOS 14.5+?**
6. **Are you using deep links or deferred deep links from TikTok ads?**

## Section 7. Existing measurement & source of truth

1. **What other pixels are firing on your site?** (Meta, Google Ads, Pinterest, etc.)
2. **What's your source of truth for revenue?** (Shopify reports, Stripe dashboard, internal data warehouse, GA4)
3. **Do TikTok-reported conversions match your source of truth?** Within what range?
  - *red flag* *Mismatch >20% = signals broken integration; <5% = healthy*
4. **What attribution model do you use?** (Last-click, multi-touch, custom)
5. **What attribution window?** (1-day click, 7-day click, 28-day click, view-through?)

## Section 8. Stakeholders

1. **Who's the primary point of contact for TikTok ads on your team?** (Marketing manager, growth lead?)
2. **Who actually implements pixel/API changes?** (Internal dev, agency, no-code tool)
3. **Who reads the campaign reports and decides on budget?**
4. **Who do I escalate to if a critical issue blocks a campaign launch?**
5. **Best communication channel?** (Email, Slack, WhatsApp, Lark)

## Section 9. Goals & success metrics

1. **What's your primary KPI?** (ROAS, CPA, CPI, brand reach, conversions volume)
2. **What does "good" look like to you?** (Specific numerical target if possible)
3. **What's the campaign objective?** (Sales, leads, app installs, brand awareness)
4. **What's your monthly ad spend on TikTok?** (Helps prioritize support response)
5. **Are there seasonality peaks I should plan around?** (Black Friday, Christmas, back-to-school)

## Section 10. Known pain & prior fixes

1. **What's not working today that you'd most like fixed?**
2. **What have you already tried?**
3. **Have you worked with a TPS or implementation partner before?** (Helps me understand what's been ruled out)
4. **Are there any open tickets with TikTok support I should be aware of?**
5. **Anything we haven't covered that you want to flag?**

---

## After the call, internal notes template

Capture immediately while it's fresh:

```
ADVERTISER:
DATE OF CALL:
ATTENDEES:

CRITICAL FINDINGS:
- (anything urgent)

NEXT ACTIONS (with owner + ETA):
- [ ] [me/them] action, by [date]
- [ ] ...

OPEN QUESTIONS:
-

RED FLAGS TO MONITOR:
-

FIRST EMAIL TO SEND:
- Template: (pick from docs/09-client-email-templates-en.md)
- Send by: [date]
```
