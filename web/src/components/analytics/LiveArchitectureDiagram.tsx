"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import {
  Activity,
  BarChart3,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Database,
  Globe,
  Layers,
  Pause,
  Play,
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
  onTestEventSent?: () => void;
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
  onTestEventSent,
}: LiveArchitectureDiagramProps) {
  const copy = analyticsCopy[lang].architecture;
  const prefersReducedMotion = usePrefersReducedMotion();

  const [selectedNode, setSelectedNode] = useState<ArchitectureNodeId | null>(
    null,
  );
  const [flowPlaying, setFlowPlaying] = useState(true);
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState<{
    status: SessionReceiptStatus;
    text: string;
  } | null>(null);
  const [pulseId, setPulseId] = useState(0);
  const [activeGlowIndex, setActiveGlowIndex] = useState<number | null>(null);
  const [copiedSql, setCopiedSql] = useState(false);

  const timersRef = useRef<number[]>([]);
  const modalRef = useRef<HTMLDialogElement>(null);
  const pointerOutsideRef = useRef(false);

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

  const openNodeModal = (nodeId: ArchitectureNodeId) => {
    setSelectedNode(nodeId);
    setCopiedSql(false);
    const dialog = modalRef.current;
    if (dialog && !dialog.open) {
      try {
        dialog.showModal();
      } catch {
        // Ignore if top layer unavailable
      }
    }
  };

  const closeNodeModal = () => {
    const dialog = modalRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setSelectedNode(null);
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
      onTestEventSent?.();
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
        return `${data.summary.total_raw_events.toLocaleString()} ${copy.nodeMetrics.rawRows}`;
      case "stg":
        return `${data.summary.total_clean_events.toLocaleString()} ${copy.nodeMetrics.cleanRows}`;
      case "mart":
        return `${data.summary.total_sessions.toLocaleString()} ${copy.nodeMetrics.sessions}`;
      case "charts":
        return copy.nodeMetrics.realtime;
    }
  };

  const selectedIndex = selectedNode ? NODE_ORDER.indexOf(selectedNode) : -1;
  const selectedNodeCopy = selectedNode ? copy.nodes[selectedNode] : null;
  const isAmbientFlowActive = flowPlaying && !prefersReducedMotion;

  const isOutsideDialog = (
    clientX: number,
    clientY: number,
    dialog: HTMLDialogElement,
  ) => {
    const rect = dialog.getBoundingClientRect();
    return (
      clientX < rect.left ||
      clientX > rect.right ||
      clientY < rect.top ||
      clientY > rect.bottom
    );
  };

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
          <div className="flex flex-wrap items-center gap-2">
            {!prefersReducedMotion && (
              <button
                type="button"
                onClick={() => setFlowPlaying((prev) => !prev)}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-3.5 py-2 font-mono text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
              >
                {flowPlaying ? (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{flowPlaying ? copy.pauseFlow : copy.playFlow}</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleSendTestEvent}
              disabled={sending}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border-2 border-[#061642] bg-[var(--accent)] px-5 py-2 text-sm font-bold text-[var(--on-accent)] shadow-[3px_3px_0_#061642] transition-transform hover:-translate-y-0.5 active:translate-y-0 disabled:cursor-wait disabled:opacity-75"
            >
              <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{sending ? copy.sendingTestEvent : copy.sendTestEvent}</span>
            </button>
          </div>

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

      {/* Interactive 6-node Flowing Pipeline */}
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
                onClick={() => openNodeModal(nodeId)}
                aria-haspopup="dialog"
                className={`group relative flex min-h-[116px] w-full flex-col justify-between rounded-2xl border p-3.5 text-left transition-all duration-300 lg:min-w-0 lg:flex-1 ${
                  isGlowing
                    ? "border-[var(--primary)] bg-[var(--surface-2)] shadow-[0_0_0_3px_rgba(40,157,248,0.35)]"
                    : isSelected
                      ? "border-[var(--ink)] bg-[var(--surface-2)] shadow-[4px_4px_0_var(--ink)]"
                      : "border-[var(--border)] bg-[var(--bg)]/70 hover:-translate-y-0.5 hover:border-[var(--primary)] hover:bg-[var(--surface-2)]/60"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--primary)]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="whitespace-nowrap rounded-full border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--text-mute)]">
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
                  <p className="truncate font-mono text-[11px] font-semibold text-[var(--primary)]">
                    {getNodeMetricLine(nodeId)}
                  </p>
                </div>
              </button>

              {/* Flowing Data Connector */}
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
                        strokeOpacity="0.48"
                        strokeWidth="2"
                        strokeDasharray="4 3"
                        className={isAmbientFlowActive ? "animate-pipeline-dash" : ""}
                      />
                      {isAmbientFlowActive && (
                        <motion.circle
                          r="3.5"
                          cy="10"
                          fill="#289DF8"
                          stroke="#061642"
                          strokeWidth="1"
                          initial={{ cx: 0, opacity: 0.25 }}
                          animate={{ cx: 28, opacity: [0.3, 1, 0.3] }}
                          transition={{
                            duration: 1.5,
                            delay: idx * 0.24,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                        />
                      )}
                      {pulseId > 0 && !prefersReducedMotion && (
                        <motion.circle
                          key={`h-${pulseId}-${idx}`}
                          r="5"
                          cy="10"
                          fill="#FFE800"
                          stroke="#061642"
                          strokeWidth="1.5"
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
                        strokeOpacity="0.48"
                        strokeWidth="2"
                        strokeDasharray="4 3"
                        className={isAmbientFlowActive ? "animate-pipeline-dash" : ""}
                      />
                      {pulseId > 0 && !prefersReducedMotion && (
                        <motion.circle
                          key={`v-${pulseId}-${idx}`}
                          r="4.5"
                          cx="10"
                          fill="#FFE800"
                          stroke="#061642"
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

      <p className="mt-4 font-mono text-xs text-[var(--text-mute)]">
        {copy.hintClickNode}
      </p>

      {/* Native <dialog> Modal for On-Demand Stage SQL + Live Rows */}
      <dialog
        ref={modalRef}
        aria-labelledby="pipeline-modal-title"
        {...({ closedby: "any" } as Record<string, string>)}
        onClose={() => setSelectedNode(null)}
        onPointerDown={(event) => {
          const dialog = modalRef.current;
          if (!dialog) return;
          pointerOutsideRef.current = isOutsideDialog(
            event.clientX,
            event.clientY,
            dialog,
          );
        }}
        onPointerUp={(event) => {
          const dialog = modalRef.current;
          if (!dialog) return;
          if (
            pointerOutsideRef.current &&
            isOutsideDialog(event.clientX, event.clientY, dialog)
          ) {
            closeNodeModal();
          }
          pointerOutsideRef.current = false;
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-4xl rounded-3xl border-2 border-[var(--ink)] bg-[var(--surface)] p-0 text-[var(--text)] shadow-[8px_8px_0_var(--ink)] backdrop:bg-[#061642]/70 backdrop:backdrop-blur-sm open:flex open:flex-col dark:border-[#38A7FF] dark:shadow-[8px_8px_0_#289DF8]"
      >
        {selectedNode && selectedNodeCopy && (
          <div className="max-h-[85svh] overflow-y-auto p-5 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border)] pb-4">
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="mono-label text-[var(--primary)]">
                    {copy.inspectorTitle} · 0{selectedIndex + 1}/06
                  </span>
                  <span className="rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-0.5 font-mono text-xs font-semibold text-[var(--text)]">
                    {selectedNodeCopy.badge}
                  </span>
                </div>
                <h3
                  id="pipeline-modal-title"
                  className="font-display text-2xl font-black uppercase tracking-tight text-[var(--text)] sm:text-3xl"
                >
                  {selectedNodeCopy.title}
                </h3>
                <p className="max-w-2xl text-sm text-[var(--text-mute)]">
                  {selectedNodeCopy.description}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const prevIdx =
                      (selectedIndex - 1 + NODE_ORDER.length) %
                      NODE_ORDER.length;
                    setSelectedNode(NODE_ORDER[prevIdx]);
                  }}
                  aria-label={copy.prevStage}
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)] transition-colors hover:border-[var(--primary)]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const nextIdx = (selectedIndex + 1) % NODE_ORDER.length;
                    setSelectedNode(NODE_ORDER[nextIdx]);
                  }}
                  aria-label={copy.nextStage}
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)] transition-colors hover:border-[var(--primary)]"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={closeNodeModal}
                  aria-label={copy.closeInspector}
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)] transition-colors hover:border-[var(--primary)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mt-5 grid gap-5 lg:grid-cols-2">
              <div className="min-w-0 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate font-mono text-xs font-semibold text-[var(--text)]">
                    {selectedNodeCopy.sqlTitle}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleCopySql(selectedNodeCopy.sql)}
                    className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-3 font-mono text-xs text-[var(--text)] transition-colors hover:border-[var(--primary)]"
                  >
                    {copiedSql ? (
                      <Check
                        className="h-3.5 w-3.5 text-[var(--ok)]"
                        aria-hidden="true"
                      />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{copiedSql ? copy.copiedSql : copy.copySql}</span>
                  </button>
                </div>

                <pre className="max-h-64 overflow-x-auto overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--code-bg)] p-4 font-mono text-xs leading-relaxed text-[var(--code-text)]">
                  <code>{selectedNodeCopy.sql}</code>
                </pre>
              </div>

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
        )}
      </dialog>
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
