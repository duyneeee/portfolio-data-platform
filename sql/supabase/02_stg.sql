-- =============================================================================
-- File: sql/supabase/02_stg.sql
-- Purpose: Create the Silver (stg) schema and cleaned, non-PII telemetry view
--          in Vietnam timezone (Asia/Ho_Chi_Minh, UTC+7).
--          Synced 1:1 with dbt/models/staging/stg_web_events_clean.sql.
-- Layer: Staging (Silver)
-- Grain: 1 human event (raw.web_events.event_id is PRIMARY KEY, so uniqueness
--        is enforced at Bronze; Silver filters bots, load tests, and owner
--        internal traffic, converts timestamps to UTC+7, and normalizes referrer).
-- Idempotency: Safe to re-run (CREATE SCHEMA IF NOT EXISTS, CREATE OR REPLACE VIEW,
--              idempotent REVOKE/GRANT).
-- =============================================================================

CREATE SCHEMA IF NOT EXISTS stg;

REVOKE ALL ON SCHEMA stg FROM PUBLIC, anon, authenticated;
GRANT USAGE ON SCHEMA stg TO service_role;

CREATE OR REPLACE VIEW stg.vw_web_events_clean AS
SELECT
  event_id,
  session_id,
  RIGHT(UPPER(session_id), 4) AS session_tag,
  event_name,
  page_path,
  target_id,
  CASE
    WHEN referrer IS NULL OR BTRIM(referrer) = '' THEN 'Direct'
    WHEN referrer ~* 'linkedin\.com' THEN 'LinkedIn'
    WHEN referrer ~* 'github\.com' THEN 'GitHub'
    WHEN referrer ~* '(facebook\.com|fb\.com|l\.facebook\.com)' THEN 'Facebook'
    ELSE 'Other'
  END AS traffic_source,
  country_code,
  city,
  device_type,
  client_ts,
  ingested_at,
  (ingested_at AT TIME ZONE 'Asia/Ho_Chi_Minh') AS event_ts_vn,
  (ingested_at AT TIME ZONE 'Asia/Ho_Chi_Minh')::date AS event_date_vn,
  EXTRACT(HOUR FROM (ingested_at AT TIME ZONE 'Asia/Ho_Chi_Minh'))::int AS event_hour_vn,
  metadata
FROM raw.web_events
WHERE is_bot = FALSE
  AND LOWER(COALESCE(metadata->>'is_load_test', 'false')) NOT IN ('true', 't', '1', 'yes', 'y', 'on')
  AND LOWER(COALESCE(metadata->>'is_test', 'false')) NOT IN ('true', 't', '1', 'yes', 'y', 'on')
  AND LOWER(COALESCE(metadata->>'is_internal', 'false')) NOT IN ('true', 't', '1', 'yes', 'y', 'on');

REVOKE ALL ON TABLE stg.vw_web_events_clean FROM PUBLIC, anon, authenticated;
GRANT SELECT ON TABLE stg.vw_web_events_clean TO service_role;
