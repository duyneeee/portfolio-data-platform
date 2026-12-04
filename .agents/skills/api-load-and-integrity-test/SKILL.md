---
name: api-load-and-integrity-test
description: >-
  Run functional, data-integrity, rate-limit, and burst load tests against the
  Portfolio Ingestion API (/api/events), Analytics API (/api/analytics), and
  Supabase Medallion views before merging to main or deploying to production.
  Activate whenever testing API endpoints, verifying SQL outputs, or validating
  performance/capacity limits.
---

# API Load & Data Integrity Testing Skill

## Scope
Applies to `data-platform/tests/` and pre-release verification of `web/src/app/api/*` and `sql/supabase/*`.

## Mandatory Test Suite
Every release candidate on `dev` / Vercel Preview MUST pass these 6 checks before merging into `main`:

1. **Idempotency Test**:
   - POST the exact same `event_id` (UUID) twice in a row.
   - Expected: Both return `202` (or safe non-5xx), and `SELECT COUNT(*) FROM raw.web_events WHERE event_id = ...` equals **1**.
2. **Schema Validation Rejection Test**:
   - POST missing required fields, malformed UUID, or invalid `event_name` (e.g., `"hack_event"`).
   - Expected: HTTP `400 Bad Request` with structured validation error; **0 rows** written to DB.
3. **Bot Filter Test**:
   - POST a valid event with header `User-Agent: Googlebot/2.1 (+http://www.google.com/bot.html)`.
   - Expected: Flagged `is_bot = TRUE` (or dropped) and **0 rows** appear in `stg.vw_web_events_clean` or `mart.vw_fact_web_events`.
4. **Timezone Boundary Test**:
   - Verify an event ingested at `23:30:00Z` (UTC) maps to the **next calendar day** `06:30:00` in `event_date_vn` / `event_hour_vn` (`Asia/Ho_Chi_Minh`).
5. **Burst & Rate-Limit Load Test**:
   - Run `data-platform/tests/load_test_events.py` (`httpx` + `asyncio`) against **Local or Preview** (never pollute production analytics without a cleanup tag!):
     - Concurrency target: **50–100 concurrent requests** over ~5 seconds.
     - Verify median latency `p50 < 300ms`, zero HTTP `500` errors, no Supabase connection exhaustion.
     - Verify exceeding single-IP threshold triggers HTTP `429 Too Many Requests`.
6. **Graceful Degradation & Privacy Check**:
   - Confirm `GET /api/analytics` response JSON contains **zero** PII (`ip_hash`, raw IP, `user_agent`, email).
   - Confirm Portfolio pages render cleanly even when `/api/events` returns an error.

## Test Data Hygiene
- Tag synthetic load-test events with `metadata: {"is_load_test": true}` (or run against a dedicated dev/staging dataset) and clean up synthetic rows after verification so portfolio metrics stay authentic.
