"use client";

import { Clock, Compass, TrendingUp } from "lucide-react";
import { deriveHourlyActivity } from "@/data/analytics-sample";
import { analyticsCopy } from "@/i18n/analytics";
import type { Language } from "@/i18n/I18nProvider";
import type { AnalyticsResponse } from "@/types/telemetry";

interface AnalyticsInsightsStripProps {
  lang: Language;
  data: AnalyticsResponse;
}

export function AnalyticsInsightsStrip({
  lang,
  data,
}: AnalyticsInsightsStripProps) {
  const copy = analyticsCopy[lang].insights;
  const { summary, traffic_sources: sources, top_projects: projects } = data;
  const hourly = deriveHourlyActivity(data);

  // 1. Top acquisition channel calculation
  const totalSourceSessions = sources.reduce(
    (acc, item) => acc + item.sessions,
    0,
  );
  const topSource = [...sources].sort((a, b) => b.sessions - a.sessions)[0];
  const topSourcePct =
    topSource && totalSourceSessions > 0
      ? Math.round((topSource.sessions / totalSourceSessions) * 100)
      : 0;

  // 2. Peak 2-hour window in UTC+7
  let bestStartHour = 0;
  let bestWindowEvents = -1;
  for (let i = 0; i < hourly.length - 1; i++) {
    const sum = hourly[i].events + hourly[i + 1].events;
    if (sum > bestWindowEvents) {
      bestWindowEvents = sum;
      bestStartHour = i;
    }
  }
  const hasHourlySignal = bestWindowEvents > 0;
  const startLabel = `${String(bestStartHour).padStart(2, "0")}:00`;
  const endLabel = `${String((bestStartHour + 2) % 24).padStart(2, "0")}:00`;

  // 3. Recruiter conversion & hero project
  const ctrPct =
    summary.total_sessions > 0
      ? ((summary.project_clicks / summary.total_sessions) * 100).toFixed(1)
      : "0.0";
  const cvPct =
    summary.total_sessions > 0
      ? ((summary.cv_downloads / summary.total_sessions) * 100).toFixed(1)
      : "0.0";
  const heroProject = [...projects].sort((a, b) => b.clicks - a.clicks)[0];

  return (
    <section aria-labelledby="insights-strip-heading" className="space-y-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2
          id="insights-strip-heading"
          className="font-display text-2xl font-black uppercase tracking-tight text-[var(--text)] sm:text-3xl"
        >
          {copy.sectionTitle}
        </h2>
        <p className="text-xs text-[var(--text-mute)] sm:text-sm">
          {copy.sectionSubtitle}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {/* Insight 1: Top Acquisition Channel */}
        <article className="bento-card editorial-card-hover flex flex-col justify-between gap-2 border-l-4 border-l-[#289DF8] p-4 sm:p-5">
          <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
            <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{copy.topChannelTitle}</span>
          </div>
          {topSource && totalSourceSessions > 0 ? (
            <>
              <p className="font-display text-2xl font-black uppercase tracking-tight text-[var(--text)]">
                {topSource.source} · {topSourcePct}% {copy.topChannelShareSuffix}
              </p>
              <p className="text-xs leading-relaxed text-[var(--text-mute)]">
                {topSource.sessions.toLocaleString()} sessions /{" "}
                {topSource.events.toLocaleString()} events attributed at first
                touch.
              </p>
            </>
          ) : (
            <p className="text-xs leading-relaxed text-[var(--text-mute)]">
              {copy.topChannelFallback}
            </p>
          )}
        </article>

        {/* Insight 2: Peak Activity Window */}
        <article className="bento-card editorial-card-hover flex flex-col justify-between gap-2 border-l-4 border-l-[#FFE800] p-4 sm:p-5">
          <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
            <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{copy.peakWindowTitle}</span>
          </div>
          {hasHourlySignal ? (
            <>
              <p className="font-display text-2xl font-black uppercase tracking-tight text-[var(--text)]">
                {startLabel}–{endLabel} UTC+7
              </p>
              <p className="text-xs leading-relaxed text-[var(--text-mute)]">
                {bestWindowEvents.toLocaleString()} {copy.peakWindowEventsSuffix}
                .
              </p>
            </>
          ) : (
            <p className="text-xs leading-relaxed text-[var(--text-mute)]">
              {copy.peakWindowFallback}
            </p>
          )}
        </article>

        {/* Insight 3: Recruiter Conversion & Hero Project */}
        <article className="bento-card editorial-card-hover flex flex-col justify-between gap-2 border-l-4 border-l-[#059669] p-4 sm:p-5">
          <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[var(--ok)]">
            <TrendingUp className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{copy.conversionTitle}</span>
          </div>
          {summary.total_sessions > 0 ? (
            <>
              <p className="font-display text-2xl font-black uppercase tracking-tight text-[var(--text)]">
                {ctrPct}% CTR · {cvPct}% CV
              </p>
              <p className="truncate text-xs leading-relaxed text-[var(--text-mute)]">
                {heroProject
                  ? `${copy.conversionTopProjectPrefix}: ${heroProject.target_id} (${heroProject.clicks})`
                  : copy.conversionFallback}
              </p>
            </>
          ) : (
            <p className="text-xs leading-relaxed text-[var(--text-mute)]">
              {copy.conversionFallback}
            </p>
          )}
        </article>
      </div>
    </section>
  );
}
