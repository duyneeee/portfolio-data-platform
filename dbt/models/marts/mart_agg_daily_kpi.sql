{{ config(
  materialized='incremental',
  unique_key='event_date_vn',
  incremental_strategy='delete+insert',
  schema='mart',
  alias='agg_daily_kpi'
) }}

-- Gold physical daily rollup (1 row = 1 Vietnam calendar day in UTC+7).
-- Refreshed daily by dbt build in GitHub Actions with a 2-day rolling window.
SELECT
  event_date_vn,
  COUNT(*)::int AS total_events,
  COUNT(DISTINCT session_id)::int AS total_sessions,
  COUNT(*) FILTER (WHERE event_name = 'page_view')::int AS page_views,
  COUNT(*) FILTER (WHERE event_name = 'project_click')::int AS project_clicks,
  COUNT(*) FILTER (WHERE event_name = 'cv_download')::int AS cv_downloads,
  COUNT(*) FILTER (WHERE event_name = 'outbound_click')::int AS outbound_clicks,
  NOW() AS updated_at
FROM {{ ref('stg_web_events_clean') }}
{% if is_incremental() %}
WHERE event_date_vn >= ((NOW() AT TIME ZONE 'Asia/Ho_Chi_Minh')::date - 2)
{% endif %}
GROUP BY event_date_vn
