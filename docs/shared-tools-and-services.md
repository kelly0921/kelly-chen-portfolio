# Shared Tools and Services

Use this file as the cross-project ledger for paid, limited, or reusable services. Before adding a new provider to a project, check this list first so we reuse accounts, credits, infrastructure, and setup work where it makes sense.

Do not store API keys, tokens, passwords, private URLs, or billing details here. Store only the service name, what it is used for, where it is configured, and whether the account/setup exists.

## Decision Rule

When a project needs a new external tool:

1. Check this ledger for an existing service that already solves the job.
2. Prefer a reused service when it has enough quota, acceptable privacy/security posture, and a good developer experience.
3. Add a new provider only when the existing option is too expensive, weak for the task, unavailable, or creates product risk.
4. Update this file whenever a service becomes paid, active, deprecated, or reused by another project.

## Active Or Reusable Services

| Service | Status | Projects | Used For | Setup Location | Reuse Notes |
| --- | --- | --- | --- | --- | --- |
| Cloudflare Pages | Active | Portfolio, ApplyFirst, Recruiting Season Accelerator | Public static site hosting and deploy previews | Cloudflare dashboard, project-specific `wrangler.toml` / Pages settings | Default hosting choice for small public prototypes and portfolio projects. |
| Cloudflare Workers | Active | ApplyFirst, Recruiting Season Accelerator, portfolio-adjacent workflows | Backend endpoints, scheduled jobs, form capture, monitoring workers | Project `wrangler*.toml` files | Reuse for lightweight APIs, cron jobs, and Cloudflare-native backend work. |
| Cloudflare D1 | Active | ApplyFirst, Recruiting Season Accelerator | Beta watch requests, source checks, application records, interest lists | Cloudflare dashboard and project D1 migrations | Good default for small structured data when the app is already on Cloudflare. |
| Cloudflare Email Sending | Active For ApplyFirst | ApplyFirst | Reviewed/beta opening alert emails from a verified domain | ApplyFirst watch Worker `EMAIL` binding and `ALERT_FROM_EMAIL` secret | Reuse for transactional email only when the sender domain is verified and consent is clear. |
| Cloudflare Turnstile | Active | Recruiting Season Accelerator | Bot protection on public forms | Cloudflare dashboard, project env vars | Reuse for public forms before adding heavier auth. |
| Cloudflare R2 | Active For Recruiting Season Accelerator | Recruiting Season Accelerator | Private resume/file storage | Cloudflare dashboard and project bindings | Reuse for private uploads/files that should not live in Git or D1. |
| GitHub | Active | Portfolio, ApplyFirst, related prototypes | Source control, public/private project history, deployment source | GitHub repositories | Default code host. Avoid scattering project source across too many repos unless deployment needs it. |
| Brave Search API | Optional / Planned | ApplyFirst | Search-provider discovery for current-cycle official opportunity pages | ApplyFirst watch Worker secret `BRAVE_SEARCH_API_KEY` | Use before adding another general web search API. Keep query limits low and run discovery manually until result quality and cost are understood. |

## Supported But Not Primary

| Service | Status | Projects | Used For | Setup Location | Reuse Notes |
| --- | --- | --- | --- | --- | --- |
| Tavily API | Supported In Code, Not Primary | ApplyFirst | Alternate search-provider discovery | ApplyFirst watch Worker secret `TAVILY_API_KEY` | Keep as a backup if Brave results are weak for opportunity discovery. Requires its own key. |
| Supabase | Planned / Reference Only | ApplyFirst | Possible future accounts, auth, row-level security, richer admin review workflows | ApplyFirst docs and schema drafts | Do not add until D1 becomes limiting or user accounts become a real beta need. |
| Airtable or Google Sheets | Candidate Only | ApplyFirst, portfolio resource workflows | Lightweight review queues or manually editable ops tables | Not currently committed as primary backend | Useful for nontechnical review workflows, but avoid duplicating source of truth with D1. |
| SMS Provider / Webhook | Placeholder Only | ApplyFirst | Future phone alerts | ApplyFirst watch Worker `SMS_WEBHOOK_URL` and `SMS_WEBHOOK_TOKEN` | Do not enable until consent, sender identity, and opt-out handling are reviewed. |

## Project Notes

### ApplyFirst

Current reusable stack:

- Cloudflare Pages for the public prototype.
- Cloudflare Worker for watch requests, monitoring, discovery search, and alert delivery.
- Cloudflare D1 for watch requests, official sources, source schedules, source checks, discovery candidates, and delivery logs.
- Cloudflare Email Sending for beta email alerts.
- Brave Search API is the preferred first search provider for current-cycle source discovery, but it should stay optional until the API key and usage plan are confirmed.
- Tavily is supported as a backup provider.

Reuse guidance:

- Use Brave before adding SerpAPI, Serper, Bing Search API, Google Custom Search, or another broad web search tool.
- Keep discovery search admin-only.
- Search results should create review candidates, not direct student alerts.
- Continue using Cloudflare D1 while the workflow is small, structured, and Cloudflare-hosted.

### Recruiting Season Accelerator

Current reusable stack:

- Cloudflare Pages Functions for submission handling.
- Cloudflare D1 for application and interest records.
- Cloudflare R2 for private resume storage.
- Cloudflare Turnstile for public form protection.

Reuse guidance:

- Reuse Turnstile for any new public intake form.
- Reuse R2 when file uploads are needed.
- Use D1 for small internal review workflows before adding a heavier database.

### Portfolio

Current reusable stack:

- Cloudflare Pages for static hosting.
- GitHub for source and deployment history.

Reuse guidance:

- Keep portfolio-only data static where possible.
- Link out to product prototypes rather than embedding operational backends in the portfolio app.

## Add A New Service Entry

Copy this row into the right section:

| Service | Status | Projects | Used For | Setup Location | Reuse Notes |
| --- | --- | --- | --- | --- | --- |
| Service Name | Trial / Active / Paid / Deprecated / Candidate | Project names | Clear use case | Dashboard, repo config, or docs path | When to reuse it, and when not to. |

## Review Cadence

Review this ledger:

- Before adding any paid API, database, auth provider, email provider, SMS provider, analytics tool, or hosted backend.
- After each project reaches beta testing.
- Before portfolio case-study updates, so technical details stay accurate.
