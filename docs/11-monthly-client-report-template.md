# Monthly Client Report Template

> **When to use:** Send once per month per managed advertiser. Pairs the discovery → audit → escalation → resolution cycle into a clean monthly summary so the advertiser knows what you did, what's still open, and what's coming next.
>
> **Length:** 1 page MAX. Anything longer doesn't get read.
>
> **Format:** Markdown for prep, then export to PDF or paste into the body of an email — your call based on what the advertiser prefers.

---

## Template

```markdown
# TikTok Ads Tracking — Monthly Report
**Advertiser:** [Name]
**Pixel ID:** [ID]
**Reporting period:** [Month YYYY — first to last day]
**Prepared by:** [Your name] · TPS · TikTok For Business

---

## 1. Headline (one sentence)

> [What the advertiser most needs to know in one sentence. E.g., "All Purchase events are now flowing correctly with `currency` and `event_id`; reporting is healthy."]

---

## 2. Tracking health metrics

| Metric | This month | Last month | Trend |
|---|---|---|---|
| Pixel events delivered | [X,XXX] | [X,XXX] | ↑ / ↓ / → |
| Server-side events delivered (via Events API) | [X,XXX] | [X,XXX] | ↑ / ↓ / → |
| Match rate | [XX]% | [XX]% | ↑ / ↓ / → |
| Dedup rate | [XX]% | [XX]% | ↑ / ↓ / → |
| Critical issues open | [N] | [N] | ↑ / ↓ / → |
| Avg event delivery latency | [N]s | [N]s | ↑ / ↓ / → |

**Health verdict:** [Healthy / Needs attention / At risk]

---

## 3. Issues resolved this month

| Date | Issue | Resolution | Days to close |
|---|---|---|---|
| [DD] | [e.g. "Purchase events missing currency"] | Added `currency: 'BRL'` to checkout snippet | 2 |
| [DD] | [e.g. "Duplicate purchases counted twice"] | Aligned `event_id` between pixel and Events API | 5 |

---

## 4. Issues still open

| Severity | Issue | Status | Owner | Next action / ETA |
|---|---|---|---|---|
| 🔴 High | [Description] | Escalated to product on [date] | TikTok Eng | Update by [date] |
| 🟡 Medium | [Description] | Awaiting client dev deploy | Client dev | Deploy by [date] |
| 🟢 Low | [Description] | Backlog — non-urgent | TPS | Q2 review |

---

## 5. Implementation milestones

What we shipped together this month:

- ✅ [e.g. "Events API server-side integration deployed for Purchase + AddToCart"]
- ✅ [e.g. "ViewContent added on category pages, improving catalog match"]
- ✅ [e.g. "Cookie consent integration verified LGPD-compliant"]

---

## 6. Recommendations for next month

Concrete, prioritized:

1. **High value:** [e.g. "Add Search event to enable site-search retargeting — expected to lift catalog match by ~12%"]
2. **Medium value:** [e.g. "Implement InitiateCheckout to capture funnel drop-off"]
3. **Long-term:** [e.g. "Plan mobile app pixel rollout for Q3"]

---

## 7. Upcoming risks / things to watch

- [e.g. "Black Friday is in 6 weeks — recommend implementation freeze 2 weeks before"]
- [e.g. "iOS 17.4 changes may affect attribution windows — monitoring TikTok's guidance"]
- [e.g. "Your dev team mentioned a major site replatform in Q1 — let's plan a pixel re-validation"]

---

## 8. Next monthly check-in

📅 [Date / time] · [Meeting link or "I'll send invite"]

If anything urgent comes up before then, message me directly.

---

*Prepared by [Your Name] · [Your email] · [Phone for urgent reach]*
```

---

## How to actually fill this out

1. **Headline first.** Write this LAST, after you've done the rest, but put it at the top. It's what the advertiser reads first and decides whether to read the rest.
2. **Pull metrics from TikTok Events Manager + your internal dashboards.** Don't make them up. If a metric isn't available, say "not yet measurable" rather than guessing.
3. **Cross-reference open issues with your team's ticketing system.** Make sure status is current.
4. **Keep it to one page.** If you have more to say, that's a follow-up call, not a report.
5. **Use the same template every month.** Consistency lets the advertiser scan-compare across months without learning a new format each time.

## What NOT to put in a monthly report

- ❌ Fluffy "highlights" without numbers
- ❌ Apologies for issues — just state status
- ❌ Internal jargon (`Lark`, `OKR`, internal team names)
- ❌ Promotional content for other TikTok products (separate email if relevant)
- ❌ Anything you wouldn't want forwarded to the advertiser's CEO

## Cadence reminder

| When | What |
|---|---|
| Day 1 of month | Send last month's report |
| Day 5 | Follow up on any open recommendations from previous month |
| Day 15 | Mid-month check-in if any high-severity items |
| Day 25 | Begin compiling next month's report |
