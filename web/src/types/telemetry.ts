export const ALLOWED_EVENTS = [
  "page_view",
  "project_click",
  "cv_download",
  "outbound_click",
] as const;

export type EventName = (typeof ALLOWED_EVENTS)[number];

export interface ClientEventPayload {
  event_id: string;
  session_id: string;
  event_name: EventName;
  page_path: string;
  target_id?: string | null;
  referrer?: string | null;
  client_ts: string;
  metadata?: Record<string, string | number | boolean | null>;
}

export type SessionReceiptStatus =
  | "pending"
  | "accepted"
  | "deduplicated"
  | "failed";

export interface SessionReceiptEntry {
  event_id: string;
  session_tag: string;
  event_name: EventName;
  page_path: string;
  target_id: string | null;
  client_ts: string;
  status: SessionReceiptStatus;
}

export interface AnonymizedSampleRow {
  session_tag: string;
  event_name: EventName;
  page_path: string;
  target_id: string | null;
  traffic_source: string;
  device_type: string;
  country_code: string;
  event_ts_vn: string;
  is_bot?: boolean;
}

export interface DailyTrendPoint {
  date_vn: string;
  page_views: number;
  sessions: number;
  project_clicks: number;
  cv_downloads: number;
  outbound_clicks: number;
}

export interface HourlyActivityPoint {
  hour: string;
  events: number;
  sessions: number;
}

export interface MartSessionSampleRow {
  session_tag: string;
  session_start_vn: string;
  duration_sec: number;
  page_views: number;
  has_project_click: boolean;
  has_cv_download: boolean;
  traffic_source: string;
  device_type: string;
  country_code: string;
}

export interface AnalyticsResponse {
  status: "healthy" | "degraded";
  cached: boolean;
  generated_at: string;
  summary: {
    total_raw_events: number;
    total_clean_events: number;
    total_sessions: number;
    page_views: number;
    project_clicks: number;
    cv_downloads: number;
    outbound_clicks: number;
    bots_filtered: number;
    internal_filtered: number;
    avg_session_duration_sec: number;
    median_engaged_duration_sec: number;
    bounce_rate_pct: number;
    duplicate_retries_absorbed: number;
    p50_ingest_ms: number | null;
    p95_ingest_ms: number | null;
    measured_latency_samples: number;
    last_ingested_at: string | null;
    seconds_since_last_event: number | null;
  };
  data_quality: {
    duplicate_event_ids: number;
    null_session_ids: number;
    invalid_event_names: number;
    bots_filtered: number;
    internal_filtered: number;
    future_timestamps: number;
    unexpected_page_paths: number;
    invalid_session_ids: number;
    duplicate_retries_absorbed: number;
    events_last_24h: number;
    avg_daily_events_7d: number;
    freshness_status: "empty" | "ok" | "stale";
    volume_anomaly_status: "ok" | "spike";
    agg_daily_kpi_rows: number;
    last_agg_updated_at: string | null;
    all_checks_passing: boolean;
  };
  daily_trend: DailyTrendPoint[];
  hourly_activity?: HourlyActivityPoint[];
  traffic_sources: Array<{ source: string; events: number; sessions: number }>;
  device_breakdown: Array<{ device_type: string; events: number }>;
  top_projects: Array<{ target_id: string; clicks: number }>;
  funnel: Array<{ step: string; count: number }>;
  samples: {
    raw: AnonymizedSampleRow[];
    stg: AnonymizedSampleRow[];
    mart: MartSessionSampleRow[];
  };
}
