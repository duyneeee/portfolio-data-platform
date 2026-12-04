"use client";

import {
  AlertTriangle,
  Bot,
  CalendarClock,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import { analyticsCopy } from "@/i18n/analytics";
import type { Language } from "@/i18n/I18nProvider";
import type { AnalyticsResponse } from "@/types/telemetry";

interface DataQualityPanelProps {
  lang: Language;
  data: AnalyticsResponse;
}

function formatUtcShort(iso: string | null, fallback: string): string {
  if (!iso) return fallback;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return `${date.toISOString().slice(0, 16).replace("T", " ")} UTC`;
}

export function DataQualityPanel({ lang, data }: DataQualityPanelProps) {
  const copy = analyticsCopy[lang].dq;
  const dq = data.data_quality;

  const assertionChecks = [
    {
      id: "duplicate_event_ids",
      label: copy.checks.duplicateIds.label,
      detail: copy.checks.duplicateIds.detail,
      value: dq.duplicate_event_ids,
      passing: dq.duplicate_event_ids === 0,
    },
    {
      id: "null_session_ids",
      label: copy.checks.nullSessions.label,
      detail: copy.checks.nullSessions.detail,
      value: dq.null_session_ids,
      passing: dq.null_session_ids === 0,
    },
    {
      id: "invalid_event_names",
      label: copy.checks.invalidEvents.label,
      detail: copy.checks.invalidEvents.detail,
      value: dq.invalid_event_names,
      passing: dq.invalid_event_names === 0,
    },
  ];

  return (
    <section
      aria-labelledby="data-quality-heading"
      className="bento-card p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 space-y-1.5">
          <div className="flex items-center gap-2">
            <ShieldCheck
              className="h-4 w-4 shrink-0 text-[var(--ok)]"
              aria-hidden="true"
            />
            <h2
              id="data-quality-heading"
              className="text-xl font-bold tracking-tight text-[var(--text)] sm:text-2xl"
            >
              {copy.sectionTitle}
            </h2>
          </div>
          <p className="text-sm text-[var(--text-mute)]">
            {copy.sectionSubtitle}
          </p>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-semibold ${
            dq.all_checks_passing
              ? "border-[var(--ok)]/40 bg-[var(--ok)]/10 text-[var(--ok)]"
              : "border-[var(--bad)]/40 bg-[var(--bad)]/10 text-[var(--bad)]"
          }`}
        >
          {dq.all_checks_passing ? (
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span>
            {dq.all_checks_passing ? copy.overallPass : copy.overallWarn}
          </span>
        </span>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {assertionChecks.map((check) => (
          <div
            key={check.id}
            className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg)]/70 p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className={`inline-flex items-center gap-1 font-mono text-xs font-bold ${
                  check.passing ? "text-[var(--ok)]" : "text-[var(--bad)]"
                }`}
              >
                {check.passing ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span>{check.passing ? copy.statusPass : copy.statusWarn}</span>
              </span>
              <span className="font-mono text-lg font-bold text-[var(--text)]">
                {check.value.toLocaleString()}
              </span>
            </div>

            <div className="mt-3 space-y-1">
              <p className="text-sm font-semibold text-[var(--text)]">
                {check.label}
              </p>
              <p className="text-xs text-[var(--text-mute)]">{check.detail}</p>
            </div>
          </div>
        ))}

        {/* Bots Filtered Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg)]/70 p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[var(--primary)]">
              <Bot className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{copy.statusActive}</span>
            </span>
            <span className="font-mono text-lg font-bold text-[var(--text)]">
              {dq.bots_filtered.toLocaleString()}
            </span>
          </div>

          <div className="mt-3 space-y-1">
            <p className="text-sm font-semibold text-[var(--text)]">
              {copy.checks.botsFiltered.label}
            </p>
            <p className="text-xs text-[var(--text-mute)]">
              {copy.checks.botsFiltered.detail}
            </p>
          </div>
        </div>

        {/* Daily Agg Rollup Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg)]/70 p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[var(--primary)]">
              <CalendarClock className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{copy.statusScheduled}</span>
            </span>
            <span className="font-mono text-lg font-bold text-[var(--text)]">
              {dq.agg_daily_kpi_rows.toLocaleString()}
            </span>
          </div>

          <div className="mt-3 space-y-1">
            <p className="text-sm font-semibold text-[var(--text)]">
              {copy.checks.dailyAgg.label}
            </p>
            <p className="text-xs text-[var(--text-mute)]">
              {dq.agg_daily_kpi_rows} {copy.checks.dailyAgg.rowsLabel} ·{" "}
              {copy.checks.dailyAgg.lastRunLabel}:{" "}
              <span className="font-mono text-[var(--text)]">
                {formatUtcShort(
                  dq.last_agg_updated_at,
                  copy.checks.dailyAgg.pendingCron,
                )}
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
