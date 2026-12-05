{{ config(materialized='view', schema='mart', alias='vw_fact_web_events') }}

SELECT
  event_id,
  session_id,
  session_tag,
  event_name,
  page_path,
  target_id,
  traffic_source,
  country_code,
  city,
  device_type,
  client_ts,
  ingested_at,
  event_ts_vn,
  event_date_vn,
  event_hour_vn,
  metadata
FROM {{ ref('stg_web_events_clean') }}
