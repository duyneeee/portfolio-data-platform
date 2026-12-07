"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  BarChart3,
  Check,
  Copy,
  Database,
  Globe,
  Layers,
  Send,
  Server,
  Sparkles,
  X,
} from "lucide-react";
import {
  analyticsCopy,
  type ArchitectureNodeId,
} from "@/i18n/analytics";
import type { Language } from "@/i18n/I18nProvider";
import { trackEvent } from "@/lib/tracker";
import type { AnalyticsResponse, SessionReceiptStatus } from "@/types/telemetry";

interface LiveArchitectureDiagramProps {
  lang: Language;
  data: AnalyticsResponse;
  sessionEventCount: number;
  onRefreshAnalytics: () => Promise<void>;
}

const NODE_ORDER: ArchitectureNodeId[] = [
  "browser",
  "api",
  "raw",
  "stg",
  "mart",
  "charts",
];

const NODE_ICONS = {
  browser: Globe,
  api: Server,
  raw: Database,
  stg: Layers,
  mart: Sparkles,
  charts: BarChart3,
} as const;

export function LiveArchitectureDiagram({
  lang,
  data,
  sessionEventCount,
  onRefreshAnalytics,
}: LiveArchitectureDiagramProps) {
  const copy = analyticsCopy[lang].architecture;
  const prefersReducedMotion = useReducedMotion();

  const [selectedNode, setSelectedNode] =
    useState<ArchitectureNodeId | null>("stg");
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState<{
    status: SessionReceiptStatus;
    text: string;
  } | null>(null);
  const [pulseId, setPulseId] = useState(0);
  const [activeGlowIndex, setActiveGlowIndex] = useState<number | null>(null);
  const [copiedSql, setCopiedSql] = useState(false);

  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      for (const timer of timers) {
        window.clearTimeout(timer);
      }
      timers.length = 0;
    };
  }, []);

  const clearAnimationTimers = () => {
    for (const timer of timersRef.current) {
      window.clearTimeout(timer);
    }
    timersRef.current = [];
  };

  const triggerPipelinePulse = () => {
    clearAnimationTimers();
    if (prefersReducedMotion) return;

    setPulseId((prev) => prev + 1);

    NODE_ORDER.forEach((_, idx) => {
      const startAt = idx * 125;
      const startTimer = window.setTimeout(() => {
        setActiveGlowIndex(idx);
      }, startAt);
      const endTimer = window.setTimeout(() => {
        setActiveGlowIndex((curr) => (curr === idx ? null : curr));
      }, startAt + 400);

      timersRef.current.push(startTimer, endTimer);
    });
  };

  const handleSendTestEvent = async () => {
    if (sending) return;
    setSending(true);
    setFeedback(null);
    triggerPipelinePulse();

    try {
      const result = await trackEvent({
        event_name: "project_click",
        page_path: "/analytics",
        target_id: "live-architecture-demo",
        metadata: { source: "architecture_demo" },
        transport: "fetch",
      });

      if (result.status === "accepted") {
        setFeedback({ status: "accepted", text: copy.testEventSentOk });
        await new Promise((r) => setTimeout(r, 350));
      } else if (result.status === "deduplicated") {
        setFeedback({
          status: "deduplicated",
          text: copy.testEventDeduplicated,
        });
      } else {
        setFeedback({ status: "failed", text: copy.testEventFailed });
      }

      await onRefreshAnalytics();
    } catch {
      setFeedback({ status: "failed", text: copy.testEventFailed });
    } finally {
      setSending(false);
    }
  };

  const handleCopySql = async (sqlText: string) => {
    try {
      await navigator.clipboard.writeText(sqlText);
      setCopiedSql(true);
      const timer = window.setTimeout(() => setCopiedSql(false), 1600);
      timersRef.current.push(timer);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  };

  const getNodeMetricLine = (id: ArchitectureNodeId): string => {
    switch (id) {
      case "browser":
        return `${sessionEventCount} ${copy.nodeMetrics.eventsFired}`;
      case "api": {
        const p50Part =
          data.summary.measured_latency_samples > 0 &&
          data.summary.p50_ingest_ms !== null
            ? `p50 ${data.summary.p50_ingest_ms}ms`
            : copy.nodeMetrics.awaitingSample;
        return data.status === "healthy" && !data.cached
          ? `202 ${copy.nodeMetrics.healthy} · ${p50Part}`
          : copy.nodeMetrics.degraded;
      }
      case "raw":
        return `${data.summary.total_raw_events.toLocaleString()} ${copy.nodeMetrics.rawRows} · ${data.summary.duplicate_retries_absorbed.toLocaleString()} ${copy.nodeMetrics.retriesAbsorbed}`;
      case "stg":
        return `${data.summary.total_clean_events.toLocaleString()} ${copy.nodeMetrics.cleanRows} · ${data.summary.bots_filtered.toLocaleString()} ${copy.nodeMetrics.botsFiltered}`;
      case "mart":
        return `${data.summary.total_sessions.toLocaleString()} ${copy.nodeMetrics.sessions} · ${data.data_quality.agg_daily_kpi_rows.toLocaleString()} ${copy.nodeMetrics.aggRows}`;
      case "charts":
        return copy.nodeMetrics.realtime;
    }
  };

  const selectedNodeCopy = selectedNode ? copy.nodes[selectedNode] : null;

  return (
    <section
      aria-labelledby="live-architecture-heading"
      className="bento-card p-5 sm:p-6"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="min-w-0 space-y-1.5">
          <div className="flex items-center gap-2">
            <Activity
              className="h-4 w-4 shrink-0 text-[var(--primary)]"
              aria-hidden="true"
            />
            <h2
              id="live-architecture-heading"
              className="font-display text-2xl font-black uppercase tracking-tight text-[var(--text)] sm:text-3xl"
            >
              {copy.sectionTitle}
            </h2>
          </div>
          <p className="max-w-2xl text-sm text-[var(--text-mute)]">
            {copy.sectionSubtitle}
          </p>
        </div>

        <div className="flex flex-col items-start gap-2 md:items-end">
          <button
            type="button"
            onClick={handleSendTestEvent}
            disabled={sending}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-bold text-[var(--on-accent)] shadow-sm transition-transform hover:brightness-95 active:scale-[0.99] disabled:cursor-wait disabled:opacity-75"
          >
            <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{sending ? copy.sendingTestEvent : copy.sendTestEvent}</span>
          </button>

          {feedback && (
            <p
              role="status"
              aria-live="polite"
              className={`font-mono text-xs ${
                feedback.status === "failed"
                  ? "text-[var(--bad)]"
                  : "text-[var(--ok)]"
              }`}
            >
              {feedback.text}
            </p>
          )}
        </div>
      </div>

      {/* Interactive 6-node Architecture Flow */}
      <div className="mt-6 flex flex-col items-stretch gap-2 lg:flex-row lg:items-center lg:gap-0">
        {NODE_ORDER.map((nodeId, idx) => {
          const Icon = NODE_ICONS[nodeId];
          const nodeCopy = copy.nodes[nodeId];
          const isSelected = selectedNode === nodeId;
          const isGlowing = activeGlowIndex === idx;

          return (
            <div
              key={nodeId}
              className="flex flex-col items-center lg:min-w-0 lg:flex-1 lg:flex-row"
            >
              <button
                type="button"
                onClick={() =>
                  setSelectedNode((prev) => (prev === nodeId ? null : nodeId))
                }
                aria-pressed={isSelected}
                className={`group relative flex min-h-[112px] w-full flex-col justify-between rounded-2xl border p-3.5 text-left transition-all duration-300 lg:min-w-0 lg:flex-1 ${
                  isGlowing
                    ? "border-[var(--primary)] bg-[var(--surface-2)] shadow-[0_0_0_3px_rgba(98,167,234,0.35)]"
                    : isSelected
                      ? "border-[var(--primary)] bg-[var(--surface-2)]"
                      : "border-[var(--border)] bg-[var(--bg)]/70 hover:border-[var(--primary)]/60 hover:bg-[var(--surface-2)]/50"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--primary)]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--text-mute)]">
                    {nodeCopy.badge}
                  </span>
                </div>

                <div className="mt-2.5 min-w-0">
                  <p className="truncate font-mono text-xs font-semibold text-[var(--text)]">
                    {nodeCopy.title}
                  </p>
                  <p className="truncate text-xs text-[var(--text-mute)]">
                    {nodeCopy.subtitle}
                  </p>
                </div>

                <div className="mt-2 border-t border-[var(--border)] pt-2">
                  <p className="truncate font-mono text-[11px] text-[var(--primary)]">
                    {getNodeMetricLine(nodeId)}
                  </p>
                  {nodeId === "mart" && (
                    <p className="mt-0.5 truncate font-mono text-[10px] text-[var(--text-mute)]">
                      {copy.nodeMetrics.realtime} · {copy.nodeMetrics.dailyBatch}
                    </p>
                  )}
                </div>
              </button>

              {/* Dashed SVG Connector with yellow particle */}
              {idx < NODE_ORDER.length - 1 && (
                <>
                  {/* Desktop Horizontal Connector */}
                  <div
                    className="hidden h-8 w-7 shrink-0 items-center justify-center lg:flex"
                    aria-hidden="true"
                  >
                    <svg
                      viewBox="0 0 28 20"
                      className="h-5 w-7 overflow-visible"
                    >
                      <line
                        x1="0"
                        y1="10"
                        x2="28"
                        y2="10"
                        stroke="var(--primary)"
                        strokeOpacity="0.45"
                        strokeWidth="1.75"
                        strokeDasharray="4 3"
                      />
                      {pulseId > 0 && !prefersReducedMotion && (
                        <motion.circle
                          key={`h-${pulseId}-${idx}`}
                          r="4.5"
                          cy="10"
                          fill="#F2EA1E"
                          stroke="#0C1B48"
                          strokeWidth="1.25"
                          initial={{ cx: 0, opacity: 0 }}
                          animate={{ cx: 28, opacity: [0, 1, 1, 0] }}
                          transition={{
                            duration: 0.72,
                            delay: idx * 0.125,
                            ease: "easeInOut",
                          }}
                        />
                      )}
                    </svg>
                  </div>

                  {/* Mobile Vertical Connector */}
                  <div
                    className="flex h-6 w-8 shrink-0 items-center justify-center lg:hidden"
                    aria-hidden="true"
                  >
                    <svg
                      viewBox="0 0 20 24"
                      className="h-6 w-5 overflow-visible"
                    >
                      <line
                        x1="10"
                        y1="0"
                        x2="10"
                        y2="24"
                        stroke="var(--primary)"
                        strokeOpacity="0.45"
                        strokeWidth="1.75"
                        strokeDasharray="4 3"
                      />
                      {pulseId > 0 && !prefersReducedMotion && (
                        <motion.circle
                          key={`v-${pulseId}-${idx}`}
                          r="4.5"
                          cx="10"
                          fill="#F2EA1E"
                          stroke="#0C1B48"
                          strokeWidth="1.25"
                          initial={{ cy: 0, opacity: 0 }}
                          animate={{ cy: 24, opacity: [0, 1, 1, 0] }}
                          transition={{
                            duration: 0.72,
                            delay: idx * 0.125,
                            ease: "easeInOut",
                          }}
                        />
                      )}
                    </svg>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* Inline Node Inspector */}
      {selectedNode && selectedNodeCopy ? (
        <div className="mt-5 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)]/55 p-4 sm:p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="mono-label text-[var(--primary)]">
                  {copy.inspectorTitle}
                </span>
                <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-xs font-semibold text-[var(--text)]">
                  {selectedNodeCopy.title}
                </span>
              </div>
              <p className="text-sm text-[var(--text-mute)]">
                {selectedNodeCopy.description}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleCopySql(selectedNodeCopy.sql)}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 font-mono text-xs text-[var(--text)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
              >
                {copiedSql ? (
                  <Check className="h-3.5 w-3.5 text-[var(--ok)]" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{copiedSql ? copy.copiedSql : copy.copySql}</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedNode(null)}
                aria-label={copy.closeInspector}
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-mute)] transition-colors hover:border-[var(--primary)] hover:text-[var(--text)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            {/* SQL / Contract */}
            <div className="min-w-0 space-y-2">
              <p className="font-mono text-xs font-semibold text-[var(--text)]">
                {selectedNodeCopy.sqlTitle}
              </p>
              <pre className="max-h-56 overflow-x-auto overflow-y-auto rounded-xl border border-[var(--border)] bg-[var(--code-bg)] p-3.5 font-mono text-xs leading-relaxed text-[var(--code-text)]">
                <code>{selectedNodeCopy.sql}</code>
              </pre>
            </div>

            {/* Relevant Anonymized Sample Preview */}
            <div className="min-w-0 space-y-2">
              <p className="font-mono text-xs font-semibold text-[var(--text)]">
                {copy.sampleHeading}
              </p>
              <NodeSamplePreview
                nodeId={selectedNode}
                data={data}
                emptyText={copy.noSamples}
              />
            </div>
          </div>
        </div>
      ) : (
        <p className="mt-4 font-mono text-xs text-[var(--text-mute)]">
          {copy.hintClickNode}
        </p>
      )}
    </section>
  );
}

function NodeSamplePreview({
  nodeId,
  data,
  emptyText,
}: {
  nodeId: ArchitectureNodeId;
  data: AnalyticsResponse;
  emptyText: string;
}) {
  if (nodeId === "mart" || nodeId === "charts") {
    const rows = data.samples.mart.slice(0, 4);
    if (rows.length === 0) {
      return (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 font-mono text-xs text-[var(--text-mute)]">
          {emptyText}
        </div>
      );
    }

    return (
      <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--bg)]">
        <table className="w-full border-collapse text-left font-mono text-xs">
          <thead>
            <tr className="border-b border-[var(--border)] text-[var(--text-mute)]">
              <th className="px-3 py-2">session_tag</th>
              <th className="px-3 py-2">views</th>
              <th className="px-3 py-2">dur(s)</th>
              <th className="px-3 py-2">source</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => (
              <tr
                key={`${row.session_tag}-${row.session_start_vn}-${idx}`}
                className="border-b border-[var(--border)]/60 last:border-b-0"
              >
                <td className="px-3 py-2 font-semibold text-[var(--primary)]">
                  #{row.session_tag}
                </td>
                <td className="px-3 py-2 text-[var(--text)]">
                  {row.page_views}
                </td>
                <td className="px-3 py-2 text-[var(--text)]">
                  {row.duration_sec}s
                </td>
                <td className="px-3 py-2 text-[var(--text-mute)]">
                  {row.traffic_source}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  const rows =
    nodeId === "stg"
      ? data.samples.stg.slice(0, 4)
      : data.samples.raw.slice(0, 4);

  if (rows.length === 0) {
    return (
      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 font-mono text-xs text-[var(--text-mute)]">
        {emptyText}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--bg)]">
      <table className="w-full border-collapse text-left font-mono text-xs">
        <thead>
          <tr className="border-b border-[var(--border)] text-[var(--text-mute)]">
            <th className="px-3 py-2">tag</th>
            <th className="px-3 py-2">event</th>
            <th className="px-3 py-2">path</th>
            <th className="px-3 py-2">source</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <tr
              key={`${row.session_tag}-${row.event_ts_vn}-${idx}`}
              className="border-b border-[var(--border)]/60 last:border-b-0"
            >
              <td className="px-3 py-2 font-semibold text-[var(--primary)]">
                #{row.session_tag}
              </td>
              <td className="px-3 py-2 text-[var(--text)]">{row.event_name}</td>
              <td className="px-3 py-2 text-[var(--text-mute)]">
                {row.page_path}
              </td>
              <td className="px-3 py-2 text-[var(--text-mute)]">
                {row.traffic_source}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
