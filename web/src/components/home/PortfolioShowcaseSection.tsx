"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  ExternalLink,
  FolderKanban,
  Layers,
} from "lucide-react";
import { useI18n, pickLocalized } from "@/i18n/I18nProvider";
import { homeCopy } from "@/i18n/home";
import { PROJECTS } from "@/data/projects";
import { STACK_MAP } from "@/data/profile";
import { ProjectCard } from "@/components/projects/ProjectCard";
import type { AnalyticsResponse } from "@/types/telemetry";

interface PortfolioShowcaseSectionProps {
  analytics: AnalyticsResponse | null;
  loaded: boolean;
}

type ShowcaseTab = "projects" | "stack" | "telemetry";

export function PortfolioShowcaseSection({
  analytics,
  loaded,
}: PortfolioShowcaseSectionProps) {
  const { lang } = useI18n();
  const showcase = homeCopy[lang].showcase;
  const projectsCopy = homeCopy[lang].featuredProjects;
  const stackCopy = homeCopy[lang].stackMap;
  const marqueeWords = homeCopy[lang].marquee;

  const [activeTab, setActiveTab] = useState<ShowcaseTab>("projects");

  const featured = PROJECTS.filter((p) => p.featured).sort(
    (a, b) => a.order - b.order,
  );

  const cleanEvents = analytics?.summary?.total_clean_events ?? 0;
  const totalSessions = analytics?.summary?.total_sessions ?? 0;
  const p50Latency = analytics?.summary?.p50_ingest_ms;
  const dqPass = analytics
    ? [
        analytics.data_quality.duplicate_event_ids === 0,
        analytics.data_quality.null_session_ids === 0,
        analytics.data_quality.invalid_event_names === 0,
        analytics.data_quality.future_timestamps === 0,
        analytics.data_quality.unexpected_page_paths === 0,
        analytics.data_quality.invalid_session_ids === 0,
      ].filter(Boolean).length
    : 6;

  return (
    <section
      aria-labelledby="showcase-heading"
      className="border-b border-[var(--border)] bg-[var(--bg)] pb-16 sm:pb-24"
    >
      {/* Oversized Editorial Marquee Transition (Video 0:25-0:27) */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-y-2 border-[var(--ink)] bg-[#FFE800] py-3 text-[#061642] dark:border-[#38A7FF]/45"
      >
        <div className="animate-marquee items-center gap-8 font-display text-3xl font-black uppercase tracking-tight sm:text-5xl">
          {[...marqueeWords, ...marqueeWords].map((word, idx) => (
            <span key={`${word}-${idx}`} className="inline-flex items-center gap-8">
              <span>{word}</span>
              <span className="h-2.5 w-2.5 rounded-full bg-[#061642]" />
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto w-full max-w-6xl px-4 pt-14 sm:px-6 sm:pt-16">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-1.5">
            <p className="mono-label font-semibold text-[var(--primary)]">
              {showcase.eyebrow}
            </p>
            <h2
              id="showcase-heading"
              className="font-display text-3xl font-black uppercase tracking-tight text-[var(--text)] sm:text-5xl"
            >
              {showcase.heading}
            </h2>
            <p className="text-sm text-[var(--text-mute)] sm:text-base">
              {showcase.subtitle}
            </p>
          </div>

          {/* Tabbed Pill Switcher matching Ekawahyu Video 0:28 */}
          <div
            role="tablist"
            aria-label={showcase.heading}
            className="inline-flex flex-wrap gap-1 rounded-full border-2 border-[var(--ink)] bg-[var(--surface)] p-1 shadow-sm dark:border-[#38A7FF]/45"
          >
            {(
              [
                {
                  id: "projects",
                  label: showcase.tabs.projects,
                  icon: FolderKanban,
                },
                { id: "stack", label: showcase.tabs.stack, icon: Layers },
                {
                  id: "telemetry",
                  label: showcase.tabs.telemetry,
                  icon: Activity,
                },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-xs font-bold uppercase tracking-wider transition-colors sm:text-sm ${
                    selected
                      ? "bg-[#289DF8] text-white shadow-sm"
                      : "text-[var(--text-mute)] hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab 1: Case Studies */}
        {activeTab === "projects" && (
          <div className="mt-8 space-y-6">
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {featured.map((project, index) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  pagePath="/"
                  source="home_bento"
                  featuredSpan={index === 0}
                  labels={{
                    liveBadge: projectsCopy.liveBadge,
                    syntheticBadge: projectsCopy.syntheticBadge,
                    previewSql: projectsCopy.previewSql,
                    hideSql: projectsCopy.hideSql,
                    readCaseStudy: projectsCopy.readCaseStudy,
                    openLiveAnalytics: projectsCopy.openLiveDashboard,
                    lineageLabel: projectsCopy.lineageLabel,
                  }}
                />
              ))}
            </div>

            <div className="flex justify-end">
              <Link
                href="/projects"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-[var(--ink)] bg-[var(--surface)] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--ink)] transition-colors hover:bg-[#FFE800] hover:text-[#061642] dark:border-[#38A7FF] dark:text-white dark:hover:bg-[#38A7FF]"
              >
                <span>{projectsCopy.viewAll}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}

        {/* Tab 2: Architecture Stack Map */}
        {activeTab === "stack" && (
          <div className="mt-8 rounded-3xl border-2 border-[var(--ink)] bg-[#289DF8] p-5 sm:p-8 dark:border-[#38A7FF]/45 dark:bg-[#0B2A6B]">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3 text-white">
              <div>
                <h3 className="font-display text-3xl font-black uppercase tracking-tight">
                  {stackCopy.heading}
                </h3>
                <p className="mt-1 max-w-2xl text-sm text-white/90">
                  {stackCopy.subtitle}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
              {STACK_MAP.map((layer, layerIndex) => (
                <article
                  key={layer.id}
                  className="flex min-w-0 flex-col justify-between gap-4 rounded-2xl border-2 border-[#061642] bg-white p-5 text-[#061642] shadow-[5px_5px_0_#061642] dark:border-[#38A7FF]/45 dark:bg-[#061642] dark:text-white"
                >
                  <div className="space-y-1.5 border-b border-[var(--border)] pb-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-7 items-center rounded-full bg-[#FFE800] px-2.5 font-mono text-xs font-bold text-[#061642]">
                        0{layerIndex + 1}
                      </span>
                      <h4 className="font-display text-xl font-bold uppercase tracking-tight text-[var(--primary)]">
                        {pickLocalized(layer.title, lang)}
                      </h4>
                    </div>
                    <p className="text-xs text-[var(--text-mute)]">
                      {pickLocalized(layer.subtitle, lang)}
                    </p>
                  </div>

                  <div className="flex flex-1 flex-col gap-3">
                    {layer.tools.map((tool) => (
                      <div
                        key={tool.name}
                        className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-3.5"
                      >
                        <p className="font-mono text-sm font-bold text-[var(--text)]">
                          {tool.name}
                        </p>
                        <p className="mt-1 text-xs text-[var(--text-mute)]">
                          {pickLocalized(tool.role, lang)}
                        </p>
                        <div className="mt-2.5 flex items-start gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-2 text-xs text-[var(--text)]">
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--ok)]"
                            aria-hidden="true"
                          />
                          <span>
                            <strong className="font-mono text-[11px] uppercase text-[var(--primary)]">
                              {stackCopy.proofPrefix}{" "}
                            </strong>
                            {pickLocalized(tool.proof, lang)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Live Telemetry Snapshot */}
        {activeTab === "telemetry" && (
          <div className="mt-8 rounded-3xl border-2 border-[var(--ink)] bg-[var(--surface)] p-6 shadow-[6px_6px_0_var(--ink)] sm:p-8 dark:border-[#38A7FF]/45 dark:shadow-[6px_6px_0_#289DF8]">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-2xl space-y-1.5">
                <h3 className="font-display text-3xl font-black uppercase tracking-tight text-[var(--text)]">
                  {showcase.telemetryPanel.title}
                </h3>
                <p className="text-sm text-[var(--text-mute)]">
                  {showcase.telemetryPanel.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <Link
                  href="/analytics"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#FFE800] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#061642] shadow-[3px_3px_0_#061642] transition-transform hover:-translate-y-0.5"
                >
                  <Activity className="h-4 w-4" aria-hidden="true" />
                  <span>{showcase.telemetryPanel.openAnalytics}</span>
                </Link>
                <a
                  href="/dbt-docs/index.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-4 py-2.5 text-xs font-semibold text-[var(--primary)] transition-colors hover:border-[var(--primary)]"
                >
                  <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
                  <span>{showcase.telemetryPanel.openDbtDocs}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-7 grid grid-cols-2 gap-4 lg:grid-cols-4">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
                <p className="font-mono text-xs uppercase text-[var(--text-mute)]">
                  {showcase.telemetryPanel.cleanEvents}
                </p>
                <p className="font-display mt-1 text-4xl font-black text-[var(--text)]">
                  {loaded ? cleanEvents.toLocaleString() : "..."}
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
                <p className="font-mono text-xs uppercase text-[var(--text-mute)]">
                  {showcase.telemetryPanel.sessions}
                </p>
                <p className="font-display mt-1 text-4xl font-black text-[var(--text)]">
                  {loaded ? totalSessions.toLocaleString() : "..."}
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
                <p className="font-mono text-xs uppercase text-[var(--text-mute)]">
                  {showcase.telemetryPanel.dqPassing}
                </p>
                <p className="font-display mt-1 text-4xl font-black text-[var(--ok)]">
                  {dqPass}/6
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
                <p className="font-mono text-xs uppercase text-[var(--text-mute)]">
                  {showcase.telemetryPanel.latencyLabel}
                </p>
                <p className="font-display mt-1 text-4xl font-black text-[var(--primary)]">
                  {p50Latency !== null && p50Latency !== undefined
                    ? `${p50Latency}ms`
                    : "0 PII"}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
