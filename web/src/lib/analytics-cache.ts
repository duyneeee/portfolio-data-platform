import type { AnalyticsResponse } from "@/types/telemetry";

let lastGoodSnapshot: AnalyticsResponse | null = null;

function buildEmptyBaselineSnapshot(): AnalyticsResponse {
  return {
    status: "degraded",
    cached: true,
    generated_at: new Date().toISOString(),
    summary: {
      total_raw_events: 0,
      total_clean_events: 0,
      total_sessions: 0,
      page_views: 0,
      project_clicks: 0,
      cv_downloads: 0,
      outbound_clicks: 0,
      bots_filtered: 0,
      avg_session_duration_sec: 0,
      last_ingested_at: null,
      seconds_since_last_event: null,
    },
    data_quality: {
      duplicate_event_ids: 0,
      null_session_ids: 0,
      invalid_event_names: 0,
      bots_filtered: 0,
      agg_daily_kpi_rows: 0,
      last_agg_updated_at: null,
      all_checks_passing: true,
    },
    daily_trend: [],
    traffic_sources: [],
    device_breakdown: [],
    top_projects: [],
    funnel: [
      { step: "Sessions", count: 0 },
      { step: "Project Click", count: 0 },
      { step: "CV Download", count: 0 },
      { step: "Outbound Contact", count: 0 },
    ],
    samples: {
      raw: [],
      stg: [],
      mart: [],
    },
  };
}

export function setCachedAnalyticsSnapshot(snapshot: AnalyticsResponse): void {
  lastGoodSnapshot = {
    ...snapshot,
    cached: false,
  };
}

export function getFallbackAnalyticsSnapshot(): AnalyticsResponse {
  if (!lastGoodSnapshot) {
    return buildEmptyBaselineSnapshot();
  }

  return {
    ...lastGoodSnapshot,
    status: "degraded",
    cached: true,
  };
}
