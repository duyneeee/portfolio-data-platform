"use client";

import { useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { BarChart3, Table2 } from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { deriveHourlyActivity } from "@/data/analytics-sample";
import { analyticsCopy } from "@/i18n/analytics";
import type { Language } from "@/i18n/I18nProvider";
import type { AnalyticsResponse } from "@/types/telemetry";

interface AnalyticsChartsProps {
  lang: Language;
  data: AnalyticsResponse;
}

type ViewMode = "chart" | "table";
type FunnelTab = "funnel" | "projects";

const TOOLTIP_STYLE = {
  backgroundColor: "var(--surface)",
  border: "1px solid var(--border)",
  borderRadius: "12px",
  color: "var(--text)",
  fontSize: "12px",
  fontFamily: "var(--font-mono), monospace",
};

const DONUT_COLORS = [
  "var(--chart-1)",
  "#289DF8",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-2)",
];

function ModeToggle({
  mode,
  onChange,
  chartLabel,
  tableLabel,
}: {
  mode: ViewMode;
  onChange: (next: ViewMode) => void;
  chartLabel: string;
  tableLabel: string;
}) {
  return (
    <div className="inline-flex shrink-0 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-1">
      <button
        type="button"
        onClick={() => onChange("chart")}
        aria-pressed={mode === "chart"}
        className={`inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3 font-mono text-xs transition-colors ${
          mode === "chart"
            ? "bg-[var(--surface-2)] font-semibold text-[var(--primary)]"
            : "text-[var(--text-mute)] hover:text-[var(--text)]"
        }`}
      >
        <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{chartLabel}</span>
      </button>
      <button
        type="button"
        onClick={() => onChange("table")}
        aria-pressed={mode === "table"}
        className={`inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3 font-mono text-xs transition-colors ${
          mode === "table"
            ? "bg-[var(--surface-2)] font-semibold text-[var(--primary)]"
            : "text-[var(--text-mute)] hover:text-[var(--text)]"
        }`}
      >
        <Table2 className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{tableLabel}</span>
      </button>
    </div>
  );
}

export default function AnalyticsCharts({ lang, data }: AnalyticsChartsProps) {
  const copy = analyticsCopy[lang].charts;
  const prefersReducedMotion = usePrefersReducedMotion();

  const [trendMode, setTrendMode] = useState<ViewMode>("chart");
  const [sourcesMode, setSourcesMode] = useState<ViewMode>("chart");
  const [hourlyMode, setHourlyMode] = useState<ViewMode>("chart");
  const [funnelMode, setFunnelMode] = useState<ViewMode>("chart");
  const [funnelTab, setFunnelTab] = useState<FunnelTab>("funnel");

  const trendData = data.daily_trend;
  const sourcesData = [...data.traffic_sources].sort(
    (a, b) => b.sessions - a.sessions,
  );
  const hourlyData = deriveHourlyActivity(data);
  const funnelData = data.funnel;
  const projectsData = data.top_projects;

  const totalSourceSessions = sourcesData.reduce(
    (sum, item) => sum + item.sessions,
    0,
  );

  // Identify top 3 peak activity hours (with non-zero activity) for editorial yellow emphasis
  const topHourKeys = new Set(
    [...hourlyData]
      .filter((h) => h.events > 0)
      .sort((a, b) => b.events - a.events)
      .slice(0, 3)
      .map((h) => h.hour),
  );
  const hasHourlySignal = topHourKeys.size > 0;
  const maxFunnelCount = Math.max(funnelData[0]?.count ?? 0, 1);

  return (
    <section aria-labelledby="charts-section-heading" className="space-y-4">
      <div className="space-y-1">
        <h2
          id="charts-section-heading"
          className="font-display text-2xl font-black uppercase tracking-tight text-[var(--text)] sm:text-3xl"
        >
          {copy.sectionTitle}
        </h2>
        <p className="text-sm text-[var(--text-mute)]">{copy.sectionSubtitle}</p>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {/* 1. Daily Trend Line / Area Chart */}
        <article className="bento-card min-w-0 p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0 space-y-1">
              <h3 className="text-base font-bold text-[var(--text)]">
                {copy.dailyTrend.title}
              </h3>
              <p className="text-xs text-[var(--text-mute)]">
                {copy.dailyTrend.subtitle}
              </p>
            </div>
            <ModeToggle
              mode={trendMode}
              onChange={setTrendMode}
              chartLabel={copy.viewChart}
              tableLabel={copy.viewTable}
            />
          </div>

          <div className="mt-4">
            {trendData.length === 0 ? (
              <div className="flex h-64 items-center justify-center rounded-xl border border-dashed border-[var(--border)] bg-[var(--bg)]/60 font-mono text-xs text-[var(--text-mute)]">
                {copy.emptyState}
              </div>
            ) : trendMode === "chart" ? (
              <div className="h-64 w-full min-w-0">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={trendData}
                    margin={{ top: 8, right: 12, left: -16, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="viewsFill" x1="0" y1="0" x2="0" y2="1">
                        <stop
                          offset="5%"
                          stopColor="var(--primary-fill)"
                          stopOpacity={0.35}
                        />
                        <stop
                          offset="95%"
                          stopColor="var(--primary-fill)"
                          stopOpacity={0.02}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      stroke="var(--border)"
                      strokeDasharray="3 3"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="date_vn"
                      tick={{ fill: "var(--text-mute)", fontSize: 11 }}
                      tickFormatter={(val: string) => val.slice(5)}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      allowDecimals={false}
                      tick={{ fill: "var(--text-mute)", fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      contentStyle={TOOLTIP_STYLE}
                      itemStyle={{ color: "var(--text)" }}
                      labelStyle={{ color: "var(--text-mute)" }}
                    />
                    <Legend
                      wrapperStyle={{ fontSize: "12px" }}
                      formatter={(value) => (
                        <span style={{ color: "var(--text)" }}>{value}</span>
                      )}
                    />
                    <Area
                      type="monotone"
                      dataKey="page_views"
                      name={copy.dailyTrend.seriesViews}
                      stroke="var(--primary-fill)"
                      strokeWidth={2.25}
                      fill="url(#viewsFill)"
                      isAnimationActive={!prefersReducedMotion}
                    />
                    <Area
                      type="monotone"
                      dataKey="sessions"
                      name={copy.dailyTrend.seriesSessions}
                      stroke="var(--chart-4)"
                      strokeWidth={2}
                      fill="transparent"
                      isAnimationActive={!prefersReducedMotion}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="max-h-64 overflow-x-auto overflow-y-auto rounded-xl border border-[var(--border)] bg-[var(--bg)]">
                <table className="w-full border-collapse text-left font-mono text-xs">
                  <thead className="bg-[var(--surface-2)] text-[var(--text-mute)]">
                    <tr className="border-b border-[var(--border)]">
                      <th className="px-3 py-2">{copy.dailyTrend.colDate}</th>
                      <th className="px-3 py-2">
                        {copy.dailyTrend.seriesViews}
                      </th>
                      <th className="px-3 py-2">
                        {copy.dailyTrend.seriesSessions}
                      </th>
                      <th className="px-3 py-2">
                        {copy.dailyTrend.seriesClicks}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {trendData.map((row) => (
                      <tr
                        key={row.date_vn}
                        className="border-b border-[var(--border)]/60 last:border-b-0"
                      >
                        <td className="px-3 py-2 text-[var(--primary)]">
                          {row.date_vn}
                        </td>
                        <td className="px-3 py-2 text-[var(--text)]">
                          {row.page_views}
                        </td>
                        <td className="px-3 py-2 text-[var(--text)]">
                          {row.sessions}
                        </td>
                        <td className="px-3 py-2 text-[var(--text-mute)]">
                          {row.project_clicks}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <p className="sr-only">
            {copy.dailyTrend.title}:{" "}
            {trendData
              .map(
                (d) =>
                  `${d.date_vn}: ${d.page_views} ${copy.dailyTrend.seriesViews}, ${d.sessions} ${copy.dailyTrend.seriesSessions}`,
              )
              .join("; ")}
          </p>
        </article>

        {/* 2. Traffic Sources Donut Chart */}
        <article className="bento-card min-w-0 p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0 space-y-1">
              <h3 className="text-base font-bold text-[var(--text)]">
                {copy.trafficSources.title}
              </h3>
              <p className="text-xs text-[var(--text-mute)]">
                {copy.trafficSources.subtitle}
              </p>
            </div>
            <ModeToggle
              mode={sourcesMode}
              onChange={setSourcesMode}
              chartLabel={copy.viewChart}
              tableLabel={copy.viewTable}
            />
          </div>

          <div className="mt-4">
            {sourcesData.length === 0 ? (
              <div className="flex h-64 items-center justify-center rounded-xl border border-dashed border-[var(--border)] bg-[var(--bg)]/60 font-mono text-xs text-[var(--text-mute)]">
                {copy.emptyState}
              </div>
            ) : sourcesMode === "chart" ? (
              <div className="grid items-center gap-4 sm:grid-cols-[1.15fr_1fr]">
                <div className="relative h-56 w-full min-w-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Tooltip
                        contentStyle={TOOLTIP_STYLE}
                        itemStyle={{ color: "var(--text)" }}
                        labelStyle={{ color: "var(--text-mute)" }}
                      />
                      <Pie
                        data={sourcesData}
                        dataKey="sessions"
                        nameKey="source"
                        cx="50%"
                        cy="50%"
                        innerRadius="56%"
                        outerRadius="84%"
                        paddingAngle={2.5}
                        stroke="var(--surface)"
                        strokeWidth={2}
                        isAnimationActive={!prefersReducedMotion}
                      >
                        {sourcesData.map((entry, idx) => (
                          <Cell
                            key={entry.source}
                            fill={DONUT_COLORS[idx % DONUT_COLORS.length]}
                          />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>

                  {/* Center Readout */}
                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="font-display text-3xl font-black leading-none text-[var(--text)]">
                      {totalSourceSessions.toLocaleString()}
                    </span>
                    <span className="mt-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-mute)]">
                      {copy.trafficSources.centerTotalLabel}
                    </span>
                  </div>
                </div>

                {/* Direct % Breakdown Legend */}
                <ul className="space-y-2">
                  {sourcesData.map((item, idx) => {
                    const pct =
                      totalSourceSessions > 0
                        ? Math.round(
                            (item.sessions / totalSourceSessions) * 100,
                          )
                        : 0;
                    const color = DONUT_COLORS[idx % DONUT_COLORS.length];
                    return (
                      <li
                        key={item.source}
                        className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-2)]/60 px-3 py-2 font-mono text-xs"
                      >
                        <span className="flex min-w-0 items-center gap-2 font-semibold text-[var(--text)]">
                          <span
                            className="h-2.5 w-2.5 shrink-0 rounded-full"
                            style={{ backgroundColor: color }}
                            aria-hidden="true"
                          />
                          <span className="truncate capitalize">
                            {item.source}
                          </span>
                        </span>
                        <span className="shrink-0 font-bold text-[var(--primary)]">
                          {pct}% ({item.sessions})
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : (
              <div className="max-h-64 overflow-x-auto overflow-y-auto rounded-xl border border-[var(--border)] bg-[var(--bg)]">
                <table className="w-full border-collapse text-left font-mono text-xs">
                  <thead className="bg-[var(--surface-2)] text-[var(--text-mute)]">
                    <tr className="border-b border-[var(--border)]">
                      <th className="px-3 py-2">
                        {copy.trafficSources.colSource}
                      </th>
                      <th className="px-3 py-2">
                        {copy.trafficSources.seriesEvents}
                      </th>
                      <th className="px-3 py-2">
                        {copy.trafficSources.seriesSessions}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {sourcesData.map((row) => (
                      <tr
                        key={row.source}
                        className="border-b border-[var(--border)]/60 last:border-b-0"
                      >
                        <td className="px-3 py-2 text-[var(--primary)]">
                          {row.source}
                        </td>
                        <td className="px-3 py-2 text-[var(--text)]">
                          {row.events}
                        </td>
                        <td className="px-3 py-2 text-[var(--text)]">
                          {row.sessions}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <p className="sr-only">
            {copy.trafficSources.title}:{" "}
            {sourcesData
              .map(
                (s) =>
                  `${s.source}: ${s.events} ${copy.trafficSources.seriesEvents}, ${s.sessions} ${copy.trafficSources.seriesSessions}`,
              )
              .join("; ")}
          </p>
        </article>

        {/* 3. Hourly Activity Bar Chart (UTC+7) */}
        <article className="bento-card min-w-0 p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0 space-y-1">
              <h3 className="text-base font-bold text-[var(--text)]">
                {copy.hourlyActivity.title}
              </h3>
              <p className="text-xs text-[var(--text-mute)]">
                {copy.hourlyActivity.subtitle}
              </p>
            </div>
            <ModeToggle
              mode={hourlyMode}
              onChange={setHourlyMode}
              chartLabel={copy.viewChart}
              tableLabel={copy.viewTable}
            />
          </div>

          <div className="mt-4">
            {!hasHourlySignal ? (
              <div className="flex h-64 items-center justify-center rounded-xl border border-dashed border-[var(--border)] bg-[var(--bg)]/60 font-mono text-xs text-[var(--text-mute)]">
                {copy.emptyState}
              </div>
            ) : hourlyMode === "chart" ? (
              <div className="h-64 w-full min-w-0">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={hourlyData}
                    margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
                  >
                    <CartesianGrid
                      stroke="var(--border)"
                      strokeDasharray="3 3"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="hour"
                      interval={2}
                      tick={{ fill: "var(--text-mute)", fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      allowDecimals={false}
                      tick={{ fill: "var(--text-mute)", fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      contentStyle={TOOLTIP_STYLE}
                      itemStyle={{ color: "var(--text)" }}
                      labelStyle={{ color: "var(--text-mute)" }}
                    />
                    <Bar
                      dataKey="events"
                      name={copy.hourlyActivity.seriesEvents}
                      radius={[5, 5, 0, 0]}
                      isAnimationActive={!prefersReducedMotion}
                    >
                      {hourlyData.map((entry) => {
                        const isPeak = topHourKeys.has(entry.hour);
                        return (
                          <Cell
                            key={entry.hour}
                            fill={isPeak ? "#FFE800" : "var(--chart-1)"}
                            stroke={isPeak ? "#061642" : "transparent"}
                            strokeWidth={isPeak ? 1.5 : 0}
                          />
                        );
                      })}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="max-h-64 overflow-x-auto overflow-y-auto rounded-xl border border-[var(--border)] bg-[var(--bg)]">
                <table className="w-full border-collapse text-left font-mono text-xs">
                  <thead className="bg-[var(--surface-2)] text-[var(--text-mute)]">
                    <tr className="border-b border-[var(--border)]">
                      <th className="px-3 py-2">
                        {copy.hourlyActivity.colHour}
                      </th>
                      <th className="px-3 py-2">
                        {copy.hourlyActivity.seriesEvents}
                      </th>
                      <th className="px-3 py-2">
                        {copy.hourlyActivity.seriesSessions}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {hourlyData.map((row) => (
                      <tr
                        key={row.hour}
                        className="border-b border-[var(--border)]/60 last:border-b-0"
                      >
                        <td className="px-3 py-2 text-[var(--primary)]">
                          {row.hour}
                        </td>
                        <td className="px-3 py-2 text-[var(--text)]">
                          {row.events}
                        </td>
                        <td className="px-3 py-2 text-[var(--text-mute)]">
                          {row.sessions}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <p className="sr-only">
            {copy.hourlyActivity.title}:{" "}
            {hourlyData
              .map(
                (h) =>
                  `${h.hour}: ${h.events} ${copy.hourlyActivity.seriesEvents}`,
              )
              .join("; ")}
          </p>
        </article>

        {/* 4. Recruiter Conversion Funnel / Top Projects */}
        <article className="bento-card min-w-0 p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0 space-y-1">
              <h3 className="text-base font-bold text-[var(--text)]">
                {copy.funnelAndProjects.title}
              </h3>
              <p className="text-xs text-[var(--text-mute)]">
                {copy.funnelAndProjects.subtitle}
              </p>
            </div>
            <ModeToggle
              mode={funnelMode}
              onChange={setFunnelMode}
              chartLabel={copy.viewChart}
              tableLabel={copy.viewTable}
            />
          </div>

          {/* Sub-tab switcher: Funnel vs Top Projects */}
          <div className="mt-3 inline-flex flex-wrap gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-1">
            <button
              type="button"
              onClick={() => setFunnelTab("funnel")}
              aria-pressed={funnelTab === "funnel"}
              className={`min-h-11 rounded-lg px-3 font-mono text-xs transition-colors ${
                funnelTab === "funnel"
                  ? "bg-[var(--surface-2)] font-semibold text-[var(--primary)]"
                  : "text-[var(--text-mute)] hover:text-[var(--text)]"
              }`}
            >
              {copy.funnelAndProjects.funnelTab}
            </button>
            <button
              type="button"
              onClick={() => setFunnelTab("projects")}
              aria-pressed={funnelTab === "projects"}
              className={`min-h-11 rounded-lg px-3 font-mono text-xs transition-colors ${
                funnelTab === "projects"
                  ? "bg-[var(--surface-2)] font-semibold text-[var(--primary)]"
                  : "text-[var(--text-mute)] hover:text-[var(--text)]"
              }`}
            >
              {copy.funnelAndProjects.projectsTab}
            </button>
          </div>

          <div className="mt-4">
            {funnelTab === "funnel" ? (
              funnelData.every((f) => f.count === 0) ? (
                <div className="flex h-52 items-center justify-center rounded-xl border border-dashed border-[var(--border)] bg-[var(--bg)]/60 font-mono text-xs text-[var(--text-mute)]">
                  {copy.emptyState}
                </div>
              ) : funnelMode === "chart" ? (
                <ul className="space-y-3 py-1">
                  {funnelData.map((step, idx) => {
                    const widthPct = Math.max(
                      8,
                      Math.round((step.count / maxFunnelCount) * 100),
                    );
                    const totalPct = Math.round(
                      (step.count / maxFunnelCount) * 100,
                    );
                    const barColor = DONUT_COLORS[idx % DONUT_COLORS.length];

                    return (
                      <li key={step.step} className="space-y-1">
                        <div className="flex items-center justify-between gap-2 font-mono text-xs">
                          <span className="font-semibold text-[var(--text)]">
                            {idx + 1}. {step.step}
                          </span>
                          <span className="font-bold text-[var(--primary)]">
                            {step.count.toLocaleString()} ({totalPct}%)
                          </span>
                        </div>
                        <div className="h-7 w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-0.5">
                          <div
                            className="flex h-full items-center rounded-lg px-2.5 font-mono text-[11px] font-bold text-white transition-all duration-500"
                            style={{
                              width: `${widthPct}%`,
                              backgroundColor: barColor,
                            }}
                          >
                            {totalPct}%
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div className="max-h-56 overflow-x-auto overflow-y-auto rounded-xl border border-[var(--border)] bg-[var(--bg)]">
                  <table className="w-full border-collapse text-left font-mono text-xs">
                    <thead className="bg-[var(--surface-2)] text-[var(--text-mute)]">
                      <tr className="border-b border-[var(--border)]">
                        <th className="px-3 py-2">
                          {copy.funnelAndProjects.colStep}
                        </th>
                        <th className="px-3 py-2">
                          {copy.funnelAndProjects.seriesCount}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {funnelData.map((row) => (
                        <tr
                          key={row.step}
                          className="border-b border-[var(--border)]/60 last:border-b-0"
                        >
                          <td className="px-3 py-2 text-[var(--primary)]">
                            {row.step}
                          </td>
                          <td className="px-3 py-2 text-[var(--text)]">
                            {row.count}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )
            ) : projectsData.length === 0 ? (
              <div className="flex h-52 items-center justify-center rounded-xl border border-dashed border-[var(--border)] bg-[var(--bg)]/60 font-mono text-xs text-[var(--text-mute)]">
                {copy.emptyState}
              </div>
            ) : funnelMode === "chart" ? (
              <div className="h-56 w-full min-w-0">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={projectsData}
                    layout="vertical"
                    margin={{ top: 8, right: 16, left: 10, bottom: 0 }}
                  >
                    <CartesianGrid
                      stroke="var(--border)"
                      strokeDasharray="3 3"
                      horizontal={false}
                    />
                    <XAxis
                      type="number"
                      allowDecimals={false}
                      tick={{ fill: "var(--text-mute)", fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      type="category"
                      dataKey="target_id"
                      width={130}
                      tick={{ fill: "var(--text-mute)", fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      contentStyle={TOOLTIP_STYLE}
                      itemStyle={{ color: "var(--text)" }}
                      labelStyle={{ color: "var(--text-mute)" }}
                    />
                    <Bar
                      dataKey="clicks"
                      name={copy.funnelAndProjects.seriesClicks}
                      fill="var(--chart-3)"
                      radius={[0, 6, 6, 0]}
                      isAnimationActive={!prefersReducedMotion}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="max-h-56 overflow-x-auto overflow-y-auto rounded-xl border border-[var(--border)] bg-[var(--bg)]">
                <table className="w-full border-collapse text-left font-mono text-xs">
                  <thead className="bg-[var(--surface-2)] text-[var(--text-mute)]">
                    <tr className="border-b border-[var(--border)]">
                      <th className="px-3 py-2">
                        {copy.funnelAndProjects.colProject}
                      </th>
                      <th className="px-3 py-2">
                        {copy.funnelAndProjects.seriesClicks}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {projectsData.map((row) => (
                      <tr
                        key={row.target_id}
                        className="border-b border-[var(--border)]/60 last:border-b-0"
                      >
                        <td className="px-3 py-2 text-[var(--primary)]">
                          {row.target_id}
                        </td>
                        <td className="px-3 py-2 text-[var(--text)]">
                          {row.clicks}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <p className="sr-only">
            {copy.funnelAndProjects.title}:{" "}
            {funnelTab === "funnel"
              ? funnelData.map((f) => `${f.step}: ${f.count}`).join("; ")
              : projectsData
                  .map((p) => `${p.target_id}: ${p.clicks}`)
                  .join("; ")}
          </p>
        </article>
      </div>
    </section>
  );
}
