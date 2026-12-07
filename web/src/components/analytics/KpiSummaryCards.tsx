"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { analyticsCopy } from "@/i18n/analytics";
import type { Language } from "@/i18n/I18nProvider";
import type { AnalyticsResponse } from "@/types/telemetry";

interface KpiSummaryCardsProps {
  lang: Language;
  data: AnalyticsResponse;
}

function CountUpValue({
  target,
  suffix = "",
}: {
  target: number;
  suffix?: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [animatedValue, setAnimatedValue] = useState(target);
  const prevTargetRef = useRef(target);

  useEffect(() => {
    const startVal = prevTargetRef.current;
    prevTargetRef.current = target;

    if (prefersReducedMotion || startVal === target) {
      return;
    }

    let frameId = 0;
    const duration = 550;
    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = Math.round(startVal + (target - startVal) * eased);
      setAnimatedValue(next);

      if (progress < 1) {
        frameId = window.requestAnimationFrame(step);
      }
    };

    frameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frameId);
  }, [target, prefersReducedMotion]);

  const shown = prefersReducedMotion ? target : animatedValue;

  return (
    <span className="font-display text-3xl font-black tracking-tight text-[var(--text)] sm:text-4xl">
      {shown.toLocaleString()}
      {suffix}
    </span>
  );
}

function MiniSparkline({
  points,
  strokeColor = "var(--primary)",
}: {
  points: number[];
  strokeColor?: string;
}) {
  const gradId = useId();
  const safePoints =
    points.length >= 2 ? points : [points[0] ?? 0, points[0] ?? 0];

  const width = 100;
  const height = 28;
  const max = Math.max(...safePoints, 1);
  const min = Math.min(...safePoints, 0);
  const range = Math.max(max - min, 1);

  const coords = safePoints.map((val, idx) => {
    const x = (idx / (safePoints.length - 1)) * width;
    const y = height - 4 - ((val - min) / range) * (height - 8);
    return { x, y };
  });

  const linePath = coords
    .map((c, i) => `${i === 0 ? "M" : "L"} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(" ");

  const areaPath = `${linePath} L ${width} ${height} L 0 ${height} Z`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-7 w-full overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={strokeColor} stopOpacity="0.28" />
          <stop offset="100%" stopColor={strokeColor} stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#${gradId})`} />
      <path
        d={linePath}
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function KpiSummaryCards({ lang, data }: KpiSummaryCardsProps) {
  const copy = analyticsCopy[lang].kpis;
  const { summary, daily_trend: trend } = data;

  const cards = [
    {
      id: "clean_events",
      label: copy.totalCleanEvents.label,
      hint: copy.totalCleanEvents.hint,
      value: summary.total_clean_events,
      suffix: "",
      featured: true,
      series: trend.map(
        (d) =>
          d.page_views + d.project_clicks + d.cv_downloads + d.outbound_clicks,
      ),
    },
    {
      id: "sessions",
      label: copy.totalSessions.label,
      hint: copy.totalSessions.hint,
      value: summary.total_sessions,
      suffix: "",
      featured: false,
      series: trend.map((d) => d.sessions),
    },
    {
      id: "page_views",
      label: copy.pageViews.label,
      hint: copy.pageViews.hint,
      value: summary.page_views,
      suffix: "",
      featured: false,
      series: trend.map((d) => d.page_views),
    },
    {
      id: "project_clicks",
      label: copy.projectClicks.label,
      hint: copy.projectClicks.hint,
      value: summary.project_clicks,
      suffix: "",
      featured: false,
      series: trend.map((d) => d.project_clicks),
    },
    {
      id: "cv_downloads",
      label: copy.cvDownloads.label,
      hint: copy.cvDownloads.hint,
      value: summary.cv_downloads,
      suffix: "",
      featured: false,
      series: trend.map((d) => d.cv_downloads),
    },
    {
      id: "median_duration",
      label: copy.medianEngagedDuration.label,
      hint: `${copy.medianEngagedDuration.bouncePrefix} ${summary.bounce_rate_pct}% · ${copy.medianEngagedDuration.hint}`,
      value: summary.median_engaged_duration_sec,
      suffix: copy.medianEngagedDuration.unit,
      featured: false,
      series: trend.map((d) => d.sessions),
    },
  ];

  const latencyText =
    summary.measured_latency_samples > 0 && summary.p50_ingest_ms !== null
      ? `p50 ${summary.p50_ingest_ms}ms · p95 ${summary.p95_ingest_ms ?? summary.p50_ingest_ms}ms (${summary.measured_latency_samples})`
      : copy.latencyAwaiting;

  return (
    <section aria-labelledby="kpi-summary-heading" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2
          id="kpi-summary-heading"
          className="font-display text-2xl font-black uppercase tracking-tight text-[var(--text)] sm:text-3xl"
        >
          {copy.sectionTitle}
        </h2>
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--text-mute)]">
          <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1">
            {copy.latencyLabel}: <strong className="text-[var(--text)]">{latencyText}</strong>
          </span>
          <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1">
            {copy.retriesLabel}:{" "}
            <strong className="text-[var(--text)]">
              {summary.duplicate_retries_absorbed.toLocaleString()}
            </strong>
          </span>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {cards.map((card) => (
          <article
            key={card.id}
            className="bento-card flex flex-col justify-between gap-3 p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="mono-label text-[11px] text-[var(--text-mute)]">
                {card.label}
              </span>
              {card.featured && (
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full border border-[var(--on-accent)] bg-[var(--accent)]"
                  aria-hidden="true"
                />
              )}
            </div>

            <div>
              <CountUpValue target={card.value} suffix={card.suffix} />
              <p className="mt-1 text-xs text-[var(--text-mute)]">{card.hint}</p>
            </div>

            <MiniSparkline
              points={card.series}
              strokeColor={card.featured ? "var(--primary-fill)" : "var(--primary)"}
            />
          </article>
        ))}
      </div>
    </section>
  );
}
