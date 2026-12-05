"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Database,
  FileDown,
  GitBranch,
  Layers,
} from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import { homeCopy } from "@/i18n/home";
import { PROFILE } from "@/data/profile";
import { trackEvent } from "@/lib/tracker";
import type { AnalyticsResponse } from "@/types/telemetry";

interface HeroSectionProps {
  analytics: AnalyticsResponse | null;
  loaded: boolean;
}

export function HeroSection({ analytics, loaded }: HeroSectionProps) {
  const { lang } = useI18n();
  const copy = homeCopy[lang].hero;
  const prefersReducedMotion = useReducedMotion();

  const handleCvDownload = () => {
    void trackEvent({
      event_name: "cv_download",
      page_path: "/",
      target_id: "cv-pdf",
      metadata: { source: "hero" },
    });
  };

  const formatElapsed = (sec: number | null | undefined): string => {
    if (sec === null || sec === undefined) return copy.readyLabel;
    if (sec < 5) return copy.justNow;
    if (sec < 60) return `${sec}${copy.secondsAgo}`;
    const mins = Math.floor(sec / 60);
    if (mins < 60) return `${mins}${copy.minutesAgo}`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}${copy.hoursAgo}`;
    return `${Math.floor(hours / 24)}${copy.daysAgo}`;
  };

  const healthy = analytics ? analytics.status === "healthy" : true;
  const cached = analytics ? analytics.cached : false;
  const lastSec = analytics?.summary?.seconds_since_last_event ?? null;

  return (
    <section className="mx-auto w-full max-w-6xl px-4 pb-8 pt-10 sm:px-6 sm:pt-14 lg:pt-16">
      <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 space-y-6 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-3">
            <span className="mono-label inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-[var(--primary)]">
              {copy.eyebrow}
            </span>

            <Link
              href="/analytics"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-3.5 py-1.5 font-mono text-xs text-[var(--text-mute)] transition-colors hover:border-[var(--primary)] hover:text-[var(--text)]"
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{
                  backgroundColor: !loaded
                    ? "var(--primary)"
                    : healthy && !cached
                      ? "var(--ok)"
                      : "var(--accent)",
                }}
              />
              <span>
                {!loaded
                  ? copy.pipelineChecking
                  : healthy && !cached
                    ? copy.pipelineHealthy
                    : copy.pipelineCached}
              </span>
              {loaded && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>
                    {copy.lastEventLabel} {formatElapsed(lastSec)}
                  </span>
                </>
              )}
            </Link>
          </div>

          <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-[var(--text)] sm:text-6xl lg:text-[4.25rem]">
            <span>{copy.roleBefore}</span>{" "}
            <span className="relative inline-block px-2 py-0.5">
              <motion.span
                aria-hidden="true"
                initial={
                  prefersReducedMotion
                    ? { scaleX: 1 }
                    : { scaleX: 0 }
                }
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                style={{ originX: 0 }}
                className="absolute inset-0 -z-0 rounded-md bg-[var(--accent)]"
              />
              <span className="font-editorial relative z-10 font-normal text-[var(--on-accent)]">
                {copy.roleHighlight}
              </span>
            </span>{" "}
            <span>{copy.roleAfter}</span>
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-[var(--text-mute)] sm:text-lg">
            {copy.intro}
          </p>

          <p className="max-w-2xl rounded-xl border border-[var(--border)] bg-[var(--surface)]/70 px-4 py-2.5 text-sm leading-relaxed text-[var(--text)]">
            {copy.plainSummary}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/analytics"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-bold text-[var(--on-accent)] shadow-sm transition-transform hover:-translate-y-0.5"
            >
              <Activity className="h-4 w-4" aria-hidden="true" />
              <span>{copy.primaryCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <a
              href={PROFILE.cvPath}
              download="Tran-Duc-Duy-CV.pdf"
              onClick={handleCvDownload}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--primary)] bg-[var(--surface)] px-6 py-3 text-sm font-semibold text-[var(--primary)] transition-colors hover:bg-[var(--surface-2)]"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              <span>{copy.secondaryCta}</span>
            </a>
          </div>
        </div>

        {/* Architectural blueprint card */}
        <aside className="bento-card min-w-0 p-5 sm:p-6 lg:col-span-5">
          <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
            <span className="mono-label text-[var(--primary)]">
              {copy.blueprintCaption}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface-2)] px-2.5 py-1 font-mono text-[11px] font-semibold text-[var(--ok)]">
              <span className="h-2 w-2 rounded-full bg-[var(--ok)]" />
              LIVE
            </span>
          </div>

          <div className="mt-4 space-y-3">
            <div className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-2)]/70 p-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--surface)] text-[var(--primary)]">
                <GitBranch className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-xs font-semibold text-[var(--text)]">
                  01 // INGEST CONTRACT
                </p>
                <p className="truncate font-mono text-xs text-[var(--text-mute)]">
                  {copy.blueprintSteps[0]}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-2)]/70 p-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--surface)] text-[var(--primary)]">
                <Layers className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-xs font-semibold text-[var(--text)]">
                  02 // MEDALLION SQL
                </p>
                <p className="truncate font-mono text-xs text-[var(--text-mute)]">
                  {copy.blueprintSteps[1]}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-2)]/70 p-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--surface)] text-[var(--ok)]">
                <Database className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-xs font-semibold text-[var(--text)]">
                  03 // SERVE & OBSERVE
                </p>
                <p className="truncate font-mono text-xs text-[var(--text-mute)]">
                  {copy.blueprintSteps[2]}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3 font-mono text-xs text-[var(--text-mute)]">
            <span>Supabase Postgres 17 · RLS</span>
            <Link
              href="/projects/portfolio-e2e-data-platform"
              className="inline-flex min-h-11 items-center gap-1 font-semibold text-[var(--primary)] hover:underline"
            >
              <span>{copy.architectureSpecs}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
