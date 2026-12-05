{{ config(materialized='view', schema='mart', alias='vw_data_quality') }}

-- Gold observability view combining runtime failable DQ checks, measured latency,
-- and defense-in-depth schema invariants.
SELECT
  (SELECT COUNT(*)::int FROM {{ source('raw', 'web_events') }}) AS total_raw_events,
  (SELECT COUNT(*)::int FROM {{ ref('stg_web_events_clean') }}) AS total_clean_events,
  (SELECT COUNT(*) FILTER (WHERE is_bot = TRUE)::int FROM {{ source('raw', 'web_events') }}) AS bots_filtered,
  (SELECT (COUNT(*) - COUNT(DISTINCT event_id))::int FROM {{ source('raw', 'web_events') }}) AS duplicate_event_ids,
  (SELECT COUNT(*) FILTER (WHERE session_id IS NULL OR BTRIM(session_id) = '')::int FROM {{ source('raw', 'web_events') }}) AS null_session_ids,
  (SELECT COUNT(*) FILTER (WHERE event_name NOT IN ('page_view', 'project_click', 'cv_download', 'outbound_click'))::int FROM {{ source('raw', 'web_events') }}) AS invalid_event_names,
  (SELECT MAX(ingested_at) FROM {{ source('raw', 'web_events') }}) AS last_ingested_at,
  (SELECT COUNT(*)::int FROM {{ ref('mart_agg_daily_kpi') }}) AS agg_daily_kpi_rows,
  (SELECT MAX(updated_at) FROM {{ ref('mart_agg_daily_kpi') }}) AS last_agg_updated_at,
  (SELECT COUNT(*) FILTER (WHERE LOWER(COALESCE(metadata->>'is_internal', 'false')) IN ('true', 't', '1', 'yes', 'y', 'on'))::int FROM {{ source('raw', 'web_events') }}) AS internal_filtered,
  (SELECT COUNT(*) FILTER (WHERE client_ts > ingested_at + INTERVAL '5 minutes')::int FROM {{ source('raw', 'web_events') }}) AS future_timestamps,
  (SELECT COUNT(*) FILTER (WHERE page_path !~ '^/(|projects(/[a-z0-9-]+)?|analytics|dbt-docs(/.*)?)$')::int FROM {{ source('raw', 'web_events') }}) AS unexpected_page_paths,
  (SELECT COUNT(*) FILTER (WHERE session_id !~ '^sess_[a-zA-Z0-9_-]{4,40}$')::int FROM {{ source('raw', 'web_events') }}) AS invalid_session_ids,
  COALESCE((SELECT counter_value::int FROM {{ source('raw', 'ingest_counters') }} WHERE counter_key = 'duplicate_retries_absorbed'), 0) AS duplicate_retries_absorbed,
  (SELECT COUNT(*) FILTER (WHERE ingested_at >= NOW() - INTERVAL '24 hours')::int FROM {{ ref('stg_web_events_clean') }}) AS events_last_24h,
  COALESCE((SELECT ROUND((COUNT(*) FILTER (WHERE ingested_at >= NOW() - INTERVAL '7 days'))::numeric / 7.0, 1) FROM {{ ref('stg_web_events_clean') }}), 0) AS avg_daily_events_7d,
  (SELECT ROUND(PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY ingest_latency_ms))::int FROM {{ source('raw', 'web_events') }} WHERE ingest_latency_ms IS NOT NULL) AS p50_ingest_ms,
  (SELECT ROUND(PERCENTILE_CONT(0.95) WITHIN GROUP (ORDER BY ingest_latency_ms))::int FROM {{ source('raw', 'web_events') }} WHERE ingest_latency_ms IS NOT NULL) AS p95_ingest_ms,
  (SELECT COUNT(*) FILTER (WHERE ingest_latency_ms IS NOT NULL)::int FROM {{ source('raw', 'web_events') }}) AS measured_latency_samples
