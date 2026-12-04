---
name: nextjs-telemetry-ingestion
description: >-
  Build and maintain the Next.js Portfolio frontend, Client Event Tracker,
  Ingestion API (POST /api/events), and Live Analytics API/page (/analytics)
  in web/. Activate whenever scaffolding web/, adding pages or components,
  modifying event tracking, or changing API routes.
---

# Next.js Portfolio & Telemetry Ingestion Skill

## Scope
Applies to all code inside `web/` (Next.js App Router, TypeScript, Tailwind CSS) deployed on **Vercel Hobby (Free)**.

## Non-Negotiable Architecture Rules
1. **Event Contract (4 Core Events Only)**:
   - Allowed `event_name` whitelist: `page_view`, `project_click`, `cv_download`, `outbound_click`.
   - Every event generated client-side MUST carry:
     - `event_id`: `crypto.randomUUID()` (UUID v4) for database idempotency.
     - `session_id`: persisted in `sessionStorage` per tab session.
     - `client_ts`: ISO-8601 UTC timestamp.
2. **Non-Blocking Client Transport**:
   - Send events via `navigator.sendBeacon('/api/events', blob)` with fallback to `fetch('/api/events', { method: 'POST', keepalive: true })`.
   - Never block navigation or throw unhandled UI errors if telemetry fails (graceful degradation).
3. **Server-Side Ingestion (`POST /api/events`)**:
   - Validate request body strictly using `zod`; reject malformed payloads or unknown `event_name` with HTTP `400`.
   - Enforce payload size limit and per-IP rate limiting (return HTTP `429` on abuse).
   - Detect common bots via `User-Agent` regex and flag `is_bot`.
   - Compute `ingested_at` on the server in UTC (never trust `client_ts` as watermark).
   - Extract geo metadata from Vercel headers (`x-vercel-ip-country`, `x-vercel-ip-city`) with safe fallback `'UNKNOWN'`.
   - Hash client IP using `SHA-256(ip + process.env.IP_HASH_SALT)` — never store raw IP addresses.
   - Insert into Supabase `raw.web_events` using server-only `SUPABASE_SERVICE_ROLE_KEY` with idempotent conflict handling (`event_id`) and return HTTP `202 Accepted`.
4. **Public Analytics Endpoint (`GET /api/analytics`)**:
   - Query only aggregated `mart.*` views/tables on Supabase.
   - Never expose `ip_hash`, `user_agent`, raw `event_id` streams, or any PII.
   - Add short response caching (`Cache-Control: s-maxage=30, stale-while-revalidate=60`) to protect Vercel & Supabase free-tier limits.
5. **Secret Safety**:
   - Maintain `web/.env.example` with placeholder names only (`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `IP_HASH_SALT`).
   - Never prefix server secrets with `NEXT_PUBLIC_`.

## Verification Checklist Before Completing Any `web/` Change
- Run `npm run lint` and `npm run build` inside `web/` (verify Node v26 compatibility).
- Confirm `.env.local` is ignored by Git (`git status`).
- Test locally that clicking a project / downloading CV fires `POST /api/events` with `202` and reflects on `/analytics`.
