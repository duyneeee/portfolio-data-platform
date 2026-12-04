"use client";

import { useState } from "react";
import { useReducedMotion } from "framer-motion";
import { BarChart3, Table2 } from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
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
  const prefersReducedMotion = useReducedMotion();

  const [trendMode, setTrendMode] = useState<ViewMode>("chart");
  const [sourcesMode, setSourcesMode] = useState<ViewMode>("chart");
  const [devicesMode, setDevicesMode] = useState<ViewMode>("chart");
  const [funnelMode, setFunnelMode] = useState<ViewMode>("chart");
  const [funnelTab, setFunnelTab] = useState<FunnelTab>("funnel");

  const trendData = data.daily_trend;
  const sourcesData = data.traffic_sources;
  const devicesData = data.device_breakdown;
  const funnelData = data.funnel;
  const projectsData = data.top_projects;

  const deviceColors = [
    "var(--primary-fill)",
    "var(--chart-4)",
    "var(--chart-3)",
    "var(--accent)",
  ];

  return (
    <section aria-labelledby="charts-section-heading" className="space-y-4">
      <div className="space-y-1">
        <h2
          id="charts-section-heading"
          className="text-xl font-bold tracking-tight text-[var(--text)] sm:text-2xl"
        >
          {copy.sectionTitle}
        </h2>
        <p className="text-sm text-[var(--text-mute)]">{copy.sectionSubtitle}</p>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {/* 1. Daily Trend */}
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
                      strokeWidth={2}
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

        {/* 2. Traffic Sources */}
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
              <div className="h-64 w-full min-w-0">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={sourcesData}
                    margin={{ top: 8, right: 12, left: -16, bottom: 0 }}
                  >
                    <CartesianGrid
                      stroke="var(--border)"
                      strokeDasharray="3 3"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="source"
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
                    <Legend
                      wrapperStyle={{ fontSize: "12px" }}
                      formatter={(value) => (
                        <span style={{ color: "var(--text)" }}>{value}</span>
                      )}
                    />
                    <Bar
                      dataKey="events"
                      name={copy.trafficSources.seriesEvents}
                      fill="var(--primary-fill)"
                      radius={[6, 6, 0, 0]}
                      isAnimationActive={!prefersReducedMotion}
                    />
                    <Bar
                      dataKey="sessions"
                      name={copy.trafficSources.seriesSessions}
                      fill="var(--accent)"
                      stroke="var(--on-accent)"
                      strokeWidth={1}
                      radius={[6, 6, 0, 0]}
                      isAnimationActive={!prefersReducedMotion}
                    />
                  </BarChart>
                </ResponsiveContainer>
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

        {/* 3. Device Breakdown */}
        <article className="bento-card min-w-0 p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0 space-y-1">
              <h3 className="text-base font-bold text-[var(--text)]">
                {copy.deviceBreakdown.title}
              </h3>
              <p className="text-xs text-[var(--text-mute)]">
                {copy.deviceBreakdown.subtitle}
              </p>
            </div>
            <ModeToggle
              mode={devicesMode}
              onChange={setDevicesMode}
              chartLabel={copy.viewChart}
              tableLabel={copy.viewTable}
            />
          </div>

          <div className="mt-4">
            {devicesData.length === 0 ? (
              <div className="flex h-64 items-center justify-center rounded-xl border border-dashed border-[var(--border)] bg-[var(--bg)]/60 font-mono text-xs text-[var(--text-mute)]">
                {copy.emptyState}
              </div>
            ) : devicesMode === "chart" ? (
              <div className="h-64 w-full min-w-0">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={devicesData}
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
                      dataKey="device_type"
                      width={76}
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
                      name={copy.deviceBreakdown.seriesEvents}
                      radius={[0, 6, 6, 0]}
                      isAnimationActive={!prefersReducedMotion}
                    >
                      {devicesData.map((entry, idx) => (
                        <Cell
                          key={entry.device_type}
                          fill={deviceColors[idx % deviceColors.length]}
                          stroke="var(--border)"
                        />
                      ))}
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
                        {copy.deviceBreakdown.colDevice}
                      </th>
                      <th className="px-3 py-2">
                        {copy.deviceBreakdown.seriesEvents}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {devicesData.map((row) => (
                      <tr
                        key={row.device_type}
                        className="border-b border-[var(--border)]/60 last:border-b-0"
                      >
                        <td className="px-3 py-2 text-[var(--primary)]">
                          {row.device_type}
                        </td>
                        <td className="px-3 py-2 text-[var(--text)]">
                          {row.events}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <p className="sr-only">
            {copy.deviceBreakdown.title}:{" "}
            {devicesData
              .map(
                (d) =>
                  `${d.device_type}: ${d.events} ${copy.deviceBreakdown.seriesEvents}`,
              )
              .join("; ")}
          </p>
        </article>

        {/* 4. Recruiter Funnel / Top Projects */}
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
              funnelData.length === 0 ? (
                <div className="flex h-56 items-center justify-center rounded-xl border border-dashed border-[var(--border)] bg-[var(--bg)]/60 font-mono text-xs text-[var(--text-mute)]">
                  {copy.emptyState}
                </div>
              ) : funnelMode === "chart" ? (
                <div className="h-56 w-full min-w-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={funnelData}
                      margin={{ top: 8, right: 12, left: -16, bottom: 0 }}
                    >
                      <CartesianGrid
                        stroke="var(--border)"
                        strokeDasharray="3 3"
                        vertical={false}
                      />
                      <XAxis
                        dataKey="step"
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
                        dataKey="count"
                        name={copy.funnelAndProjects.seriesCount}
                        fill="var(--primary-fill)"
                        radius={[6, 6, 0, 0]}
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
              <div className="flex h-56 items-center justify-center rounded-xl border border-dashed border-[var(--border)] bg-[var(--bg)]/60 font-mono text-xs text-[var(--text-mute)]">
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
