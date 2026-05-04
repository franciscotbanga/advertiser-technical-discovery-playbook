# Advertiser Technical Discovery Playbook

A working playbook for the **client-facing half** of a Technical Product Specialist (TPS) role in the TikTok Ads ecosystem — the questionnaires, checklists, escalation flows, and email templates I'd actually use during discovery, audits, and ongoing support with Brazilian (and Spanish-speaking) advertisers.

## Why this exists

Project 01 in this series ([events-api-diagnostics-server](https://github.com/franciscotbanga/events-api-diagnostics-server)) is the *technical* tool — diagnose, audit, forward events. This repo is the **structured human work** that wraps around it: the kickoff call, the implementation handoff, the bilingual reply, the escalation when something's stuck.

A real TPS workflow is roughly 60% async (tickets, reports, audits) and 40% live calls. The diagnostic tool covers the technical side. This playbook covers the conversational and documentation side — the part that actually makes an advertiser trust you.

## What this maps to in the JD

| JD requirement | Where it lives in this repo |
|---|---|
| Technical consultation for advertisers | [Discovery questionnaires](docs/01-technical-discovery-questionnaire-en.md) (EN/pt-BR/ES) |
| Step-by-step implementation guidance | [Pixel implementation checklist](docs/04-pixel-implementation-checklist.md) |
| Diagnose tracking, attribution, performance issues | [Events API troubleshooting checklist](docs/05-events-api-troubleshooting-checklist.md) |
| Mobile attribution (MMPs) | [AppsFlyer / Adjust checklist](docs/06-mmp-appsflyer-adjust-checklist.md) |
| 60% async tickets — clear advertiser comms | [Client email templates](docs/09-client-email-templates-en.md) (EN/pt-BR/ES) |
| 40% live consultations | Discovery questionnaires (call-ready) |
| Escalate to product/engineering when blocked | [Escalation template](docs/07-escalation-template-product-engineering.md) |
| Monthly account reviews | [Monthly client report template](docs/11-monthly-client-report-template.md) |
| Brazil market (Portuguese, LGPD, local platforms) | pt-BR versions of every client-facing doc |

## How to use it (workflow)

```
  1. Discovery call
     → Open the questionnaire in the right language
     → Capture answers section by section
     → Flag red-flag answers for follow-up

  2. Audit the setup
     → Run through pixel implementation checklist
     → Run through Events API troubleshooting checklist
     → If mobile: run through MMP checklist
     → For per-event diagnosis, hand off to events-api-diagnostics-server

  3. Communicate findings
     → Pull email template that matches the situation (e.g. "Issue identified, fix needed")
     → Localize to advertiser's language
     → Reference specific findings from the audit

  4. If stuck
     → Use the escalation template
     → Tag severity and impact
     → Hand off to product/eng with everything they need

  5. Monthly cadence
     → Generate monthly report from the template
     → Status of open issues, resolved items, recommendations
     → Send to the advertiser stakeholder list
```

## Languages

Every client-facing document exists in three languages:

- **English** — internal documentation and EN-speaking advertisers
- **Portuguese (pt-BR)** — primary market, native voice
- **Spanish (ES)** — secondary LATAM coverage (Mexico, Argentina, Colombia)

Internal documentation (escalation template, monthly report) is English-only — these are for internal use, not advertiser-facing.

## File index

```
docs/
├── 01-technical-discovery-questionnaire-en.md       Discovery questions (EN)
├── 02-questionario-descoberta-tecnica-pt-br.md      Discovery questions (pt-BR)
├── 03-cuestionario-descubrimiento-tecnico-es.md     Discovery questions (ES)
├── 04-pixel-implementation-checklist.md             Web pixel audit
├── 05-events-api-troubleshooting-checklist.md       Server-side audit
├── 06-mmp-appsflyer-adjust-checklist.md             Mobile attribution audit
├── 07-escalation-template-product-engineering.md    Internal escalation
├── 08-client-email-templates-pt-br.md               Email templates (pt-BR)
├── 09-client-email-templates-en.md                  Email templates (EN)
├── 10-client-email-templates-es.md                  Email templates (ES)
└── 11-monthly-client-report-template.md             Monthly account review
```

## How I'd explain this in an interview

> *"Project 01 is the diagnostic tool — what runs under the hood. Project 02 is the playbook — the structured human side: how I'd run a kickoff call in Portuguese, how I'd audit a pixel implementation, the email templates I'd reuse instead of typing the same thing 50 times, the escalation flow when a ticket needs engineering help. Together they cover both halves of the role: the technical work and the client-facing work."*

## Scope and gaps

This playbook is **starting points, not gospel**. Real TPS work means knowing when to deviate from the script. A junior TPS uses these as crutches; a senior TPS uses them as defaults and adapts.

**Not covered:**
- Internal TikTok-only flows (Lark, internal ticketing systems) — these would replace generic email templates on day one
- Region-specific compliance beyond LGPD (e.g., GDPR for European advertisers, CCPA for California)
- Industry-specific patterns (gaming, finance, education) — would build per-industry overlays as needed

## Related projects

- [events-api-diagnostics-server](https://github.com/franciscotbanga/events-api-diagnostics-server) — the technical companion to this playbook
- 03 — javascript-event-tracking-playground (in progress)
- 04 — shopify-webhook-to-purchase-event-mock (in progress)
