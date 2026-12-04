---
name: supabase-medallion-sql
description: >-
  Design, write, and verify PostgreSQL DDL, Medallion views (raw, stg, mart),
  Row-Level Security (RLS) policies, and daily aggregation SQL on Supabase,
  plus the GitHub Actions daily cron workflow. Activate before writing or
  modifying any file in sql/supabase/ or .github/workflows/daily-supabase-agg.yml.
---

# Supabase Medallion SQL & Cloud Automation Skill

## Scope
Applies to `sql/supabase/` (PostgreSQL on Supabase Singapore `ap-southeast-1`) and `.github/workflows/daily-supabase-agg.yml`.

## Layer Design (Hybrid Materialization — Option 3C)
1. **`raw` Schema (`01_raw.sql`)**:
   - Append-only table `raw.web_events` with `event_id UUID PRIMARY KEY`.
   - Columns: `event_id`, `session_id`, `event_name`, `page_path`, `target_id`, `referrer`, `country_code`, `city`, `device_type`, `user_agent`, `ip_hash`, `is_bot`, `client_ts`, `ingested_at` (`TIMESTAMPTZ NOT NULL DEFAULT NOW()`), `metadata` (`JSONB`).
   - Mandatory indexes:
     - `idx_web_events_ingested_at ON raw.web_events (ingested_at)` — critical for Layer 2 Incremental Watermark extraction.
     - `idx_web_events_session_id ON raw.web_events (session_id)`.
   - Security: Enable Row-Level Security (`ALTER TABLE raw.web_events ENABLE ROW LEVEL SECURITY`) with **no public `anon` insert/select policies** so only the server `service_role` key can write/read `raw`.
2. **`stg` Schema (`02_stg.sql`)**:
   - View `stg.vw_web_events_clean`:
     - Exclude bots (`is_bot = FALSE`) and local test traffic (`page_path` / metadata flag if marked internal).
     - Guarantee deduplication by `event_id`.
     - Convert `ingested_at` to Vietnam time: `(ingested_at AT TIME ZONE 'Asia/Ho_Chi_Minh')` → expose `event_ts_vn`, `event_date_vn`, `event_hour_vn`.
     - Normalize `referrer` into clean `traffic_source` buckets (`LinkedIn`, `GitHub`, `Facebook`, `Direct`, `Other`).
3. **`mart` Schema (`03_mart.sql`)**:
   - Realtime SQL Views (powering live `/analytics`):
     - `mart.vw_fact_web_events` (Grain: 1 clean event).
     - `mart.vw_fact_sessions` (Grain: 1 `session_id` with `session_start_vn`, `session_end_vn`, `duration_sec`, `page_views`, `has_project_click`, `has_cv_download`, `traffic_source`, `device_type`, `country_code`).
   - Physical Daily Table (populated by GitHub Actions cron):
     - `mart.agg_daily_kpi` (Grain: 1 `event_date_vn`) storing `total_events`, `total_sessions`, `page_views`, `project_clicks`, `cv_downloads`, `outbound_clicks`, `updated_at`.
     - Idempotent upsert function/query using `INSERT ... ON CONFLICT (event_date_vn) DO UPDATE`.

## GitHub Actions Keep-Alive & Aggregation Rules
- Schedule `daily-supabase-agg.yml` daily (e.g. `05 17 * * *` UTC = `00:05` VN time) plus `workflow_dispatch` for manual runs.
- Set `timeout-minutes: 5` on all jobs.
- Purpose: refresh `mart.agg_daily_kpi` for the last 2 days (rolling window handles timezone/late events) and automatically prevent Supabase Free 7-day auto-pause.

## SQL Quality Checklist
- Every SQL file starts with a header comment stating purpose, layer, grain, and idempotency.
- Scripts must be safe to re-run (`CREATE SCHEMA IF NOT EXISTS`, `CREATE TABLE IF NOT EXISTS`, `CREATE OR REPLACE VIEW`).
- Never hardcode secrets or environment-specific credentials in SQL scripts.
