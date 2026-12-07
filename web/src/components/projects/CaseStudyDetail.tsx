"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Database,
  ExternalLink,
  GitFork,
  Lightbulb,
  MessageSquareText,
  ShieldCheck,
} from "lucide-react";
import { useI18n, pickLocalized } from "@/i18n/I18nProvider";
import { projectsCopy } from "@/i18n/projects";
import { PROJECTS } from "@/data/projects";
import { trackEvent } from "@/lib/tracker";
import type { LineageNode, ProjectCaseStudy } from "@/types/project";

interface CaseStudyDetailProps {
  project: ProjectCaseStudy;
}

const LAYER_STYLES: Record<LineageNode["layer"], string> = {
  source: "border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)]",
  raw: "border-[var(--primary)]/40 bg-[var(--surface-2)] text-[var(--primary)]",
  stg: "border-[var(--chart-3)]/40 bg-[var(--surface-2)] text-[var(--chart-3)]",
  mart: "border-[var(--ok)]/40 bg-[var(--ok)]/10 text-[var(--ok)]",
  serve: "border-[var(--primary)] bg-[var(--surface)] text-[var(--primary)]",
};

export function CaseStudyDetail({ project }: CaseStudyDetailProps) {
  const { lang } = useI18n();
  const copy = projectsCopy[lang].detail;
  const [copiedSql, setCopiedSql] = useState(false);

  const sorted = [...PROJECTS].sort((a, b) => a.order - b.order);
  const currentIdx = sorted.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIdx > 0 ? sorted[currentIdx - 1] : null;
  const nextProject =
    currentIdx >= 0 && currentIdx < sorted.length - 1
      ? sorted[currentIdx + 1]
      : null;

  const isLive = project.status === "live";
  const pagePath = `/projects/${project.slug}`;

  const handleCopySql = async () => {
    try {
      await navigator.clipboard.writeText(project.sqlPreview.code);
      setCopiedSql(true);
      window.setTimeout(() => setCopiedSql(false), 1800);
    } catch {
      // Ignore clipboard failures in restricted browser environments
    }
  };

  const handleOutboundRepo = () => {
    void trackEvent({
      event_name: "outbound_click",
      page_path: pagePath,
      target_id: "github",
      metadata: { source: "case_study_header", slug: project.slug },
    });
  };

  const handleProjectNav = (targetSlug: string) => {
    void trackEvent({
      event_name: "project_click",
      page_path: pagePath,
      target_id: targetSlug,
      metadata: { source: "case_study_pagination" },
    });
  };

  const tocSections = [
    { id: "sec-01", ...copy.sections.context },
    { id: "sec-02", ...copy.sections.impact },
    { id: "sec-03", ...copy.sections.modelLineage },
    { id: "sec-04", ...copy.sections.decisions },
    { id: "sec-05", ...copy.sections.quality },
    { id: "sec-06", ...copy.sections.results },
    { id: "sec-07", ...copy.sections.plainEnglish },
  ];

  return (
    <article className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      {/* Top Breadcrumb */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/projects"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 font-mono text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{copy.backToProjects}</span>
        </Link>

        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider ${
            isLive
              ? "border-[var(--ok)]/40 bg-[var(--ok)]/10 text-[var(--ok)]"
              : "border-[var(--border)] bg-[var(--surface-2)] text-[var(--primary)]"
          }`}
        >
          {isLive && (
            <span className="h-2 w-2 rounded-full bg-[var(--ok)]" />
          )}
          {isLive ? copy.liveBadge : copy.syntheticBadge}
        </span>
      </div>

      {/* Hero Header */}
      <header className="bento-card space-y-5 p-6 sm:p-8">
        <p className="mono-label text-[var(--primary)]">
          {pickLocalized(project.category, lang)}
        </p>

        <h1 className="font-display text-3xl font-black uppercase leading-tight tracking-tight text-[var(--text)] sm:text-5xl">
          {pickLocalized(project.title, lang)}
        </h1>

        <p className="font-mono text-xs leading-relaxed text-[var(--primary)] sm:text-sm">
          {pickLocalized(project.subtitle, lang)}
        </p>

        <p className="text-base leading-relaxed text-[var(--text-mute)]">
          {pickLocalized(project.tagline, lang)}
        </p>

        {!isLive && (
          <div className="flex items-start gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-3.5 text-xs leading-relaxed text-[var(--text-mute)] sm:text-sm">
            <ShieldCheck
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]"
              aria-hidden="true"
            />
            <span>{copy.syntheticBanner}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-4">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-3 py-1 font-mono text-xs text-[var(--text)]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {isLive && project.links.live && (
              <Link
                href={project.links.live}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--accent)] px-5 text-xs font-bold text-[var(--on-accent)] transition-transform hover:-translate-y-0.5"
              >
                <Activity className="h-4 w-4" aria-hidden="true" />
                <span>{copy.openLiveAnalytics}</span>
              </Link>
            )}
            {project.links.repo && (
              <a
                href={project.links.repo}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleOutboundRepo}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--primary)] bg-[var(--surface)] px-4 text-xs font-semibold text-[var(--primary)] transition-colors hover:bg-[var(--surface-2)]"
              >
                <span>{copy.openGithubRepo}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Section Quick Anchor Bar */}
      <nav
        aria-label={copy.tocLabel}
        className="mt-6 flex flex-wrap gap-2"
      >
        {tocSections.map((sec) => (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 font-mono text-xs text-[var(--text-mute)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
          >
            <span className="font-bold text-[var(--primary)]">{sec.num}</span>
            <span>{sec.title}</span>
          </a>
        ))}
      </nav>

      {/* 7-Part Fixed Case Study Body */}
      <div className="mt-8 space-y-8">
        {/* 01. Context & Problem */}
        <section
          id="sec-01"
          aria-labelledby="h-sec-01"
          className="bento-card scroll-mt-24 space-y-3 p-6 sm:p-8"
        >
          <p className="mono-label text-[var(--primary)]">
            {copy.sections.context.num} {"//"} {copy.sections.context.title}
          </p>
          <h2
            id="h-sec-01"
            className="text-xl font-bold text-[var(--text)] sm:text-2xl"
          >
            {copy.sections.context.title}
          </h2>
          <p className="text-base leading-relaxed text-[var(--text-mute)]">
            {pickLocalized(project.caseStudy.contextProblem, lang)}
          </p>
        </section>

        {/* 02. Impact */}
        <section
          id="sec-02"
          aria-labelledby="h-sec-02"
          className="bento-card scroll-mt-24 space-y-5 p-6 sm:p-8"
        >
          <div className="space-y-2">
            <p className="mono-label text-[var(--primary)]">
              {copy.sections.impact.num} {"//"} {copy.sections.impact.title}
            </p>
            <h2
              id="h-sec-02"
              className="text-xl font-bold text-[var(--text)] sm:text-2xl"
            >
              {copy.sections.impact.title}
            </h2>
            <p className="text-base leading-relaxed text-[var(--text-mute)]">
              {pickLocalized(project.caseStudy.impact.summary, lang)}
            </p>
          </div>

          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {project.caseStudy.impact.metrics.map((metric) => (
              <div
                key={metric.label.en}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-4"
              >
                <dt className="font-mono text-xs uppercase tracking-wider text-[var(--text-mute)]">
                  {pickLocalized(metric.label, lang)}
                </dt>
                <dd className="mt-2 font-mono text-2xl font-bold text-[var(--text)]">
                  {metric.value}
                </dd>
                {metric.delta && (
                  <p className="mt-1 font-mono text-xs text-[var(--ok)]">
                    {metric.delta}
                  </p>
                )}
              </div>
            ))}
          </dl>
        </section>

        {/* 03. Data Model & Lineage */}
        <section
          id="sec-03"
          aria-labelledby="h-sec-03"
          className="bento-card scroll-mt-24 space-y-6 p-6 sm:p-8"
        >
          <div className="space-y-2">
            <p className="mono-label text-[var(--primary)]">
              {copy.sections.modelLineage.num} {"//"}{" "}
              {copy.sections.modelLineage.title}
            </p>
            <h2
              id="h-sec-03"
              className="text-xl font-bold text-[var(--text)] sm:text-2xl"
            >
              {copy.sections.modelLineage.title}
            </h2>
            <p className="text-base leading-relaxed text-[var(--text-mute)]">
              {pickLocalized(
                project.caseStudy.dataModelLineage.description,
                lang,
              )}
            </p>
          </div>

          {/* Lineage Diagram */}
          <div className="space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--bg)]/60 p-4 sm:p-5">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-mute)]">
              <GitFork className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
              <span>{copy.lineageDiagramLabel}</span>
            </div>

            <div className="flex flex-col gap-2 md:flex-row md:flex-wrap md:items-center">
              {project.lineageNodes.map((node, idx) => (
                <div
                  key={node.id}
                  className="flex flex-col gap-2 md:flex-row md:items-center"
                >
                  <div
                    className={`rounded-xl border px-3.5 py-2.5 ${LAYER_STYLES[node.layer]}`}
                  >
                    <p className="font-mono text-[10px] uppercase tracking-wider opacity-80">
                      {node.layer}
                    </p>
                    <p className="font-mono text-xs font-semibold">
                      {node.label}
                    </p>
                  </div>
                  {idx < project.lineageNodes.length - 1 && (
                    <ArrowRight
                      className="hidden h-4 w-4 shrink-0 text-[var(--text-mute)] md:block"
                      aria-hidden="true"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Model Grain & Keys Table */}
          <div className="overflow-x-auto rounded-2xl border border-[var(--border)]">
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead className="bg-[var(--surface-2)] font-mono text-xs uppercase tracking-wider text-[var(--text-mute)]">
                <tr>
                  <th className="px-4 py-3">{copy.tableHeaders.table}</th>
                  <th className="px-4 py-3">{copy.tableHeaders.layer}</th>
                  <th className="px-4 py-3">{copy.tableHeaders.grain}</th>
                  <th className="px-4 py-3">{copy.tableHeaders.keys}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {project.caseStudy.dataModelLineage.tables.map((tbl) => (
                  <tr key={tbl.name} className="bg-[var(--surface)]">
                    <td className="px-4 py-3 font-mono text-xs font-semibold text-[var(--text)]">
                      {tbl.name}
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-0.5 font-mono text-[11px] uppercase text-[var(--primary)]">
                        {tbl.layer}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-[var(--text-mute)] sm:text-sm">
                      {pickLocalized(tbl.grain, lang)}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-[var(--text-mute)]">
                      {tbl.keys}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* SQL Blueprint */}
          <div className="min-w-0 space-y-2 rounded-2xl border border-[var(--border)] bg-[var(--bg)]/70 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Database
                  className="h-4 w-4 text-[var(--primary)]"
                  aria-hidden="true"
                />
                <span className="font-mono text-xs font-semibold text-[var(--primary)]">
                  {project.sqlPreview.filename}
                </span>
                <span className="hidden text-xs text-[var(--text-mute)] sm:inline">
                  — {pickLocalized(project.sqlPreview.title, lang)}
                </span>
              </div>

              <button
                type="button"
                onClick={handleCopySql}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 font-mono text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
              >
                {copiedSql ? (
                  <Check className="h-3.5 w-3.5 text-[var(--ok)]" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{copiedSql ? copy.copiedSql : copy.copySql}</span>
              </button>
            </div>

            <pre className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--code-bg)] p-4 font-mono text-xs leading-relaxed text-[var(--code-text)]">
              <code>{project.sqlPreview.code}</code>
            </pre>
          </div>
        </section>

        {/* 04. Design Decisions & Trade-offs */}
        <section
          id="sec-04"
          aria-labelledby="h-sec-04"
          className="bento-card scroll-mt-24 space-y-5 p-6 sm:p-8"
        >
          <div className="space-y-1">
            <p className="mono-label text-[var(--primary)]">
              {copy.sections.decisions.num} {"//"} {copy.sections.decisions.title}
            </p>
            <h2
              id="h-sec-04"
              className="text-xl font-bold text-[var(--text)] sm:text-2xl"
            >
              {copy.sections.decisions.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {project.caseStudy.designDecisions.map((item) => (
              <article
                key={item.decision.en}
                className="space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)]/70 p-5"
              >
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--primary)]">
                    {copy.decisionLabels.decision}
                  </p>
                  <h3 className="mt-1 text-base font-bold text-[var(--text)]">
                    {pickLocalized(item.decision, lang)}
                  </h3>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--ok)]">
                    {copy.decisionLabels.rationale}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--text-mute)]">
                    {pickLocalized(item.rationale, lang)}
                  </p>
                </div>
                <div className="border-t border-[var(--border)] pt-2.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-mute)]">
                    {copy.decisionLabels.tradeoff}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--text-mute)]">
                    {pickLocalized(item.tradeoff, lang)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 05. Data Quality & Tests */}
        <section
          id="sec-05"
          aria-labelledby="h-sec-05"
          className="bento-card scroll-mt-24 space-y-5 p-6 sm:p-8"
        >
          <div className="space-y-1">
            <p className="mono-label text-[var(--primary)]">
              {copy.sections.quality.num} {"//"} {copy.sections.quality.title}
            </p>
            <h2
              id="h-sec-05"
              className="text-xl font-bold text-[var(--text)] sm:text-2xl"
            >
              {copy.sections.quality.title}
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[var(--border)]">
            <table className="w-full min-w-[520px] border-collapse text-left text-sm">
              <thead className="bg-[var(--surface-2)] font-mono text-xs uppercase tracking-wider text-[var(--text-mute)]">
                <tr>
                  <th className="px-4 py-3">{copy.qualityHeaders.check}</th>
                  <th className="px-4 py-3">{copy.qualityHeaders.rule}</th>
                  <th className="px-4 py-3">{copy.qualityHeaders.status}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {project.caseStudy.dataQualityTests.map((dq) => (
                  <tr key={dq.check} className="bg-[var(--surface)]">
                    <td className="px-4 py-3 font-mono text-xs font-semibold text-[var(--text)]">
                      {dq.check}
                    </td>
                    <td className="px-4 py-3 text-xs leading-relaxed text-[var(--text-mute)] sm:text-sm">
                      {pickLocalized(dq.rule, lang)}
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--ok)]/40 bg-[var(--ok)]/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-[var(--ok)]">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{dq.status}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 06. Results & Lessons Learned */}
        <section
          id="sec-06"
          aria-labelledby="h-sec-06"
          className="bento-card scroll-mt-24 space-y-5 p-6 sm:p-8"
        >
          <div className="space-y-2">
            <p className="mono-label text-[var(--primary)]">
              {copy.sections.results.num} {"//"} {copy.sections.results.title}
            </p>
            <h2
              id="h-sec-06"
              className="text-xl font-bold text-[var(--text)] sm:text-2xl"
            >
              {copy.sections.results.title}
            </h2>
            <p className="text-base leading-relaxed text-[var(--text)]">
              {pickLocalized(project.caseStudy.resultsLessons.results, lang)}
            </p>
          </div>

          <div className="space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)]/65 p-5">
            <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
              <Lightbulb className="h-4 w-4" aria-hidden="true" />
              <span>{copy.lessonsTitle}</span>
            </p>
            <ul className="space-y-2.5">
              {project.caseStudy.resultsLessons.lessons.map((lesson) => (
                <li
                  key={lesson.en}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-mute)]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ok)]"
                    aria-hidden="true"
                  />
                  <span>{pickLocalized(lesson, lang)}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 07. Plain-English Summary / Giải thích cho người không chuyên */}
        <section
          id="sec-07"
          aria-labelledby="h-sec-07"
          className="scroll-mt-24 rounded-2xl border-2 border-[var(--primary)]/50 bg-[var(--surface)] p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-3 py-1 font-mono text-xs font-bold text-[var(--on-accent)]">
              <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
              {copy.sections.plainEnglish.num}
            </span>
            <h2
              id="h-sec-07"
              className="text-xl font-bold text-[var(--text)] sm:text-2xl"
            >
              {copy.sections.plainEnglish.title}
            </h2>
          </div>

          <p className="mt-4 text-base leading-relaxed text-[var(--text)] sm:text-lg">
            {pickLocalized(project.caseStudy.plainEnglishSummary, lang)}
          </p>
        </section>
      </div>

      {/* Bottom Case Study Navigation */}
      <nav
        aria-label={copy.paginationAriaLabel}
        className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2"
      >
        {prevProject ? (
          <Link
            href={`/projects/${prevProject.slug}`}
            onClick={() => handleProjectNav(prevProject.slug)}
            className="bento-card flex min-h-11 items-center gap-3 p-4 transition-colors hover:border-[var(--primary)]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden="true" />
            <div className="min-w-0">
              <p className="font-mono text-[11px] uppercase text-[var(--text-mute)]">
                {copy.prevProject}
              </p>
              <p className="truncate text-sm font-semibold text-[var(--text)]">
                {pickLocalized(prevProject.title, lang)}
              </p>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {nextProject && (
          <Link
            href={`/projects/${nextProject.slug}`}
            onClick={() => handleProjectNav(nextProject.slug)}
            className="bento-card flex min-h-11 items-center justify-between gap-3 p-4 text-right transition-colors hover:border-[var(--primary)]"
          >
            <div className="min-w-0 flex-1">
              <p className="font-mono text-[11px] uppercase text-[var(--text-mute)]">
                {copy.nextProject}
              </p>
              <p className="truncate text-sm font-semibold text-[var(--text)]">
                {pickLocalized(nextProject.title, lang)}
              </p>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden="true" />
          </Link>
        )}
      </nav>
    </article>
  );
}
