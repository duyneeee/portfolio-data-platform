-- =============================================================================
-- File: sql/supabase/03_mart.sql
-- Purpose: Create the Gold (mart) schema, near-real-time analytics views,
--          failable Data Quality summary view, physical daily KPI rollup table,
--          and service_role-only RPC wrappers in public for Next.js PostgREST.
-- Layer: Mart (Gold) + Public Service-Role RPC Boundary
-- Grain:
--   - mart.vw_fact_web_events : 1 clean human event
--   - mart.vw_fact_sessions   : 1 browser-tab session (session_id)
--   - mart.vw_data_quality    : 1 live DQ status row (failable + schema checks)
--   - mart.agg_daily_kpi      : 1 Vietnam calendar day (event_date_vn)
-- Idempotency: Safe to re-run (CREATE SCHEMA/TABLE IF NOT EXISTS,
--              CREATE OR REPLACE VIEW/FUNCTION, idempotent REVOKE/GRANT).
-- =============================================================================

CREATE SCHEMA IF NOT EXISTS mart;

REVOKE ALL ON SCHEMA mart FROM PUBLIC, anon, authenticated;
GRANT USAGE ON SCHEMA mart TO service_role;

-- 1. Fact View: Clean Web Events (synced with dbt mart_fact_web_events.sql)
CREATE OR REPLACE VIEW mart.vw_fact_web_events AS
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
FROM stg.vw_web_events_clean;

REVOKE ALL ON TABLE mart.vw_fact_web_events FROM PUBLIC, anon, authenticated;
GRANT SELECT ON TABLE mart.vw_fact_web_events TO service_role;

-- 2. Fact View: Tab Sessions (synced with dbt mart_fact_sessions.sql)
CREATE OR REPLACE VIEW mart.vw_fact_sessions AS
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
FROM stg.vw_web_events_clean
GROUP BY session_id;

REVOKE ALL ON TABLE mart.vw_fact_sessions FROM PUBLIC, anon, authenticated;
GRANT SELECT ON TABLE mart.vw_fact_sessions TO service_role;

-- 3. Physical Daily Aggregation Table (managed by dbt incremental / daily cron)
CREATE TABLE IF NOT EXISTS mart.agg_daily_kpi (
  event_date_vn   DATE        PRIMARY KEY,
  total_events    INT         NOT NULL,
  total_sessions  INT         NOT NULL,
  page_views      INT         NOT NULL,
  project_clicks  INT         NOT NULL,
  cv_downloads    INT         NOT NULL,
  outbound_clicks INT         NOT NULL,
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

REVOKE ALL ON TABLE mart.agg_daily_kpi FROM PUBLIC, anon, authenticated;
GRANT SELECT ON TABLE mart.agg_daily_kpi TO service_role;

-- 4. Live Data Quality View (synced with dbt mart_data_quality.sql)
CREATE OR REPLACE VIEW mart.vw_data_quality AS
SELECT
  (SELECT COUNT(*)::int FROM raw.web_events) AS total_raw_events,
  (SELECT COUNT(*)::int FROM stg.vw_web_events_clean) AS total_clean_events,
  (SELECT COUNT(*) FILTER (WHERE is_bot = TRUE)::int FROM raw.web_events) AS bots_filtered,
  (SELECT (COUNT(*) - COUNT(DISTINCT event_id))::int FROM raw.web_events) AS duplicate_event_ids,
  (SELECT COUNT(*) FILTER (WHERE session_id IS NULL OR BTRIM(session_id) = '')::int FROM raw.web_events) AS null_session_ids,
  (SELECT COUNT(*) FILTER (WHERE event_name NOT IN ('page_view', 'project_click', 'cv_download', 'outbound_click'))::int FROM raw.web_events) AS invalid_event_names,
  (SELECT MAX(ingested_at) FROM raw.web_events) AS last_ingested_at,
  (SELECT COUNT(*)::int FROM mart.agg_daily_kpi) AS agg_daily_kpi_rows,
  (SELECT MAX(updated_at) FROM mart.agg_daily_kpi) AS last_agg_updated_at,
  (SELECT COUNT(*) FILTER (WHERE LOWER(COALESCE(metadata->>'is_internal', 'false')) IN ('true', 't', '1', 'yes', 'y', 'on'))::int FROM raw.web_events) AS internal_filtered,
  (SELECT COUNT(*) FILTER (WHERE client_ts > ingested_at + INTERVAL '5 minutes')::int FROM raw.web_events) AS future_timestamps,
  (SELECT COUNT(*) FILTER (WHERE page_path !~ '^/(|projects(/[a-z0-9-]+)?|analytics|dbt-docs(/.*)?)$')::int FROM raw.web_events) AS unexpected_page_paths,
  (SELECT COUNT(*) FILTER (WHERE session_id !~ '^sess_[a-zA-Z0-9_-]{4,40}$')::int FROM raw.web_events) AS invalid_session_ids,
  COALESCE((SELECT counter_value::int FROM raw.ingest_counters WHERE counter_key = 'duplicate_retries_absorbed'), 0) AS duplicate_retries_absorbed,
  (SELECT COUNT(*) FILTER (WHERE ingested_at >= NOW() - INTERVAL '24 hours')::int FROM stg.vw_web_events_clean) AS events_last_24h,
  COALESCE((SELECT ROUND((COUNT(*) FILTER (WHERE ingested_at >= NOW() - INTERVAL '7 days'))::numeric / 7.0, 1) FROM stg.vw_web_events_clean), 0) AS avg_daily_events_7d,
  (SELECT ROUND(PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY ingest_latency_ms))::int FROM raw.web_events WHERE ingest_latency_ms IS NOT NULL) AS p50_ingest_ms,
  (SELECT ROUND(PERCENTILE_CONT(0.95) WITHIN GROUP (ORDER BY ingest_latency_ms))::int FROM raw.web_events WHERE ingest_latency_ms IS NOT NULL) AS p95_ingest_ms,
  (SELECT COUNT(*) FILTER (WHERE ingest_latency_ms IS NOT NULL)::int FROM raw.web_events) AS measured_latency_samples;

REVOKE ALL ON TABLE mart.vw_data_quality FROM PUBLIC, anon, authenticated;
GRANT SELECT ON TABLE mart.vw_data_quality TO service_role;

-- 5. Daily KPI Upsert Function (rolling lookback window handles UTC+7 boundaries)
CREATE OR REPLACE FUNCTION mart.refresh_agg_daily_kpi(p_lookback_days INT DEFAULT 2)
RETURNS INT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = stg, mart, pg_temp
AS $$
DECLARE
  v_affected INT := 0;
BEGIN
  WITH daily AS (
    SELECT
      event_date_vn,
      COUNT(*)::int AS total_events,
      COUNT(DISTINCT session_id)::int AS total_sessions,
      COUNT(*) FILTER (WHERE event_name = 'page_view')::int AS page_views,
      COUNT(*) FILTER (WHERE event_name = 'project_click')::int AS project_clicks,
      COUNT(*) FILTER (WHERE event_name = 'cv_download')::int AS cv_downloads,
      COUNT(*) FILTER (WHERE event_name = 'outbound_click')::int AS outbound_clicks
    FROM stg.vw_web_events_clean
    WHERE p_lookback_days IS NULL
       OR event_date_vn >= ((NOW() AT TIME ZONE 'Asia/Ho_Chi_Minh')::date - p_lookback_days)
    GROUP BY event_date_vn
  ),
  upserted AS (
    INSERT INTO mart.agg_daily_kpi (
      event_date_vn,
      total_events,
      total_sessions,
      page_views,
      project_clicks,
      cv_downloads,
      outbound_clicks,
      updated_at
    )
    SELECT
      event_date_vn,
      total_events,
      total_sessions,
      page_views,
      project_clicks,
      cv_downloads,
      outbound_clicks,
      NOW()
    FROM daily
    ON CONFLICT (event_date_vn) DO UPDATE SET
      total_events    = EXCLUDED.total_events,
      total_sessions  = EXCLUDED.total_sessions,
      page_views      = EXCLUDED.page_views,
      project_clicks  = EXCLUDED.project_clicks,
      cv_downloads    = EXCLUDED.cv_downloads,
      outbound_clicks = EXCLUDED.outbound_clicks,
      updated_at      = NOW()
    RETURNING 1
  )
  SELECT COUNT(*)::int INTO v_affected FROM upserted;

  RETURN COALESCE(v_affected, 0);
END;
$$;

REVOKE ALL ON FUNCTION mart.refresh_agg_daily_kpi(INT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION mart.refresh_agg_daily_kpi(INT) TO service_role;

-- 6. Service-Role-Only RPC: Idempotent Event Ingestion
CREATE OR REPLACE FUNCTION public.rpc_ingest_web_event(p_event JSONB)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = raw, pg_temp
AS $$
DECLARE
  v_event_id    UUID;
  v_inserted_id UUID;
  v_latency_ms  INT;
  v_is_test     BOOLEAN := FALSE;
BEGIN
  v_event_id := (p_event->>'event_id')::uuid;
  v_latency_ms := NULLIF(p_event->>'ingest_latency_ms', '')::int;
  v_is_test := (
    LOWER(COALESCE(p_event->'metadata'->>'is_load_test', 'false')) IN ('true', 't', '1', 'yes', 'y', 'on')
    OR LOWER(COALESCE(p_event->'metadata'->>'is_test', 'false')) IN ('true', 't', '1', 'yes', 'y', 'on')
  );

  INSERT INTO raw.web_events (
    event_id,
    session_id,
    event_name,
    page_path,
    target_id,
    referrer,
    country_code,
    city,
    device_type,
    user_agent,
    ip_hash,
    is_bot,
    client_ts,
    ingested_at,
    metadata,
    ingest_latency_ms
  )
  VALUES (
    v_event_id,
    p_event->>'session_id',
    p_event->>'event_name',
    p_event->>'page_path',
    NULLIF(p_event->>'target_id', ''),
    NULLIF(p_event->>'referrer', ''),
    COALESCE(NULLIF(p_event->>'country_code', ''), 'UNKNOWN'),
    COALESCE(NULLIF(p_event->>'city', ''), 'UNKNOWN'),
    COALESCE(NULLIF(p_event->>'device_type', ''), 'unknown'),
    p_event->>'user_agent',
    COALESCE(p_event->>'ip_hash', ''),
    COALESCE((p_event->>'is_bot')::boolean, FALSE),
    (p_event->>'client_ts')::timestamptz,
    COALESCE((p_event->>'ingested_at')::timestamptz, NOW()),
    CASE
      WHEN p_event->'metadata' IS NULL OR jsonb_typeof(p_event->'metadata') <> 'object' THEN '{}'::jsonb
      ELSE p_event->'metadata'
    END,
    CASE
      WHEN v_latency_ms IS NULL THEN NULL
      ELSE GREATEST(1, LEAST(v_latency_ms, 60000))
    END
  )
  ON CONFLICT (event_id) DO NOTHING
  RETURNING event_id INTO v_inserted_id;

  IF v_inserted_id IS NULL AND NOT v_is_test THEN
    INSERT INTO raw.ingest_counters (counter_key, counter_value, updated_at)
    VALUES ('duplicate_retries_absorbed', 1, NOW())
    ON CONFLICT (counter_key) DO UPDATE SET
      counter_value = raw.ingest_counters.counter_value + 1,
      updated_at    = NOW();
  END IF;

  RETURN jsonb_build_object(
    'status', 'accepted',
    'event_id', v_event_id,
    'deduplicated', (v_inserted_id IS NULL)
  );
END;
$$;

REVOKE ALL ON FUNCTION public.rpc_ingest_web_event(JSONB) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_ingest_web_event(JSONB) TO service_role;

-- 7. Service-Role-Only RPC: Record Measured Ingestion Latency
CREATE OR REPLACE FUNCTION public.rpc_record_ingest_latency(p_event_id UUID, p_latency_ms INT)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = raw, pg_temp
AS $$
BEGIN
  UPDATE raw.web_events
  SET ingest_latency_ms = GREATEST(1, LEAST(p_latency_ms, 60000))
  WHERE event_id = p_event_id
    AND ingest_latency_ms IS NULL;
END;
$$;

REVOKE ALL ON FUNCTION public.rpc_record_ingest_latency(UUID, INT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_record_ingest_latency(UUID, INT) TO service_role;

-- 8. Service-Role-Only RPC: Anonymized Analytics Snapshot (AnalyticsResponse)
CREATE OR REPLACE FUNCTION public.rpc_get_analytics_snapshot()
RETURNS JSONB
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = raw, stg, mart, pg_temp
AS $$
DECLARE
  v_dq                   RECORD;
  v_total_sessions       INT := 0;
  v_page_views           INT := 0;
  v_project_clicks       INT := 0;
  v_cv_downloads         INT := 0;
  v_outbound_clicks      INT := 0;
  v_avg_dur_sec          INT := 0;
  v_median_engaged_sec   INT := 0;
  v_bounce_rate_pct      NUMERIC := 0;
  v_freshness_status     TEXT := 'empty';
  v_volume_status        TEXT := 'ok';
  v_daily_trend          JSONB := '[]'::jsonb;
  v_traffic_sources      JSONB := '[]'::jsonb;
  v_devices              JSONB := '[]'::jsonb;
  v_top_projects         JSONB := '[]'::jsonb;
  v_funnel               JSONB := '[]'::jsonb;
  v_samples_raw          JSONB := '[]'::jsonb;
  v_samples_stg          JSONB := '[]'::jsonb;
  v_samples_mart         JSONB := '[]'::jsonb;
  v_now                  TIMESTAMPTZ := NOW();
BEGIN
  SELECT * INTO v_dq FROM mart.vw_data_quality;

  SELECT
    COUNT(*)::int,
    COALESCE(ROUND(AVG(duration_sec))::int, 0),
    COALESCE(
      ROUND(PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY duration_sec) FILTER (WHERE total_events > 1))::int,
      0
    ),
    COALESCE(
      ROUND(100.0 * COUNT(*) FILTER (WHERE total_events = 1) / NULLIF(COUNT(*), 0), 1),
      0
    )
  INTO v_total_sessions, v_avg_dur_sec, v_median_engaged_sec, v_bounce_rate_pct
  FROM mart.vw_fact_sessions;

  SELECT
    COUNT(*) FILTER (WHERE event_name = 'page_view')::int,
    COUNT(*) FILTER (WHERE event_name = 'project_click')::int,
    COUNT(*) FILTER (WHERE event_name = 'cv_download')::int,
    COUNT(*) FILTER (WHERE event_name = 'outbound_click')::int
  INTO v_page_views, v_project_clicks, v_cv_downloads, v_outbound_clicks
  FROM mart.vw_fact_web_events;

  IF v_dq.last_ingested_at IS NULL THEN
    v_freshness_status := 'empty';
  ELSIF v_dq.last_ingested_at >= (v_now - INTERVAL '7 days') THEN
    v_freshness_status := 'ok';
  ELSE
    v_freshness_status := 'stale';
  END IF;

  IF COALESCE(v_dq.avg_daily_events_7d, 0) < 5
     OR COALESCE(v_dq.events_last_24h, 0) <= (COALESCE(v_dq.avg_daily_events_7d, 0) * 4 + 20) THEN
    v_volume_status := 'ok';
  ELSE
    v_volume_status := 'spike';
  END IF;

  SELECT COALESCE(
    jsonb_agg(
      jsonb_build_object(
        'date_vn', to_char(d.event_date_vn, 'YYYY-MM-DD'),
        'page_views', d.page_views,
        'sessions', d.sessions,
        'project_clicks', d.project_clicks,
        'cv_downloads', d.cv_downloads,
        'outbound_clicks', d.outbound_clicks
      )
      ORDER BY d.event_date_vn ASC
    ),
    '[]'::jsonb
  )
  INTO v_daily_trend
  FROM (
    SELECT
      event_date_vn,
      COUNT(*) FILTER (WHERE event_name = 'page_view')::int AS page_views,
      COUNT(DISTINCT session_id)::int AS sessions,
      COUNT(*) FILTER (WHERE event_name = 'project_click')::int AS project_clicks,
      COUNT(*) FILTER (WHERE event_name = 'cv_download')::int AS cv_downloads,
      COUNT(*) FILTER (WHERE event_name = 'outbound_click')::int AS outbound_clicks
    FROM mart.vw_fact_web_events
    WHERE event_date_vn >= ((v_now AT TIME ZONE 'Asia/Ho_Chi_Minh')::date - 29)
    GROUP BY event_date_vn
  ) d;

  SELECT COALESCE(
    jsonb_agg(
      jsonb_build_object(
        'source', s.traffic_source,
        'events', s.events,
        'sessions', s.sessions
      )
      ORDER BY s.events DESC, s.traffic_source ASC
    ),
    '[]'::jsonb
  )
  INTO v_traffic_sources
  FROM (
    SELECT
      traffic_source,
      COUNT(*)::int AS events,
      COUNT(DISTINCT session_id)::int AS sessions
    FROM mart.vw_fact_web_events
    GROUP BY traffic_source
  ) s;

  SELECT COALESCE(
    jsonb_agg(
      jsonb_build_object(
        'device_type', dv.device_type,
        'events', dv.events
      )
      ORDER BY dv.events DESC, dv.device_type ASC
    ),
    '[]'::jsonb
  )
  INTO v_devices
  FROM (
    SELECT
      device_type,
      COUNT(*)::int AS events
    FROM mart.vw_fact_web_events
    GROUP BY device_type
  ) dv;

  SELECT COALESCE(
    jsonb_agg(
      jsonb_build_object(
        'target_id', p.target_id,
        'clicks', p.clicks
      )
      ORDER BY p.clicks DESC, p.target_id ASC
    ),
    '[]'::jsonb
  )
  INTO v_top_projects
  FROM (
    SELECT
      target_id,
      COUNT(*)::int AS clicks
    FROM mart.vw_fact_web_events
    WHERE event_name = 'project_click'
      AND target_id IS NOT NULL
      AND BTRIM(target_id) <> ''
    GROUP BY target_id
    ORDER BY clicks DESC, target_id ASC
    LIMIT 10
  ) p;

  SELECT jsonb_build_array(
    jsonb_build_object('step', 'Tab Sessions', 'count', COUNT(*)::int),
    jsonb_build_object('step', 'Project Click', 'count', COUNT(*) FILTER (WHERE has_project_click)::int),
    jsonb_build_object('step', 'CV Download', 'count', COUNT(*) FILTER (WHERE has_cv_download)::int),
    jsonb_build_object('step', 'Outbound Contact', 'count', COUNT(*) FILTER (WHERE outbound_clicks > 0)::int)
  )
  INTO v_funnel
  FROM mart.vw_fact_sessions;

  SELECT COALESCE(
    jsonb_agg(
      jsonb_build_object(
        'session_tag', r.session_tag,
        'event_name', r.event_name,
        'page_path', r.page_path,
        'target_id', r.target_id,
        'traffic_source', r.traffic_source,
        'device_type', r.device_type,
        'country_code', r.country_code,
        'event_ts_vn', to_char(r.event_ts_vn, 'YYYY-MM-DD"T"HH24:MI:SS"+07:00"'),
        'is_bot', r.is_bot
      )
      ORDER BY r.ingested_at DESC
    ),
    '[]'::jsonb
  )
  INTO v_samples_raw
  FROM (
    SELECT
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
      device_type,
      country_code,
      (ingested_at AT TIME ZONE 'Asia/Ho_Chi_Minh') AS event_ts_vn,
      is_bot,
      ingested_at
    FROM raw.web_events
    ORDER BY ingested_at DESC
    LIMIT 15
  ) r;

  SELECT COALESCE(
    jsonb_agg(
      jsonb_build_object(
        'session_tag', st.session_tag,
        'event_name', st.event_name,
        'page_path', st.page_path,
        'target_id', st.target_id,
        'traffic_source', st.traffic_source,
        'device_type', st.device_type,
        'country_code', st.country_code,
        'event_ts_vn', to_char(st.event_ts_vn, 'YYYY-MM-DD"T"HH24:MI:SS"+07:00"')
      )
      ORDER BY st.ingested_at DESC
    ),
    '[]'::jsonb
  )
  INTO v_samples_stg
  FROM (
    SELECT
      session_tag,
      event_name,
      page_path,
      target_id,
      traffic_source,
      device_type,
      country_code,
      event_ts_vn,
      ingested_at
    FROM stg.vw_web_events_clean
    ORDER BY ingested_at DESC
    LIMIT 15
  ) st;

  SELECT COALESCE(
    jsonb_agg(
      jsonb_build_object(
        'session_tag', m.session_tag,
        'session_start_vn', to_char(m.session_start_vn, 'YYYY-MM-DD"T"HH24:MI:SS"+07:00"'),
        'duration_sec', m.duration_sec,
        'page_views', m.page_views,
        'has_project_click', m.has_project_click,
        'has_cv_download', m.has_cv_download,
        'traffic_source', m.traffic_source,
        'device_type', m.device_type,
        'country_code', m.country_code
      )
      ORDER BY m.session_end_vn DESC
    ),
    '[]'::jsonb
  )
  INTO v_samples_mart
  FROM (
    SELECT
      session_tag,
      session_start_vn,
      session_end_vn,
      duration_sec,
      page_views,
      has_project_click,
      has_cv_download,
      traffic_source,
      device_type,
      country_code
    FROM mart.vw_fact_sessions
    ORDER BY session_end_vn DESC
    LIMIT 15
  ) m;

  RETURN jsonb_build_object(
    'status', 'healthy',
    'cached', FALSE,
    'generated_at', to_char(v_now AT TIME ZONE 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'),
    'summary', jsonb_build_object(
      'total_raw_events', COALESCE(v_dq.total_raw_events, 0),
      'total_clean_events', COALESCE(v_dq.total_clean_events, 0),
      'total_sessions', v_total_sessions,
      'page_views', v_page_views,
      'project_clicks', v_project_clicks,
      'cv_downloads', v_cv_downloads,
      'outbound_clicks', v_outbound_clicks,
      'bots_filtered', COALESCE(v_dq.bots_filtered, 0),
      'internal_filtered', COALESCE(v_dq.internal_filtered, 0),
      'avg_session_duration_sec', v_avg_dur_sec,
      'median_engaged_duration_sec', v_median_engaged_sec,
      'bounce_rate_pct', v_bounce_rate_pct,
      'duplicate_retries_absorbed', COALESCE(v_dq.duplicate_retries_absorbed, 0),
      'p50_ingest_ms', v_dq.p50_ingest_ms,
      'p95_ingest_ms', v_dq.p95_ingest_ms,
      'measured_latency_samples', COALESCE(v_dq.measured_latency_samples, 0),
      'last_ingested_at', CASE
        WHEN v_dq.last_ingested_at IS NULL THEN NULL
        ELSE to_char(v_dq.last_ingested_at AT TIME ZONE 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"')
      END,
      'seconds_since_last_event', CASE
        WHEN v_dq.last_ingested_at IS NULL THEN NULL
        ELSE GREATEST(0, EXTRACT(EPOCH FROM (v_now - v_dq.last_ingested_at))::int)
      END
    ),
    'data_quality', jsonb_build_object(
      'duplicate_event_ids', COALESCE(v_dq.duplicate_event_ids, 0),
      'null_session_ids', COALESCE(v_dq.null_session_ids, 0),
      'invalid_event_names', COALESCE(v_dq.invalid_event_names, 0),
      'bots_filtered', COALESCE(v_dq.bots_filtered, 0),
      'internal_filtered', COALESCE(v_dq.internal_filtered, 0),
      'future_timestamps', COALESCE(v_dq.future_timestamps, 0),
      'unexpected_page_paths', COALESCE(v_dq.unexpected_page_paths, 0),
      'invalid_session_ids', COALESCE(v_dq.invalid_session_ids, 0),
      'duplicate_retries_absorbed', COALESCE(v_dq.duplicate_retries_absorbed, 0),
      'events_last_24h', COALESCE(v_dq.events_last_24h, 0),
      'avg_daily_events_7d', COALESCE(v_dq.avg_daily_events_7d, 0),
      'freshness_status', v_freshness_status,
      'volume_anomaly_status', v_volume_status,
      'agg_daily_kpi_rows', COALESCE(v_dq.agg_daily_kpi_rows, 0),
      'last_agg_updated_at', CASE
        WHEN v_dq.last_agg_updated_at IS NULL THEN NULL
        ELSE to_char(v_dq.last_agg_updated_at AT TIME ZONE 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"')
      END,
      'all_checks_passing', (
        COALESCE(v_dq.duplicate_event_ids, 0) = 0
        AND COALESCE(v_dq.null_session_ids, 0) = 0
        AND COALESCE(v_dq.invalid_event_names, 0) = 0
        AND COALESCE(v_dq.future_timestamps, 0) = 0
        AND COALESCE(v_dq.unexpected_page_paths, 0) = 0
        AND COALESCE(v_dq.invalid_session_ids, 0) = 0
      )
    ),
    'daily_trend', v_daily_trend,
    'traffic_sources', v_traffic_sources,
    'device_breakdown', v_devices,
    'top_projects', v_top_projects,
    'funnel', v_funnel,
    'samples', jsonb_build_object(
      'raw', v_samples_raw,
      'stg', v_samples_stg,
      'mart', v_samples_mart
    )
  );
END;
$$;

REVOKE ALL ON FUNCTION public.rpc_get_analytics_snapshot() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_get_analytics_snapshot() TO service_role;
