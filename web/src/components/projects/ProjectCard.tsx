"use client";

import { useId, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Code2,
  EyeOff,
  GitFork,
} from "lucide-react";
import { useI18n, pickLocalized } from "@/i18n/I18nProvider";
import { trackEvent } from "@/lib/tracker";
import type { ProjectCaseStudy } from "@/types/project";

interface ProjectCardProps {
  project: ProjectCaseStudy;
  pagePath: "/" | "/projects";
  source: string;
  featuredSpan?: boolean;
  labels: {
    liveBadge: string;
    syntheticBadge: string;
    previewSql: string;
    hideSql: string;
    readCaseStudy: string;
    openLiveAnalytics: string;
    lineageLabel: string;
  };
}

export function ProjectCard({
  project,
  pagePath,
  source,
  featuredSpan = false,
  labels,
}: ProjectCardProps) {
  const { lang } = useI18n();
  const [revealMode, setRevealMode] = useState<"auto" | "open" | "closed">(
    "auto",
  );
  const [isHovered, setIsHovered] = useState(false);
  const sqlRegionId = useId();

  const showSql =
    revealMode === "open" || (revealMode === "auto" && isHovered);

  const handleToggleSql = () => {
    setRevealMode((prev) => {
      if (prev === "open") return "closed";
      if (prev === "closed") return "open";
      return showSql ? "closed" : "open";
    });
  };

  const handleProjectClick = () => {
    void trackEvent({
      event_name: "project_click",
      page_path: pagePath,
      target_id: project.slug,
      metadata: { source },
    });
  };

  const isLive = project.status === "live";

  return (
    <article
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setRevealMode((prev) => (prev === "closed" ? "auto" : prev));
      }}
      className={`bento-card group flex min-w-0 flex-col justify-between gap-5 p-6 transition-colors hover:border-[var(--primary)] ${
        featuredSpan ? "lg:col-span-2" : ""
      }`}
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider ${
                isLive
                  ? "border-[var(--ok)]/40 bg-[var(--ok)]/10 text-[var(--ok)]"
                  : "border-[var(--border)] bg-[var(--surface-2)] text-[var(--primary)]"
              }`}
            >
              {isLive && (
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--ok)]" />
              )}
              {isLive ? labels.liveBadge : labels.syntheticBadge}
            </span>
            <span className="font-mono text-xs text-[var(--text-mute)]">
              {pickLocalized(project.category, lang)}
            </span>
          </div>

          <button
            type="button"
            onClick={handleToggleSql}
            aria-expanded={showSql}
            aria-controls={sqlRegionId}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-3.5 font-mono text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
          >
            {showSql ? (
              <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{showSql ? labels.hideSql : labels.previewSql}</span>
          </button>
        </div>

        <div className="space-y-2">
          <h3 className="text-xl font-bold leading-snug text-[var(--text)] sm:text-2xl">
            <Link
              href={`/projects/${project.slug}`}
              onClick={handleProjectClick}
              className="hover:text-[var(--primary)]"
            >
              {pickLocalized(project.title, lang)}
            </Link>
          </h3>
          <p className="font-mono text-xs text-[var(--primary)]">
            {pickLocalized(project.subtitle, lang)}
          </p>
        </div>

        {/* Swap / Reveal body: Summary + Metrics OR SQL + Lineage Preview */}
        <div
          id={sqlRegionId}
          className="min-w-0 rounded-xl border border-[var(--border)] bg-[var(--bg)]/60 p-4"
        >
          {showSql ? (
            <div className="min-w-0 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-2">
                <span className="font-mono text-xs font-semibold text-[var(--primary)]">
                  {project.sqlPreview.filename}
                </span>
                <span className="text-xs text-[var(--text-mute)]">
                  {pickLocalized(project.sqlPreview.title, lang)}
                </span>
              </div>

              <pre className="max-h-56 overflow-x-auto overflow-y-auto rounded-lg bg-[var(--surface)] p-3 font-mono text-xs leading-relaxed text-[var(--text)]">
                <code>{project.sqlPreview.code}</code>
              </pre>

              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[var(--text-mute)]">
                  <GitFork className="h-3 w-3" aria-hidden="true" />
                  {labels.lineageLabel}:
                </span>
                {project.lineageNodes.map((node, index) => (
                  <span
                    key={node.id}
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text)]"
                  >
                    <span className="rounded bg-[var(--surface-2)] px-2 py-0.5">
                      {node.label}
                    </span>
                    {index < project.lineageNodes.length - 1 && (
                      <span aria-hidden="true" className="text-[var(--text-mute)]">
                        →
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-sm leading-relaxed text-[var(--text-mute)]">
                {pickLocalized(project.tagline, lang)}
              </p>

              <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {project.metricsHighlight.map((metric) => (
                  <div
                    key={metric.label.en}
                    className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5"
                  >
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-mute)]">
                      {pickLocalized(metric.label, lang)}
                    </dt>
                    <dd className="mt-1 font-mono text-base font-bold text-[var(--text)]">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-mute)]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isLive && project.links.live && (
            <Link
              href={project.links.live}
              onClick={handleProjectClick}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-4 text-xs font-semibold text-[var(--ok)] transition-colors hover:border-[var(--ok)]"
            >
              <Activity className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{labels.openLiveAnalytics}</span>
            </Link>
          )}
          <Link
            href={`/projects/${project.slug}`}
            onClick={handleProjectClick}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[var(--surface-2)] px-4 text-xs font-semibold text-[var(--primary)] transition-colors hover:bg-[var(--primary)] hover:text-[var(--on-accent)]"
          >
            <span>{labels.readCaseStudy}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
