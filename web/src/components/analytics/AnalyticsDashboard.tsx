"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AlertCircle, Database, RefreshCw } from "lucide-react";
import { analyticsCopy } from "@/i18n/analytics";
import { useI18n } from "@/i18n/I18nProvider";
import type { AnalyticsResponse } from "@/types/telemetry";
import { LiveArchitectureDiagram } from "./LiveArchitectureDiagram";
import {
  SessionDataReceipt,
  useSessionReceiptEntries,
} from "./SessionDataReceipt";
import { MedallionInspector } from "./MedallionInspector";
import { DataQualityPanel } from "./DataQualityPanel";
import { KpiSummaryCards } from "./KpiSummaryCards";
import { AnalyticsChartsLoader } from "./AnalyticsChartsLoader";
import { SemanticDefinitions } from "./SemanticDefinitions";

const BASELINE_SNAPSHOT: AnalyticsResponse = {
  status: "degraded",
  cached: true,
  generated_at: "",
  summary: {
    total_raw_events: 0,
    total_clean_events: 0,
    total_sessions: 0,
    page_views: 0,
    project_clicks: 0,
    cv_downloads: 0,
    outbound_clicks: 0,
    bots_filtered: 0,
    internal_filtered: 0,
    avg_session_duration_sec: 0,
    median_engaged_duration_sec: 0,
    bounce_rate_pct: 0,
    duplicate_retries_absorbed: 0,
    p50_ingest_ms: null,
    p95_ingest_ms: null,
    measured_latency_samples: 0,
    last_ingested_at: null,
    seconds_since_last_event: null,
  },
  data_quality: {
    duplicate_event_ids: 0,
    null_session_ids: 0,
    invalid_event_names: 0,
    bots_filtered: 0,
    internal_filtered: 0,
    future_timestamps: 0,
    unexpected_page_paths: 0,
    invalid_session_ids: 0,
    duplicate_retries_absorbed: 0,
    events_last_24h: 0,
    avg_daily_events_7d: 0,
    freshness_status: "empty",
    volume_anomaly_status: "ok",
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

function formatSnapshotTime(iso: string, fallback: string): string {
  if (!iso) return fallback;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return fallback;
  return `${date.toISOString().slice(11, 19)} UTC`;
}

export function AnalyticsDashboard() {
  const { lang } = useI18n();
  const copy = analyticsCopy[lang].header;
  const sessionEntries = useSessionReceiptEntries();

  const [data, setData] = useState<AnalyticsResponse>(BASELINE_SNAPSHOT);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const mountedRef = useRef(true);

  const fetchSnapshot = useCallback(async () => {
    setRefreshing(true);
    try {
      const response = await fetch("/api/analytics", { cache: "no-store" });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const json = (await response.json()) as AnalyticsResponse;
      if (!mountedRef.current) return;
      setData(json);
      setHasLoaded(true);
    } catch {
      if (!mountedRef.current) return;
      setData((prev) => ({
        ...prev,
        status: "degraded",
        cached: true,
      }));
      setHasLoaded(true);
    } finally {
      if (mountedRef.current) {
        setRefreshing(false);
      }
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    let active = true;

    const loadSnapshot = () => {
      fetch("/api/analytics", { cache: "no-store" })
        .then(async (res) => {
          if (!active) return;
          if (!res.ok) {
            setData((prev) => ({
              ...prev,
              status: "degraded",
              cached: true,
            }));
            setHasLoaded(true);
            return;
          }
          const json = (await res.json()) as AnalyticsResponse;
          if (!active) return;
          setData(json);
          setHasLoaded(true);
        })
        .catch(() => {
          if (!active) return;
          setData((prev) => ({
            ...prev,
            status: "degraded",
            cached: true,
          }));
          setHasLoaded(true);
        });
    };

    loadSnapshot();

    let timer: number | undefined;
    const onTelemetry = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(loadSnapshot, 850);
    };

    window.addEventListener("portfolio:telemetry", onTelemetry);

    return () => {
      active = false;
      mountedRef.current = false;
      window.clearTimeout(timer);
      window.removeEventListener("portfolio:telemetry", onTelemetry);
    };
  }, []);

  const showCachedBadge = hasLoaded && (data.cached || data.status === "degraded");

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:gap-8 sm:px-6 sm:py-12">
      {/* 1. Header */}
      <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="min-w-0 space-y-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="mono-label text-[var(--primary)]">
              {copy.eyebrow}
            </span>

            {/* ● LIVE Chip */}
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-xs font-bold text-[var(--text)]">
              <span
                className="h-2 w-2 rounded-full border border-[var(--on-accent)] bg-[var(--accent)]"
                aria-hidden="true"
              />
              <span>{copy.liveBadge}</span>
            </span>

            {/* Cached / Degraded Fallback Badge */}
            {showCachedBadge && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--primary)]/40 bg-[var(--surface-2)] px-3 py-1 font-mono text-xs font-semibold text-[var(--primary)]">
                <Database className="h-3 w-3" aria-hidden="true" />
                <span>{copy.cachedBadge}</span>
              </span>
            )}
          </div>

          <h1 className="font-display text-4xl font-black uppercase tracking-tight text-[var(--text)] sm:text-5xl">
            {copy.title}
          </h1>

          <p className="max-w-3xl text-sm text-[var(--text-mute)] sm:text-base">
            {copy.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs text-[var(--text-mute)]">
            {copy.lastUpdatedPrefix}:{" "}
            <strong className="text-[var(--text)]">
              {formatSnapshotTime(data.generated_at, copy.neverUpdated)}
            </strong>
          </span>

          <button
            type="button"
            onClick={() => void fetchSnapshot()}
            disabled={refreshing}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 font-mono text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)] disabled:opacity-60"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
              aria-hidden="true"
            />
            <span>{refreshing ? copy.refreshingLabel : copy.refreshLabel}</span>
          </button>
        </div>
      </header>

      {/* Graceful Degradation Notice */}
      {showCachedBadge && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-2xl border border-[var(--primary)]/35 bg-[var(--surface-2)]/70 px-4 py-3 text-xs text-[var(--text)] sm:text-sm"
        >
          <AlertCircle
            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]"
            aria-hidden="true"
          />
          <span>{copy.degradedNotice}</span>
        </div>
      )}

      {/* 2. Live Architecture Diagram (Above the Fold) */}
      <LiveArchitectureDiagram
        lang={lang}
        data={data}
        sessionEventCount={sessionEntries.length}
        onRefreshAnalytics={fetchSnapshot}
      />

      {/* 3. Current Session Data Receipt */}
      <SessionDataReceipt lang={lang} />

      {/* 4. KPI Summary Cards */}
      <KpiSummaryCards lang={lang} data={data} />

      {/* 5. Interactive Lazy-Loaded Charts */}
      <AnalyticsChartsLoader lang={lang} data={data} isLoading={!hasLoaded} />

      {/* 6. Medallion Layer Inspector (raw | stg | mart) */}
      <MedallionInspector lang={lang} data={data} />

      {/* 7. Data Quality Panel */}
      <DataQualityPanel lang={lang} data={data} />

      {/* 8. Metric Definitions (Semantic Layer Table) + Privacy & Anti-Noise Footer */}
      <SemanticDefinitions lang={lang} />
    </div>
  );
}
