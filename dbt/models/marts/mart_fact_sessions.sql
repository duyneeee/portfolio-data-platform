{{ config(materialized='view', schema='mart', alias='vw_fact_sessions') }}

-- Gold session-grain fact view (1 row = 1 ephemeral browser-tab sessionStorage ID).
-- Exposes duration_sec, total_events, and is_single_event so bounce rate and
-- median engaged duration (> 1 event) do not get distorted by single-page bounces.
SELECT
  session_id,
  RIGHT(UPPER(session_id), 4) AS session_tag,
  MIN(event_ts_vn) AS session_start_vn,
  MAX(event_ts_vn) AS session_end_vn,
  MIN(event_date_vn) AS session_date_vn,
  EXTRACT(EPOCH FROM (MAX(ingested_at) - MIN(ingested_at)))::int AS duration_sec,
  COUNT(*)::int AS total_events,
  COUNT(*) FILTER (WHERE event_name = 'page_view')::int AS page_views,
  COUNT(*) FILTER (WHERE event_name = 'project_click')::int AS project_clicks,
  COUNT(*) FILTER (WHERE event_name = 'cv_download')::int AS cv_downloads,
  COUNT(*) FILTER (WHERE event_name = 'outbound_click')::int AS outbound_clicks,
  BOOL_OR(event_name = 'project_click') AS has_project_click,
  BOOL_OR(event_name = 'cv_download') AS has_cv_download,
  (ARRAY_AGG(traffic_source ORDER BY ingested_at ASC))[1] AS traffic_source,
  (ARRAY_AGG(device_type ORDER BY ingested_at ASC))[1] AS device_type,
  (ARRAY_AGG(country_code ORDER BY ingested_at ASC))[1] AS country_code,
  (COUNT(*) = 1) AS is_single_event
FROM {{ ref('stg_web_events_clean') }}
GROUP BY session_id
