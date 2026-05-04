# Escalation Template — Product / Engineering

> **When to use:** You've exhausted what TPS can fix from the outside (advertiser-side audits, client guidance, retries) and the issue requires action from TikTok's product or engineering teams. Do NOT escalate before exhausting the client-side troubleshooting checklists.
>
> **Audience:** TikTok internal product/eng teams. Always English (internal lingua franca).
>
> **Channel:** Internal ticketing system (Lark / Jira / whatever the team uses) — never escalate via casual chat.

---

## Template

```
═══════════════════════════════════════════════════════════════════════
TPS ESCALATION — [Severity: Critical / High / Medium / Low]
═══════════════════════════════════════════════════════════════════════

ADVERTISER: [name]
ADVERTISER ID: [ID]
PIXEL ID: [ID]
MARKET: BR / MX / AR / CO / [other]
MONTHLY SPEND: $[amount] (helps prioritize)
ACCOUNT MANAGER: [name + email]

──────────────────────────────────────────────────────────────────────
ISSUE SUMMARY (one sentence):
──────────────────────────────────────────────────────────────────────
[What's broken, in 1 sentence. No fluff.]

──────────────────────────────────────────────────────────────────────
BUSINESS IMPACT:
──────────────────────────────────────────────────────────────────────
- Affected campaigns: [count + campaign IDs]
- Affected daily spend: $[amount]
- Advertiser-perceived urgency: [Low / Medium / High / Blocking launch]
- Will this delay anything time-sensitive (Black Friday, product launch, etc.)?

──────────────────────────────────────────────────────────────────────
WHAT THE ADVERTISER SEES:
──────────────────────────────────────────────────────────────────────
- Symptom they report:
- Screenshot/recording: [link]
- When did it start: [date/time]
- Have they made changes recently: yes/no — [details]

──────────────────────────────────────────────────────────────────────
WHAT I'VE INVESTIGATED:
──────────────────────────────────────────────────────────────────────
1. Discovery: [findings from questionnaire]
2. Pixel audit: [pass/fail per section] — see attached findings doc
3. Events API audit: [pass/fail per section] — see attached findings doc
4. MMP audit (if applicable): [pass/fail]
5. Reproduced in test environment: yes/no
6. Reviewed TikTok Events Manager → Diagnostics tab: [findings]

──────────────────────────────────────────────────────────────────────
EVIDENCE:
──────────────────────────────────────────────────────────────────────
- TikTok request_ids of failing events (last 5):
  - request_id: ____ → response code: ____ → message: ____
  - ...
- Sample broken event payload: [attached or inline]
- Expected vs actual response from /event/track/: [diff]
- Events Manager screenshots showing the issue: [link]

──────────────────────────────────────────────────────────────────────
WHAT I'VE RULED OUT:
──────────────────────────────────────────────────────────────────────
- [Hypothesis 1] — eliminated because [reason]
- [Hypothesis 2] — eliminated because [reason]
(This section saves engineering hours by closing dead ends upfront.)

──────────────────────────────────────────────────────────────────────
HYPOTHESIS (what I think is happening):
──────────────────────────────────────────────────────────────────────
[Best-guess root cause. Be honest about confidence level.]

──────────────────────────────────────────────────────────────────────
WHAT I'M ASKING FROM PRODUCT/ENGINEERING:
──────────────────────────────────────────────────────────────────────
- [Specific action: e.g. "Check why pixel D7AJ10... is not deduplicating
   when event_ids match across pixel and Events API"]
- [Specific data: e.g. "Pull internal logs for request_ids X, Y, Z"]
- [Specific fix request: e.g. "Confirm v1.3 endpoint is enforcing currency
   ISO validation — advertiser is sending lowercase 'brl' and not seeing rejection"]

──────────────────────────────────────────────────────────────────────
ADVERTISER COMMUNICATION STATUS:
──────────────────────────────────────────────────────────────────────
- Last update sent to advertiser: [date]
- Next promised update: [date]
- Channel: [email / Slack / call]
- Their tolerance for delay: [hours / days / blocking]

──────────────────────────────────────────────────────────────────────
LINKS:
──────────────────────────────────────────────────────────────────────
- Original ticket: [link]
- Audit findings doc: [link]
- Reproduction recording: [link]
- Slack/Lark thread: [link]
═══════════════════════════════════════════════════════════════════════
```

---

## Severity guide

Use these definitions, not your own:

| Level | Definition | Response SLA |
|---|---|---|
| **Critical** | Campaign cannot run / no events flowing AT ALL / advertiser is losing money this hour | Same business day |
| **High** | Significant attribution loss (>30% events broken) / blocks a planned launch this week | 24 business hours |
| **Medium** | Reporting accuracy degraded but campaigns running / non-time-sensitive | 3 business days |
| **Low** | Best-practice gap / future enhancement / cosmetic | Next sprint |

**Don't inflate severity.** Calling everything Critical erodes trust and gets you ignored.

---

## Things to attach (always)

1. **Findings doc** — the per-section audit output from the checklists
2. **Sample broken event payload** — the actual JSON, not a description
3. **TikTok response** — what /event/track/ returned, including request_id
4. **Events Manager screenshot** — showing the symptom
5. **Discovery notes** — relevant excerpts from the discovery call

---

## Things to NEVER do in escalations

- ❌ Forward the advertiser's email verbatim ("FYI from client") — synthesize
- ❌ Skip the "what I've ruled out" section — wastes eng time
- ❌ Mark Critical when it's High — boy who cried wolf
- ❌ Re-escalate the same ticket 3 times — instead, reply to the existing thread with new evidence
- ❌ Promise the advertiser an ETA before product/eng has acknowledged
- ❌ Share advertiser's PII or credentials in the escalation (always redact)

---

## After escalating — your job is NOT done

- [ ] Acknowledge to the advertiser within 1 hour: *"I've escalated this internally. Will update you by [date] with progress."*
- [ ] Set yourself a follow-up reminder for the SLA
- [ ] If product/eng goes silent: nudge with new info, not "any update?"
- [ ] When resolved: close the loop with the advertiser using a "Resolution" email template
- [ ] Document the root cause in your team's knowledge base for the next person who sees it
