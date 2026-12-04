-- =============================================================================
-- File: sql/supabase/01_raw.sql
-- Purpose: Create the Bronze (raw) schema, append-only web_events table,
--          performance/watermark indexes, and strict Row-Level Security (RLS).
-- Layer: Raw (Bronze)
-- Grain: 1 valid ingested event (append-only, keyed by UUID v4 event_id)
-- Idempotency: Safe to re-run (CREATE SCHEMA/TABLE/INDEX IF NOT EXISTS,
--              idempotent REVOKE/GRANT, RLS enable).
-- =============================================================================

CREATE SCHEMA IF NOT EXISTS raw;

REVOKE ALL ON SCHEMA raw FROM PUBLIC, anon, authenticated;
GRANT USAGE ON SCHEMA raw TO service_role;

CREATE TABLE IF NOT EXISTS raw.web_events (
  event_id     UUID        PRIMARY KEY,
  session_id   TEXT        NOT NULL,
  event_name   TEXT        NOT NULL CHECK (event_name IN ('page_view', 'project_click', 'cv_download', 'outbound_click')),
  page_path    TEXT        NOT NULL,
  target_id    TEXT,
  referrer     TEXT,
  country_code TEXT        NOT NULL DEFAULT 'UNKNOWN',
  city         TEXT        NOT NULL DEFAULT 'UNKNOWN',
  device_type  TEXT        NOT NULL DEFAULT 'unknown',
  user_agent   TEXT,
  ip_hash      TEXT        NOT NULL,
  is_bot       BOOLEAN     NOT NULL DEFAULT FALSE,
  client_ts    TIMESTAMPTZ NOT NULL,
  ingested_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  metadata     JSONB       NOT NULL DEFAULT '{}'::jsonb
);

-- Indexes: ingested_at is the primary incremental watermark for Layer 2 ETL
CREATE INDEX IF NOT EXISTS idx_web_events_ingested_at
  ON raw.web_events (ingested_at);

CREATE INDEX IF NOT EXISTS idx_web_events_session_id
  ON raw.web_events (session_id);

CREATE INDEX IF NOT EXISTS idx_web_events_event_name
  ON raw.web_events (event_name);

-- Row-Level Security: zero public/anon/authenticated policies -> default deny.
-- Only service_role (which bypasses RLS and holds explicit grants) can read/insert.
ALTER TABLE raw.web_events ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE raw.web_events FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT ON TABLE raw.web_events TO service_role;
