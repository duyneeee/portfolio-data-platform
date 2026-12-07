"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Activity,
  ArrowRight,
  BarChart2,
  Code2,
  Database,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import {
  SAMPLE_ANALYTICS_SNAPSHOT,
  isLiveDataSparse,
} from "@/data/analytics-sample";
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
import { AnalyticsInsightsStrip } from "./AnalyticsInsightsStrip";
import { AnalyticsChartsLoader } from "./AnalyticsChartsLoader";
import { SemanticDefinitions } from "./SemanticDefinitions";

const BASELINE_LIVE_SNAPSHOT: AnalyticsResponse = {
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

type ViewTab = "executive" | "engineering";
type DataSourceMode = "sample" | "live";

function formatSnapshotTime(iso: string, fallback: string): string {
  if (!iso) return fallback;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return fallback;
  return `${date.toISOString().slice(11, 19)} UTC`;
}

export function AnalyticsDashboard() {
  const { lang } = useI18n();
  const copy = analyticsCopy[lang].header;
  const modeCopy = analyticsCopy[lang].modeToggle;
  const sessionEntries = useSessionReceiptEntries();

  const [liveData, setLiveData] = useState<AnalyticsResponse>(
    BASELINE_LIVE_SNAPSHOT,
  );
  const [hasLoaded, setHasLoaded] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [viewTab, setViewTab] = useState<ViewTab>("executive");
  const [dataSourceOverride, setDataSourceOverride] =
    useState<DataSourceMode | null>(null);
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
      setLiveData(json);
      setHasLoaded(true);
    } catch {
      if (!mountedRef.current) return;
      setLiveData((prev) => ({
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
            setLiveData((prev) => ({
              ...prev,
              status: "degraded",
              cached: true,
            }));
            setHasLoaded(true);
            return;
          }
          const json = (await res.json()) as AnalyticsResponse;
          if (!active) return;
          setLiveData(json);
          setHasLoaded(true);
        })
        .catch(() => {
          if (!active) return;
          setLiveData((prev) => ({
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

  // Auto-use the 30-day Benchmark until live Supabase traffic reaches critical volume,
  // unless the visitor explicitly switches data source.
  const sparseLive = !hasLoaded || isLiveDataSparse(liveData);
  const resolvedSource: DataSourceMode =
    dataSourceOverride ?? (sparseLive ? "sample" : "live");
  const activeData =
    resolvedSource === "sample" ? SAMPLE_ANALYTICS_SNAPSHOT : liveData;

  const liveCleanCount = liveData.summary.total_clean_events;

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:gap-8 sm:px-6 sm:py-12">
      {/* 1. Compact Header + Controls */}
      <header className="space-y-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="min-w-0 space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="mono-label text-[var(--primary)]">
                {copy.eyebrow}
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-xs font-bold text-[var(--text)]">
                <span
                  className="h-2 w-2 rounded-full border border-[var(--on-accent)] bg-[var(--accent)]"
                  aria-hidden="true"
                />
                <span>{copy.liveBadge}</span>
              </span>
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
                {formatSnapshotTime(activeData.generated_at, copy.neverUpdated)}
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
              <span>
                {refreshing ? copy.refreshingLabel : copy.refreshLabel}
              </span>
            </button>
          </div>
        </div>

        {/* Control Bar: Executive/Engineering Tabs + Sample/Live Dataset Switcher */}
        <div className="flex flex-col gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3 sm:flex-row sm:items-center sm:justify-between">
          {/* Primary View Mode Tabs */}
          <div
            role="tablist"
            aria-label={copy.title}
            className="inline-flex flex-wrap gap-1 rounded-full border border-[var(--border)] bg-[var(--surface-2)] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewTab === "executive"}
              onClick={() => setViewTab("executive")}
              className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-xs font-bold uppercase tracking-wider transition-colors sm:text-sm ${
                viewTab === "executive"
                  ? "bg-[#289DF8] text-white shadow-sm"
                  : "text-[var(--text-mute)] hover:text-[var(--text)]"
              }`}
            >
              <BarChart2 className="h-4 w-4" aria-hidden="true" />
              <span>{modeCopy.viewTabs.executive}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={viewTab === "engineering"}
              onClick={() => setViewTab("engineering")}
              className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-xs font-bold uppercase tracking-wider transition-colors sm:text-sm ${
                viewTab === "engineering"
                  ? "bg-[#061642] text-white shadow-sm dark:bg-[#FFE800] dark:text-[#061642]"
                  : "text-[var(--text-mute)] hover:text-[var(--text)]"
              }`}
            >
              <Code2 className="h-4 w-4" aria-hidden="true" />
              <span>{modeCopy.viewTabs.engineering}</span>
            </button>
          </div>

          {/* Dataset Source Switcher */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-mute)]">
              {modeCopy.dataSourceLabel}:
            </span>
            <div className="inline-flex rounded-full border border-[var(--border)] bg-[var(--surface-2)] p-1">
              <button
                type="button"
                aria-pressed={resolvedSource === "sample"}
                onClick={() => setDataSourceOverride("sample")}
                className={`inline-flex min-h-10 items-center gap-1.5 rounded-full px-3.5 font-mono text-xs font-semibold transition-colors ${
                  resolvedSource === "sample"
                    ? "bg-[#FFE800] text-[#061642] shadow-sm"
                    : "text-[var(--text-mute)] hover:text-[var(--text)]"
                }`}
              >
                <span>{modeCopy.sampleOption}</span>
              </button>

              <button
                type="button"
                aria-pressed={resolvedSource === "live"}
                onClick={() => setDataSourceOverride("live")}
                className={`inline-flex min-h-10 items-center gap-1.5 rounded-full px-3.5 font-mono text-xs font-semibold transition-colors ${
                  resolvedSource === "live"
                    ? "bg-[#059669] text-white shadow-sm"
                    : "text-[var(--text-mute)] hover:text-[var(--text)]"
                }`}
              >
                <Activity className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {modeCopy.liveOption} ({liveCleanCount.toLocaleString()})
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Transparent Data Source Status Banner */}
        <div
          role="status"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--primary)]/30 bg-[var(--surface-2)]/75 px-4 py-2.5 text-xs text-[var(--text)] sm:text-sm"
        >
          <div className="flex items-center gap-2.5">
            <Database
              className="h-4 w-4 shrink-0 text-[var(--primary)]"
              aria-hidden="true"
            />
            <span>
              {resolvedSource === "sample"
                ? modeCopy.sampleBanner
                : modeCopy.liveRichBanner}
            </span>
          </div>

          <button
            type="button"
            onClick={() =>
              setDataSourceOverride(
                resolvedSource === "sample" ? "live" : "sample",
              )
            }
            className="font-mono text-xs font-bold text-[var(--primary)] underline-offset-4 hover:underline"
          >
            {resolvedSource === "sample"
              ? `${modeCopy.switchToLive} (${liveCleanCount})`
              : modeCopy.switchToSample}
          </button>
        </div>
      </header>

      {/* TAB 1: EXECUTIVE DASHBOARD (Recruiter 10-Second Visual Overview) */}
      {viewTab === "executive" ? (
        <div className="flex flex-col gap-8">
          <KpiSummaryCards lang={lang} data={activeData} />

          <ScrollReveal>
            <AnalyticsInsightsStrip lang={lang} data={activeData} />
          </ScrollReveal>

          <ScrollReveal>
            <AnalyticsChartsLoader
              lang={lang}
              data={activeData}
              isLoading={resolvedSource === "live" && !hasLoaded}
            />
          </ScrollReveal>

          <ScrollReveal>
            <LiveArchitectureDiagram
              lang={lang}
              data={activeData}
              sessionEventCount={sessionEntries.length}
              onRefreshAnalytics={fetchSnapshot}
              onTestEventSent={() => setDataSourceOverride("live")}
            />
          </ScrollReveal>

          {/* Progressive Disclosure Footer Strip to Engineering Specs */}
          <ScrollReveal>
            <div className="flex flex-col items-start justify-between gap-4 rounded-3xl border-2 border-[var(--ink)] bg-[var(--surface-2)] p-5 sm:flex-row sm:items-center sm:p-6 dark:border-[#38A7FF]/45">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#059669]/15 text-[var(--ok)]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="font-mono text-xs font-semibold text-[var(--text)] sm:text-sm">
                  {modeCopy.specsSummaryPill}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setViewTab("engineering");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-[#061642] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#289DF8] dark:bg-[#FFE800] dark:text-[#061642]"
              >
                <Code2 className="h-4 w-4" aria-hidden="true" />
                <span>{modeCopy.inspectFullSpecsCta}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </ScrollReveal>
        </div>
      ) : (
        /* TAB 2: ENGINEERING SPECS & FULL SQL (On-Demand Deep Dive) */
        <div className="flex flex-col gap-8">
          <SessionDataReceipt lang={lang} />

          <ScrollReveal>
            <MedallionInspector lang={lang} data={liveData} />
          </ScrollReveal>

          <ScrollReveal>
            <DataQualityPanel lang={lang} data={liveData} />
          </ScrollReveal>

          <ScrollReveal>
            <SemanticDefinitions lang={lang} />
          </ScrollReveal>

          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => {
                setViewTab("executive");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-[var(--ink)] bg-[#FFE800] px-6 py-2.5 text-xs font-black uppercase tracking-wider text-[#061642] shadow-[4px_4px_0_var(--ink)] transition-transform hover:-translate-y-0.5"
            >
              <BarChart2 className="h-4 w-4" aria-hidden="true" />
              <span>{modeCopy.backToExecutiveCta}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
