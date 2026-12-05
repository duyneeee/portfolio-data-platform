{{ config(materialized='view', schema='stg', alias='vw_web_events_clean') }}

-- Silver (stg) model: cleans raw events, drops bots/load-tests/owner-internal traffic,
-- projects Asia/Ho_Chi_Minh (UTC+7) calendar attributes, and normalizes referrer buckets.
-- Uniqueness on event_id is guaranteed at Bronze via PRIMARY KEY (no redundant DISTINCT ON).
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
FROM {{ source('raw', 'web_events') }}
WHERE is_bot = FALSE
  AND LOWER(COALESCE(metadata->>'is_load_test', 'false')) NOT IN ('true', 't', '1', 'yes', 'y', 'on')
  AND LOWER(COALESCE(metadata->>'is_test', 'false')) NOT IN ('true', 't', '1', 'yes', 'y', 'on')
  AND LOWER(COALESCE(metadata->>'is_internal', 'false')) NOT IN ('true', 't', '1', 'yes', 'y', 'on')
