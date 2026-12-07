"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Database, Layers, ShieldCheck, Sparkles } from "lucide-react";
import {
  analyticsCopy,
  type MedallionLayerId,
} from "@/i18n/analytics";
import type { Language } from "@/i18n/I18nProvider";
import type { AnalyticsResponse } from "@/types/telemetry";

interface MedallionInspectorProps {
  lang: Language;
  data: AnalyticsResponse;
}

const LAYERS: MedallionLayerId[] = ["raw", "stg", "mart"];

const LAYER_ICONS = {
  raw: Database,
  stg: Layers,
  mart: Sparkles,
} as const;

function formatVnShort(iso: string): string {
  if (!iso) return "—";
  return iso.replace("T", " ").replace("+07:00", "");
}

export function MedallionInspector({ lang, data }: MedallionInspectorProps) {
  const copy = analyticsCopy[lang].medallion;
  const copyBtn = analyticsCopy[lang].architecture;

  const [activeTab, setActiveTab] = useState<MedallionLayerId>("raw");
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const currentTab = copy.tabs[activeTab];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentTab.sql);
      setCopied(true);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <section
      aria-labelledby="medallion-inspector-heading"
      className="bento-card p-5 sm:p-6"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="min-w-0 space-y-1.5">
          <h2
            id="medallion-inspector-heading"
            className="font-display text-2xl font-black uppercase tracking-tight text-[var(--text)] sm:text-3xl"
          >
            {copy.sectionTitle}
          </h2>
          <p className="max-w-2xl text-sm text-[var(--text-mute)]">
            {copy.sectionSubtitle}
          </p>
        </div>

        {/* raw | stg | mart Tabs */}
        <div
          role="tablist"
          aria-label={copy.tabListLabel}
          className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-1.5"
        >
          {LAYERS.map((layer) => {
            const Icon = LAYER_ICONS[layer];
            const selected = activeTab === layer;
            return (
              <button
                key={layer}
                role="tab"
                type="button"
                id={`medallion-tab-${layer}`}
                aria-selected={selected}
                aria-controls={`medallion-panel-${layer}`}
                onClick={() => {
                  setActiveTab(layer);
                  setCopied(false);
                }}
                className={`inline-flex min-h-11 items-center gap-2 rounded-xl px-4 font-mono text-xs font-semibold transition-colors ${
                  selected
                    ? "bg-[#289DF8] text-white shadow-sm"
                    : "text-[var(--text-mute)] hover:text-[var(--text)]"
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{layer}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Panel */}
      <div
        role="tabpanel"
        id={`medallion-panel-${activeTab}`}
        aria-labelledby={`medallion-tab-${activeTab}`}
        className="mt-5 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)]/55 p-4">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[var(--primary)]">
                {currentTab.layerTag}
              </span>
              <span className="font-mono text-sm font-semibold text-[var(--text)]">
                {currentTab.label}
              </span>
            </div>
            <p className="font-mono text-xs text-[var(--text-mute)]">
              {currentTab.grain}
            </p>
            <p className="text-sm text-[var(--text-mute)]">
              {currentTab.description}
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 font-mono text-xs text-[var(--text)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-[var(--ok)]" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{copied ? copyBtn.copiedSql : copyBtn.copySql}</span>
          </button>
        </div>

        {/* SQL Snippet */}
        <pre className="max-h-64 overflow-x-auto overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--code-bg)] p-4 font-mono text-xs leading-relaxed text-[var(--code-text)]">
          <code>{currentTab.sql}</code>
        </pre>

        {/* Privacy Notice */}
        <div className="flex items-start gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-2)]/40 px-3.5 py-2.5 text-xs text-[var(--text-mute)]">
          <ShieldCheck
            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ok)]"
            aria-hidden="true"
          />
          <span>{copy.anonymizedNote}</span>
        </div>

        {/* Sample Rows Table */}
        {activeTab === "mart" ? (
          data.samples.mart.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[var(--border)] bg-[var(--bg)]/60 p-4 font-mono text-xs text-[var(--text-mute)]">
              {copy.noRows}
            </div>
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-[var(--border)] bg-[var(--bg)]">
              <table className="w-full min-w-[680px] border-collapse text-left font-mono text-xs">
                <thead className="bg-[var(--surface-2)] text-[var(--text-mute)]">
                  <tr className="border-b border-[var(--border)]">
                    <th className="px-3 py-2.5 font-medium">
                      {copy.columns.sessionTag}
                    </th>
                    <th className="px-3 py-2.5 font-medium">
                      {copy.columns.sessionStartVn}
                    </th>
                    <th className="px-3 py-2.5 font-medium">
                      {copy.columns.durationSec}
                    </th>
                    <th className="px-3 py-2.5 font-medium">
                      {copy.columns.pageViews}
                    </th>
                    <th className="px-3 py-2.5 font-medium">
                      {copy.columns.projectClick}
                    </th>
                    <th className="px-3 py-2.5 font-medium">
                      {copy.columns.cvDownload}
                    </th>
                    <th className="px-3 py-2.5 font-medium">
                      {copy.columns.source}
                    </th>
                    <th className="px-3 py-2.5 font-medium">
                      {copy.columns.device}
                    </th>
                    <th className="px-3 py-2.5 font-medium">
                      {copy.columns.country}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {data.samples.mart.map((row, idx) => (
                    <tr
                      key={`${row.session_tag}-${row.session_start_vn}-${idx}`}
                      className="border-b border-[var(--border)]/60 last:border-b-0"
                    >
                      <td className="px-3 py-2 font-semibold text-[var(--primary)]">
                        #{row.session_tag}
                      </td>
                      <td className="px-3 py-2 text-[var(--text-mute)]">
                        {formatVnShort(row.session_start_vn)}
                      </td>
                      <td className="px-3 py-2 text-[var(--text)]">
                        {row.duration_sec}s
                      </td>
                      <td className="px-3 py-2 text-[var(--text)]">
                        {row.page_views}
                      </td>
                      <td className="px-3 py-2">
                        <span
                          className={
                            row.has_project_click
                              ? "text-[var(--ok)]"
                              : "text-[var(--text-mute)]"
                          }
                        >
                          {row.has_project_click ? copy.yes : copy.no}
                        </span>
                      </td>
                      <td className="px-3 py-2">
                        <span
                          className={
                            row.has_cv_download
                              ? "text-[var(--ok)]"
                              : "text-[var(--text-mute)]"
                          }
                        >
                          {row.has_cv_download ? copy.yes : copy.no}
                        </span>
                      </td>
                      <td className="px-3 py-2 text-[var(--text)]">
                        {row.traffic_source}
                      </td>
                      <td className="px-3 py-2 text-[var(--text-mute)]">
                        {row.device_type}
                      </td>
                      <td className="px-3 py-2 text-[var(--text-mute)]">
                        {row.country_code}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        ) : (
          (() => {
            const rows =
              activeTab === "raw" ? data.samples.raw : data.samples.stg;
            if (rows.length === 0) {
              return (
                <div className="rounded-xl border border-dashed border-[var(--border)] bg-[var(--bg)]/60 p-4 font-mono text-xs text-[var(--text-mute)]">
                  {copy.noRows}
                </div>
              );
            }

            return (
              <div className="overflow-x-auto rounded-2xl border border-[var(--border)] bg-[var(--bg)]">
                <table className="w-full min-w-[680px] border-collapse text-left font-mono text-xs">
                  <thead className="bg-[var(--surface-2)] text-[var(--text-mute)]">
                    <tr className="border-b border-[var(--border)]">
                      <th className="px-3 py-2.5 font-medium">
                        {copy.columns.sessionTag}
                      </th>
                      <th className="px-3 py-2.5 font-medium">
                        {copy.columns.eventName}
                      </th>
                      <th className="px-3 py-2.5 font-medium">
                        {copy.columns.pagePath}
                      </th>
                      <th className="px-3 py-2.5 font-medium">
                        {copy.columns.targetId}
                      </th>
                      <th className="px-3 py-2.5 font-medium">
                        {copy.columns.source}
                      </th>
                      <th className="px-3 py-2.5 font-medium">
                        {copy.columns.device}
                      </th>
                      <th className="px-3 py-2.5 font-medium">
                        {copy.columns.country}
                      </th>
                      {activeTab === "raw" && (
                        <th className="px-3 py-2.5 font-medium">
                          {copy.columns.botFlag}
                        </th>
                      )}
                      <th className="px-3 py-2.5 font-medium">
                        {copy.columns.timeVn}
                      </th>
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
                        <td className="px-3 py-2 text-[var(--text)]">
                          {row.event_name}
                        </td>
                        <td className="px-3 py-2 text-[var(--text-mute)]">
                          {row.page_path}
                        </td>
                        <td className="px-3 py-2 text-[var(--text-mute)]">
                          {row.target_id ?? "—"}
                        </td>
                        <td className="px-3 py-2 text-[var(--text)]">
                          {row.traffic_source}
                        </td>
                        <td className="px-3 py-2 text-[var(--text-mute)]">
                          {row.device_type}
                        </td>
                        <td className="px-3 py-2 text-[var(--text-mute)]">
                          {row.country_code}
                        </td>
                        {activeTab === "raw" && (
                          <td className="px-3 py-2">
                            <span
                              className={
                                row.is_bot
                                  ? "text-[var(--bad)]"
                                  : "text-[var(--text-mute)]"
                              }
                            >
                              {row.is_bot ? copy.yes : copy.no}
                            </span>
                          </td>
                        )}
                        <td className="px-3 py-2 text-[var(--text-mute)]">
                          {formatVnShort(row.event_ts_vn)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          })()
        )}
      </div>
    </section>
  );
}
