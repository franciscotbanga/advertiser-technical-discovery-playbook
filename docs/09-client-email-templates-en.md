# Client Email Templates — English

> **When to use:** Day-to-day advertiser communication. Pick the template that matches the situation, customize the bracketed fields, send. Keep the voice warm but precise. Never copy-paste without reviewing.

---

## 1. Discovery call — scheduling

**Subject:** Quick technical kickoff for your TikTok pixel setup

> Hi [Name],
>
> Welcome to TikTok ads — happy to be your technical contact.
>
> To get your pixel and Events API working at peak quality, I'd like to set up a 30-minute technical kickoff call. We'll cover your current tracking stack, confirm what's already firing, and identify any quick wins.
>
> Please reply with a few times that work in [Brazil time / your timezone] over the next 5 business days. I'll send a calendar invite.
>
> Before the call, if you can share:
> - Your TikTok Pixel ID
> - The platform your site is built on (Shopify, custom, etc.)
> - Whether you're already using the Events API server-side
>
> ...we'll move faster on the call.
>
> Best,
> [Your name]
> Technical Product Specialist · TikTok For Business

---

## 2. Discovery follow-up — summary of findings

**Subject:** TikTok pixel discovery — findings & next steps

> Hi [Name],
>
> Thanks for the call earlier today. Recap of what we covered and what's next:
>
> **Current state:**
> - Pixel ID: [ID]
> - Installed via: [Shopify app / GTM / custom dev]
> - Events firing: [PageView, AddToCart, CompletePayment]
> - Server-side Events API: [Yes / Not yet]
>
> **Quick wins identified:**
> 1. [Specific finding — e.g., "Currency parameter is missing on Purchase events. This means TikTok can't report ROAS accurately. Fix is one line of code in your checkout snippet."]
> 2. [Finding 2]
> 3. [Finding 3]
>
> **Next steps:**
> - **You / [their dev]:** [Specific action — e.g., "Add `currency: 'BRL'` to the Purchase event by [date]"]
> - **Me:** [Specific action — e.g., "Send the dev a code snippet by EOD tomorrow"]
> - **Together:** Verify in TikTok Test Events tab once changes are deployed
>
> I'll check in on [date] to confirm progress. Let me know if anything's blocking.
>
> Best,
> [Your name]

---

## 3. Issue identified — fix required (the most common email)

**Subject:** [Critical/Important] Pixel issue affecting your reporting — quick fix needed

> Hi [Name],
>
> Quick heads-up — I noticed an issue with your TikTok pixel that's affecting your reporting accuracy.
>
> **What's happening:**
> Your Purchase events are missing the `currency` parameter. Without it, TikTok can't display revenue and ROAS in BRL — which means your campaign optimization is running blind.
>
> **Impact:**
> Affects roughly [X%] of your Purchase events since [date]. Estimated reporting gap: [if known].
>
> **The fix (for your developer):**
> In your checkout page, find the line:
> ```js
> ttq.track('CompletePayment', { value: orderTotal, content_ids: [...] });
> ```
> Change it to:
> ```js
> ttq.track('CompletePayment', { value: orderTotal, currency: 'BRL', content_ids: [...] });
> ```
>
> **How to verify it's working:**
> 1. Once deployed, run a test purchase
> 2. Open TikTok Events Manager → your pixel → Test Events tab
> 3. Look for the `currency: 'BRL'` field in the event payload
>
> Happy to jump on a quick call if your developer wants to walk through it together. Just reply with a time.
>
> Best,
> [Your name]

---

## 4. Implementation confirmation — closing the loop

**Subject:** Confirmed: pixel fix is live ✓

> Hi [Name],
>
> Confirmed: the [currency / event_id / dedup] fix is live and working as expected.
>
> I verified in TikTok Events Manager → Diagnostics tab — the warning we saw last week is cleared. Your last [N] events all show the correct field, and reporting is now accurate as of [date].
>
> **What changed:**
> - [What the dev did, in one sentence]
>
> **What you should see:**
> - More accurate ROAS in your campaign reports starting [date]
> - [Any other downstream effect]
>
> Nothing else needed from you for this one. I'll keep an eye on it for the next week to make sure it stays clean.
>
> Best,
> [Your name]

---

## 5. Ongoing maintenance — proactive check-in

**Subject:** Your TikTok pixel — monthly health check

> Hi [Name],
>
> Quick monthly check-in on your TikTok tracking setup.
>
> **Health summary:**
> - Pixel events delivered: [X,XXX] — [percentage]% of expected
> - Match quality: [percentage]% — [healthy / needs attention]
> - Server-side Events API match rate: [percentage]%
> - Active issues: [number — link if any open]
>
> **Recommendations for this month:**
> 1. [If any: e.g., "Add ViewContent to your category pages — would improve catalog matching by ~15%"]
> 2. [Optional: e.g., "Consider implementing Search event for your site search"]
>
> Nothing urgent. Reply if you want to dig into anything.
>
> Best,
> [Your name]

---

## 6. Critical issue alert — events stopped flowing

**Subject:** 🚨 URGENT — TikTok events have stopped flowing for [Advertiser Name]

> Hi [Name],
>
> Heads up — TikTok stopped receiving events from your pixel as of [date/time]. Your campaigns are still spending but optimization is currently flying blind.
>
> **What I'm seeing:**
> - Last successful event: [timestamp]
> - Affected events: [all / Purchase only / etc.]
> - Likely cause: [hypothesis based on initial investigation]
>
> **What I need from you ASAP:**
> 1. Did anything change on your site in the last [X] hours? (Deploy, plugin update, theme change, GTM change)
> 2. Can you give me 15 minutes today to investigate together?
>
> I'm available [time slots] — please pick whichever works and we'll resolve this same-day.
>
> [Your name]
> [Phone / WhatsApp for urgent reach]

---

## 7. Escalation update — when waiting on engineering

**Subject:** Update on your [issue type] ticket — engineering review

> Hi [Name],
>
> Quick status update on the [duplicate events / missing match rate / dedup] issue we've been working through.
>
> **Where we are:**
> - I escalated to TikTok engineering on [date]
> - They've acknowledged the ticket and are investigating
> - Expected response from them by [date]
>
> **What I've done meanwhile:**
> - [Workaround 1 if any]
> - [Verified the issue isn't on your side — list of things checked]
>
> **What you can do:**
> - [Either "Nothing required from your side at the moment" or specific action]
>
> I'll update you again on [date] regardless of whether I have a resolution. If anything changes from your end (new issue, business priority shift), let me know and I'll re-escalate.
>
> Best,
> [Your name]

---

## 8. Resolution — closing an escalated ticket

**Subject:** Resolved: [issue type] — full breakdown

> Hi [Name],
>
> The [issue] is resolved. Full recap:
>
> **What was happening:**
> [Plain-language explanation]
>
> **Root cause:**
> [What was actually wrong, technical-but-accessible]
>
> **What was changed:**
> - [On TikTok's side: what engineering fixed]
> - [On your side: what your dev needed to do, if anything]
>
> **Verification:**
> [How we confirmed it's fixed — Test Events tab, sample event_ids, etc.]
>
> **Going forward:**
> [Any monitoring or follow-up needed]
>
> Total resolution time: [X days]. Thanks for your patience and detailed reporting throughout — it made the diagnosis much faster.
>
> Best,
> [Your name]

---

## Voice & tone notes

- **Lead with the "what" before the "why."** Advertisers skim — give them the headline.
- **Be specific.** "Affects ~12% of events since June 1" beats "may be affecting some events."
- **Show your work.** Mention what you checked, not just what you found.
- **Never promise an ETA you can't keep.** "I'll update you on [date]" — and then do.
- **Skip jargon when possible.** "ROAS" is fine; "deduplication via event_id matching" needs context.
- **No fluff openings.** "I hope this email finds you well" — drop it. They want the headline.
