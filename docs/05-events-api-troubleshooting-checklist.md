# Events API Troubleshooting Checklist

> **When to use:** After pixel audit, OR when the advertiser is using server-side Events API and reports issues (events not appearing, duplicates, "match rate is low", etc.).
>
> **Tools needed:** Access to advertiser's server logs OR the ability to ask their dev to run a test event with `test_event_code` set. Plus the [events-api-diagnostics-server](https://github.com/franciscotbanga/events-api-diagnostics-server) for shape validation.
>
> **Time:** ~30 minutes per advertiser.

---

## 1. Authentication & credentials

- [ ] `Access-Token` header is being sent (NOT `Authorization: Bearer`)
- [ ] Token is the long-lived access token from Events Manager → Settings (not an Ads API token)
- [ ] Token has not expired (these can be revoked from the UI)
- [ ] `pixel_code` (in `event_source_id` field) matches the actual TikTok Pixel ID for the website
  - *Common mistake: testing in advertiser A's account but pointing at advertiser B's pixel ID*

## 2. Endpoint & request shape

- [ ] POSTing to `https://business-api.tiktok.com/open_api/v1.3/event/track/`
- [ ] Using v1.3 (not v1.2 or older — deprecated)
- [ ] `Content-Type: application/json` header
- [ ] Request body is valid JSON (no trailing commas, escaped quotes correct)
- [ ] Top-level structure correct: `{ event_source, event_source_id, data: [...], test_event_code? }`
- [ ] `data` is an array (even for single events)
- [ ] `event_source: "web"` for web events (or `"app"` for mobile)

## 3. Event-level fields

For each event in the `data` array:

- [ ] `event` uses TikTok's standard taxonomy:
  - `CompletePayment` (NOT "Purchase")
  - `CompleteRegistration` (NOT "Lead", "Signup", or "Subscribe")
  - `AddToCart`, `ViewContent`, `Search`, `InitiateCheckout`, `AddToWishlist`, `AddPaymentInfo`
  - Custom events allowed but won't show in standard reports
- [ ] `event_time` is Unix epoch SECONDS (10 digits like `1714500000`, NOT 13-digit milliseconds)
- [ ] `event_id` present and unique per event instance
- [ ] `event_id` matches the corresponding pixel-side `event_id` (CRITICAL for dedup)

## 4. User identity (`user` object)

- [ ] `email` (if provided) is SHA-256 HEX hash, in an array: `["<64-char hex>"]`
- [ ] `phone` (if provided) is SHA-256 HEX hash, in an array
- [ ] Email was normalized BEFORE hashing: trimmed + lowercased
- [ ] Phone was normalized BEFORE hashing: digits-only including country code, no spaces or `+`
- [ ] `external_id` (if used) is also hashed (yes, even internal user IDs)
- [ ] At least ONE strong identifier per event (email OR phone OR external_id) for match quality

## 5. Properties (`properties` object)

For Purchase / CompletePayment specifically:

- [ ] `value` is a positive number (not a string)
- [ ] `currency` is a 3-letter ISO 4217 code, UPPERCASE (`BRL`, `USD`, `MXN`, `EUR`)
- [ ] `contents` is an array of `{ content_id, content_type, quantity?, price? }` objects
- [ ] `content_id` per item matches the catalog SKU (for catalog matching)
- [ ] `content_type: 'product'` (or `'product_group'`) per item

## 6. Page context (recommended for web)

- [ ] `page.url` set to the actual URL where the event happened
- [ ] `page.referrer` set if available
- [ ] These help TikTok build a richer attribution model

## 7. Test event flow

- [ ] During development: `test_event_code` set in the request body
  - Routes events to "Test Events" tab, NOT to live attribution
  - Get the code from Events Manager → your pixel → Test Events tab
- [ ] Test event arrives in Events Manager → Test Events tab within ~5 seconds
- [ ] Response from TikTok: HTTP 200 + body `{ "code": 0, "message": "OK", "request_id": "...", "data": {} }`
- [ ] In production: `test_event_code` REMOVED from request body
- [ ] Capture `request_id` from every response (essential when filing support tickets)

## 8. Dedup verification

- [ ] Same event sent via BOTH pixel AND Events API uses the SAME `event_id`
- [ ] Events Manager → Overview → "Deduplicated" count > 0 (proves dedup is working)
- [ ] Match window respected: events deduped only if within 48-hour window
- [ ] If using server-side ONLY (no pixel): no dedup needed, but match rate suffers

## 9. Common error codes

| Code | Meaning | Fix |
|---|---|---|
| `0` | OK | All good |
| `40000` | Invalid parameter | Re-check field types and required fields |
| `40001` | Permission denied | Check token validity and pixel ownership |
| `40002` | Auth failed | Token expired or wrong format |
| `40100` | Event rejected | Check event name is in TikTok's taxonomy |
| `40101` | PII not hashed | SHA-256 the email/phone before sending |
| `50000` | Server error | Retry with exponential backoff; if persists, escalate |

## 10. Match quality troubleshooting

If TikTok reports low match rate (Events Manager → Overview):

- [ ] More than one identifier per event (email + phone is much better than email alone)
- [ ] Identifiers normalized correctly before hashing (most common low-match-rate cause)
- [ ] `external_id` populated for repeat customers
- [ ] `ip` and `user_agent` from the actual user request (NOT your server's IP)
- [ ] `ttclid` (TikTok click ID) captured from URL when user lands from a TikTok ad
- [ ] `ttp` (TikTok cookie param) captured from `_ttp` cookie if present

## 11. Volume & throughput

- [ ] No more than 10,000 events per request (TikTok's batch limit)
- [ ] Rate limit awareness: ~10 req/sec per pixel (TikTok throttles beyond this)
- [ ] Batching: combine events when possible to reduce request count
- [ ] Failed events are retried with exponential backoff, not infinite loops

## 12. Diagnostic with our tooling

For each suspect event payload, run through:

```bash
# Validate locally — catches issues before they hit TikTok
curl -X POST http://localhost:3000/diagnose \
  -H "Content-Type: application/json" \
  -d @suspect-event.json

# Check shape mapping to TikTok format
curl -X POST http://localhost:3000/forward \
  -H "Content-Type: application/json" \
  -d @suspect-event.json

# Batch audit when you have many events
curl -X POST http://localhost:3000/audit \
  -H "Content-Type: application/json" \
  -d '{"events": [...]}'
```

---

## After the audit

```
EVENTS API AUDIT — [Advertiser Name] — [Date]
Pixel ID: ___________________________
Token last regenerated: ____________

CRITICAL (events being rejected):
- [ ]

HIGH (events accepted but degrading match quality):
- [ ]

MEDIUM (compliance / best practices):
- [ ]

REQUEST IDs OF FAILED EVENTS (for follow-up):
- request_id: __________ → reason: __________

NEXT STEPS WITH CODE EXAMPLES:
- (specific request body fixes the dev needs to apply)
```
