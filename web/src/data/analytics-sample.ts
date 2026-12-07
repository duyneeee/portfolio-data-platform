import type {
  AnalyticsResponse,
  DailyTrendPoint,
  HourlyActivityPoint,
} from "@/types/telemetry";

// Deterministic 30-day benchmark ending 2026-12-07 so SSR & client hydration match identically.
const DAILY_TREND_SAMPLE: DailyTrendPoint[] = [
  { date_vn: "2026-11-08", page_views: 28, sessions: 12, project_clicks: 5, cv_downloads: 1, outbound_clicks: 1 },
  { date_vn: "2026-11-09", page_views: 34, sessions: 15, project_clicks: 7, cv_downloads: 2, outbound_clicks: 1 },
  { date_vn: "2026-11-10", page_views: 46, sessions: 19, project_clicks: 9, cv_downloads: 2, outbound_clicks: 1 },
  { date_vn: "2026-11-11", page_views: 52, sessions: 22, project_clicks: 10, cv_downloads: 3, outbound_clicks: 2 },
  { date_vn: "2026-11-12", page_views: 49, sessions: 20, project_clicks: 9, cv_downloads: 3, outbound_clicks: 1 },
  { date_vn: "2026-11-13", page_views: 41, sessions: 17, project_clicks: 8, cv_downloads: 2, outbound_clicks: 1 },
  { date_vn: "2026-11-14", page_views: 31, sessions: 13, project_clicks: 6, cv_downloads: 2, outbound_clicks: 1 },
  { date_vn: "2026-11-15", page_views: 36, sessions: 15, project_clicks: 7, cv_downloads: 2, outbound_clicks: 1 },
  { date_vn: "2026-11-16", page_views: 54, sessions: 23, project_clicks: 11, cv_downloads: 3, outbound_clicks: 2 },
  { date_vn: "2026-11-17", page_views: 58, sessions: 24, project_clicks: 11, cv_downloads: 3, outbound_clicks: 2 },
  { date_vn: "2026-11-18", page_views: 62, sessions: 26, project_clicks: 12, cv_downloads: 4, outbound_clicks: 2 },
  { date_vn: "2026-11-19", page_views: 57, sessions: 23, project_clicks: 11, cv_downloads: 3, outbound_clicks: 2 },
  { date_vn: "2026-11-20", page_views: 48, sessions: 20, project_clicks: 9, cv_downloads: 3, outbound_clicks: 1 },
  { date_vn: "2026-11-21", page_views: 35, sessions: 15, project_clicks: 7, cv_downloads: 2, outbound_clicks: 1 },
  { date_vn: "2026-11-22", page_views: 39, sessions: 16, project_clicks: 7, cv_downloads: 2, outbound_clicks: 1 },
  { date_vn: "2026-11-23", page_views: 55, sessions: 23, project_clicks: 10, cv_downloads: 3, outbound_clicks: 2 },
  { date_vn: "2026-11-24", page_views: 64, sessions: 27, project_clicks: 13, cv_downloads: 4, outbound_clicks: 2 },
  { date_vn: "2026-11-25", page_views: 68, sessions: 28, project_clicks: 13, cv_downloads: 4, outbound_clicks: 2 },
  { date_vn: "2026-11-26", page_views: 61, sessions: 25, project_clicks: 12, cv_downloads: 3, outbound_clicks: 2 },
  { date_vn: "2026-11-27", page_views: 52, sessions: 21, project_clicks: 10, cv_downloads: 3, outbound_clicks: 1 },
  { date_vn: "2026-11-28", page_views: 38, sessions: 16, project_clicks: 7, cv_downloads: 2, outbound_clicks: 1 },
  { date_vn: "2026-11-29", page_views: 42, sessions: 18, project_clicks: 8, cv_downloads: 2, outbound_clicks: 1 },
  { date_vn: "2026-11-30", page_views: 61, sessions: 25, project_clicks: 12, cv_downloads: 3, outbound_clicks: 2 },
  { date_vn: "2026-12-01", page_views: 66, sessions: 27, project_clicks: 13, cv_downloads: 4, outbound_clicks: 2 },
  { date_vn: "2026-12-02", page_views: 71, sessions: 29, project_clicks: 14, cv_downloads: 4, outbound_clicks: 2 },
  { date_vn: "2026-12-03", page_views: 65, sessions: 26, project_clicks: 12, cv_downloads: 3, outbound_clicks: 2 },
  { date_vn: "2026-12-04", page_views: 53, sessions: 22, project_clicks: 10, cv_downloads: 3, outbound_clicks: 1 },
  { date_vn: "2026-12-05", page_views: 37, sessions: 15, project_clicks: 7, cv_downloads: 2, outbound_clicks: 1 },
  { date_vn: "2026-12-06", page_views: 41, sessions: 17, project_clicks: 8, cv_downloads: 1, outbound_clicks: 1 },
  { date_vn: "2026-12-07", page_views: 38, sessions: 13, project_clicks: 6, cv_downloads: 1, outbound_clicks: 1 },
];

const HOURLY_ACTIVITY_SAMPLE: HourlyActivityPoint[] = [
  { hour: "00h", events: 22, sessions: 9 },
  { hour: "01h", events: 14, sessions: 6 },
  { hour: "02h", events: 9, sessions: 4 },
  { hour: "03h", events: 7, sessions: 3 },
  { hour: "04h", events: 8, sessions: 3 },
  { hour: "05h", events: 12, sessions: 5 },
  { hour: "06h", events: 24, sessions: 10 },
  { hour: "07h", events: 46, sessions: 18 },
  { hour: "08h", events: 84, sessions: 31 },
  { hour: "09h", events: 132, sessions: 44 },
  { hour: "10h", events: 158, sessions: 52 },
  { hour: "11h", events: 126, sessions: 42 },
  { hour: "12h", events: 74, sessions: 25 },
  { hour: "13h", events: 89, sessions: 29 },
  { hour: "14h", events: 118, sessions: 38 },
  { hour: "15h", events: 112, sessions: 36 },
  { hour: "16h", events: 96, sessions: 31 },
  { hour: "17h", events: 78, sessions: 26 },
  { hour: "18h", events: 69, sessions: 22 },
  { hour: "19h", events: 98, sessions: 31 },
  { hour: "20h", events: 146, sessions: 46 },
  { hour: "21h", events: 164, sessions: 51 },
  { hour: "22h", events: 118, sessions: 37 },
  { hour: "23h", events: 66, sessions: 21 },
];

export const SAMPLE_ANALYTICS_SNAPSHOT: AnalyticsResponse = {
  status: "healthy",
  cached: false,
  generated_at: "2026-12-07T10:30:00.000Z",
  summary: {
    total_raw_events: 2145,
    total_clean_events: 1888,
    total_sessions: 612,
    page_views: 1482,
    project_clicks: 284,
    cv_downloads: 79,
    outbound_clicks: 43,
    bots_filtered: 214,
    internal_filtered: 43,
    avg_session_duration_sec: 118,
    median_engaged_duration_sec: 142,
    bounce_rate_pct: 28.4,
    duplicate_retries_absorbed: 19,
    p50_ingest_ms: 42,
    p95_ingest_ms: 89,
    measured_latency_samples: 1482,
    last_ingested_at: "2026-12-07T10:28:15.000Z",
    seconds_since_last_event: 105,
  },
  data_quality: {
    duplicate_event_ids: 0,
    null_session_ids: 0,
    invalid_event_names: 0,
    bots_filtered: 214,
    internal_filtered: 43,
    future_timestamps: 0,
    unexpected_page_paths: 0,
    invalid_session_ids: 0,
    duplicate_retries_absorbed: 19,
    events_last_24h: 74,
    avg_daily_events_7d: 63,
    freshness_status: "ok",
    volume_anomaly_status: "ok",
    agg_daily_kpi_rows: 30,
    last_agg_updated_at: "2026-12-07T00:05:12+07:00",
    all_checks_passing: true,
  },
  daily_trend: DAILY_TREND_SAMPLE,
  hourly_activity: HOURLY_ACTIVITY_SAMPLE,
  traffic_sources: [
    { source: "linkedin", events: 774, sessions: 251 },
    { source: "direct", events: 491, sessions: 159 },
    { source: "github", events: 340, sessions: 110 },
    { source: "search", events: 189, sessions: 61 },
    { source: "other", events: 94, sessions: 31 },
  ],
  device_breakdown: [
    { device_type: "desktop", events: 1284 },
    { device_type: "mobile", events: 529 },
    { device_type: "tablet", events: 75 },
  ],
  top_projects: [
    { target_id: "portfolio-e2e-data-platform", clicks: 134 },
    { target_id: "retail-sales-inventory-bi", clicks: 96 },
    { target_id: "saas-subscription-funnel-analytics", clicks: 54 },
  ],
  funnel: [
    { step: "Sessions", count: 612 },
    { step: "Project Click", count: 284 },
    { step: "CV Download", count: 79 },
    { step: "Outbound Contact", count: 43 },
  ],
  samples: {
    raw: [
      {
        session_tag: "A9F2",
        event_name: "page_view",
        page_path: "/analytics",
        target_id: null,
        traffic_source: "linkedin",
        device_type: "desktop",
        country_code: "VN",
        event_ts_vn: "2026-12-07 17:24:12",
        is_bot: false,
      },
      {
        session_tag: "B41C",
        event_name: "project_click",
        page_path: "/projects",
        target_id: "retail-sales-inventory-bi",
        traffic_source: "github",
        device_type: "desktop",
        country_code: "VN",
        event_ts_vn: "2026-12-07 17:19:45",
        is_bot: false,
      },
      {
        session_tag: "BOT0",
        event_name: "page_view",
        page_path: "/",
        target_id: null,
        traffic_source: "other",
        device_type: "desktop",
        country_code: "US",
        event_ts_vn: "2026-12-07 17:15:08",
        is_bot: true,
      },
    ],
    stg: [
      {
        session_tag: "A9F2",
        event_name: "page_view",
        page_path: "/analytics",
        target_id: null,
        traffic_source: "linkedin",
        device_type: "desktop",
        country_code: "VN",
        event_ts_vn: "2026-12-07 17:24:12",
      },
      {
        session_tag: "B41C",
        event_name: "project_click",
        page_path: "/projects",
        target_id: "retail-sales-inventory-bi",
        traffic_source: "github",
        device_type: "desktop",
        country_code: "VN",
        event_ts_vn: "2026-12-07 17:19:45",
      },
      {
        session_tag: "D7E3",
        event_name: "cv_download",
        page_path: "/",
        target_id: "cv-pdf",
        traffic_source: "linkedin",
        device_type: "desktop",
        country_code: "SG",
        event_ts_vn: "2026-12-07 16:48:30",
      },
    ],
    mart: [
      {
        session_tag: "A9F2",
        session_start_vn: "2026-12-07 17:20:03",
        duration_sec: 249,
        page_views: 4,
        has_project_click: true,
        has_cv_download: true,
        traffic_source: "linkedin",
        device_type: "desktop",
        country_code: "VN",
      },
      {
        session_tag: "B41C",
        session_start_vn: "2026-12-07 17:16:10",
        duration_sec: 185,
        page_views: 3,
        has_project_click: true,
        has_cv_download: false,
        traffic_source: "github",
        device_type: "desktop",
        country_code: "VN",
      },
      {
        session_tag: "D7E3",
        session_start_vn: "2026-12-07 16:44:11",
        duration_sec: 162,
        page_views: 3,
        has_project_click: true,
        has_cv_download: true,
        traffic_source: "linkedin",
        device_type: "desktop",
        country_code: "SG",
      },
    ],
  },
};

export function isLiveDataSparse(data: AnalyticsResponse): boolean {
  return (
    data.summary.total_sessions < 25 ||
    data.summary.project_clicks < 3 ||
    data.summary.cv_downloads < 1 ||
    data.traffic_sources.length < 2 ||
    data.daily_trend.length < 7
  );
}

export function deriveHourlyActivity(
  data: AnalyticsResponse,
): HourlyActivityPoint[] {
  if (data.hourly_activity && data.hourly_activity.length > 0) {
    return data.hourly_activity;
  }

  const buckets = Array.from({ length: 24 }, (_, hour) => ({
    hour: `${String(hour).padStart(2, "0")}h`,
    events: 0,
    sessions: 0,
    sessionSet: new Set<string>(),
  }));

  const rows =
    data.samples.stg.length > 0 ? data.samples.stg : data.samples.raw;

  for (const row of rows) {
    const match = /\b(\d{2}):\d{2}/.exec(row.event_ts_vn);
    if (!match) continue;
    const hourNum = Number(match[1]);
    if (Number.isNaN(hourNum) || hourNum < 0 || hourNum > 23) continue;
    buckets[hourNum].events += 1;
    buckets[hourNum].sessionSet.add(row.session_tag);
  }

  return buckets.map((b) => ({
    hour: b.hour,
    events: b.events,
    sessions: b.sessionSet.size,
  }));
}
