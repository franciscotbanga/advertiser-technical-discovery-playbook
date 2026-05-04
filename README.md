# Advertiser Technical Discovery Playbook

This is the stuff I'd actually have open in a tab during an advertiser ticket. Discovery questionnaires, audit checklists, escalation templates, and email templates I'd reuse instead of writing the same things from scratch every time.

The other repo in this series ([events-api-diagnostics-server](https://github.com/franciscotbanga/events-api-diagnostics-server)) is the technical tool. This one is the human side: the questions you ask on a kickoff call, the way you write back to a Brazilian advertiser at 4pm on a Friday, the format you use when you have to escalate something to engineering.

## Why I made it

Most TPS work isn't writing code. It's running calls, reading payloads someone sent you, writing replies that two different audiences (the marketing person and their dev) can both act on. I kept finding myself wishing I had a single place where the questions, the checks, and the language patterns lived together. So I built one.

Roughly 60% of the role is async tickets and 40% is live calls. The diagnostic tool covers the technical part of both. This playbook covers everything you do around the technical part: the conversation, the writeup, the escalation, the monthly recap.

## What's in here, mapped to the JD

| What the JD asks for | Where I'd reach for it |
|---|---|
| Technical consultation for advertisers | [Discovery questionnaires](docs/01-technical-discovery-questionnaire-en.md) (EN, pt-BR, ES) |
| Step-by-step implementation guidance | [Pixel implementation checklist](docs/04-pixel-implementation-checklist.md) |
| Diagnose tracking, attribution, performance issues | [Events API troubleshooting checklist](docs/05-events-api-troubleshooting-checklist.md) |
| Mobile attribution (MMPs) | [AppsFlyer / Adjust checklist](docs/06-mmp-appsflyer-adjust-checklist.md) |
| 60% async tickets, clear advertiser comms | [Client email templates](docs/09-client-email-templates-en.md) (EN, pt-BR, ES) |
| 40% live consultations | The discovery questionnaires read out loud |
| Escalate to product or engineering when blocked | [Escalation template](docs/07-escalation-template-product-engineering.md) |
| Monthly account reviews | [Monthly client report template](docs/11-monthly-client-report-template.md) |
| Brazil market | pt-BR versions of every client-facing doc |

## How I'd actually use it

```
1. Discovery call
  Open the questionnaire in the right language.
  Ask the questions. Capture answers section by section.
  Anything marked *red flag* gets a follow-up ticket.

2. Audit the setup
  Pixel checklist, then Events API checklist.
  If they have a mobile app, MMP checklist too.
  For per-event diagnosis, use events-api-diagnostics-server.

3. Communicate
  Pick the email template that matches the situation.
  Localize it. Reference the specific findings from the audit.
  Send.

4. If something is stuck
  Escalation template. Severity, impact, what I tried, what I need.
  Close the loop with the advertiser within an hour.

5. Monthly cadence
  Generate the monthly report from the template.
  Open issues, resolved items, recommendations.
  Send to the advertiser stakeholder list.
```

## Languages

Every advertiser-facing doc is in three languages.

- **English** for internal documentation and EN-speaking advertisers
- **Portuguese (pt-BR)** for the primary market
- **Spanish (ES)** for the rest of LATAM (Mexico, Argentina, Colombia)

Internal-only docs (the escalation template, the monthly report) are English-only. They're for the internal team, not for clients.

## Files

```
docs/
├── 01-technical-discovery-questionnaire-en.md    discovery questions (EN)
├── 02-questionario-descoberta-tecnica-pt-br.md   discovery questions (pt-BR)
├── 03-cuestionario-descubrimiento-tecnico-es.md  discovery questions (ES)
├── 04-pixel-implementation-checklist.md          web pixel audit
├── 05-events-api-troubleshooting-checklist.md    server-side audit
├── 06-mmp-appsflyer-adjust-checklist.md          mobile attribution audit
├── 07-escalation-template-product-engineering.md internal escalation
├── 08-client-email-templates-pt-br.md            email templates (pt-BR)
├── 09-client-email-templates-en.md               email templates (EN)
├── 10-client-email-templates-es.md               email templates (ES)
└── 11-monthly-client-report-template.md          monthly account review
```

## How I'd explain it in an interview

The diagnostic tool is what runs under the hood. This playbook is the structured human side: how I'd run a kickoff call in Portuguese, audit a pixel implementation, write the email I send 50 times a month, and escalate when something needs engineering. Together they cover both halves of the role.

## Scope and gaps

These are starting points, not scripts. Senior TPS work means knowing when to skip a section, ask a different question, or write a totally different email. New people use these as crutches; experienced people use them as defaults and adapt.

What I haven't built into this:

- Internal TikTok-only tools (Lark, internal ticketing). On day one of the job those replace some of these templates.
- Compliance beyond LGPD (GDPR for Europe, CCPA for California). Would add as needed.
- Industry-specific patterns for gaming, finance, education. Would write those as I run into them.

## See also

- [events-api-diagnostics-server](https://github.com/franciscotbanga/events-api-diagnostics-server) is the technical companion to this playbook.
- 03 (javascript-event-tracking-playground) and 04 (shopify-webhook-to-purchase-event-mock) are still in progress.

## To run the booklet viewer locally

```bash
npm install
npm run dev
```

Open http://localhost:3030.
