"use client";

import { useI18n } from "@/i18n/I18nProvider";
import { homeCopy } from "@/i18n/home";
import { KpiCountUp, MiniSparkline } from "@/components/home/KpiCountUp";
import type { AnalyticsResponse } from "@/types/telemetry";

interface EvidenceStripProps {
  analytics: AnalyticsResponse | null;
  loaded: boolean;
}

export function EvidenceStrip({ analytics, loaded }: EvidenceStripProps) {
  const { lang } = useI18n();
  const copy = homeCopy[lang].evidence;

  const cleanEvents = analytics?.summary?.total_clean_events ?? 0;
  const trendPoints =
    analytics?.daily_trend && analytics.daily_trend.length >= 2
      ? analytics.daily_trend.map((d) => d.page_views + d.project_clicks)
      : [4, 7, 6, 11, 14, 18];

  const dqPassingCount = analytics
    ? [
        analytics.data_quality.duplicate_event_ids === 0,
        analytics.data_quality.null_session_ids === 0,
        analytics.data_quality.invalid_event_names === 0,
        analytics.data_quality.future_timestamps === 0,
        analytics.data_quality.unexpected_page_paths === 0,
        analytics.data_quality.invalid_session_ids === 0,
      ].filter(Boolean).length
    : 6;

  const cards = [
    {
      id: "medallion",
      label: copy.items.medallionLayers.label,
      value: 3,
      suffix: "",
      detail: copy.items.medallionLayers.detail,
      points: [1, 2, 2, 3, 3, 3],
      stroke: "var(--primary)",
    },
    {
      id: "events",
      label: copy.items.liveEvents.label,
      value: cleanEvents,
      suffix: "",
      detail: !loaded
        ? copy.items.liveEvents.detailLoading
        : analytics?.cached
          ? copy.items.liveEvents.detailCached
          : copy.items.liveEvents.detailLive,
      points: trendPoints,
      stroke: "var(--ok)",
    },
    {
      id: "dq",
      label: copy.items.dqChecks.label,
      value: dqPassingCount,
      suffix: "/6",
      detail: copy.items.dqChecks.detail,
      points: [4, 5, 6, 6, 6, 6],
      stroke: "var(--chart-4)",
    },
    {
      id: "pii",
      label: copy.items.piiStored.label,
      value: 0,
      suffix: "",
      detail: copy.items.piiStored.detail,
      points: [0, 0, 0, 0, 0, 0],
      stroke: "var(--primary)",
    },
  ];

  return (
    <section
      aria-labelledby="evidence-heading"
      className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6"
    >
      <div className="mb-5 space-y-1">
        <p className="mono-label text-[var(--primary)]">{copy.eyebrow}</p>
        <h2
          id="evidence-heading"
          className="text-xl font-bold text-[var(--text)] sm:text-2xl"
        >
          {copy.heading}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <article
            key={card.id}
            className="bento-card flex min-w-0 flex-col justify-between gap-3 p-5"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--text-mute)]">
                {card.label}
              </p>
              <MiniSparkline points={card.points} stroke={card.stroke} />
            </div>

            <div className="text-3xl font-bold tracking-tight text-[var(--text)]">
              <KpiCountUp value={card.value} suffix={card.suffix} />
            </div>

            <p className="text-xs leading-relaxed text-[var(--text-mute)]">
              {card.detail}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
