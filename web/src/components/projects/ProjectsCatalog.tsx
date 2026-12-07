"use client";

import { useState } from "react";
import { ShieldCheck } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { useI18n } from "@/i18n/I18nProvider";
import { projectsCopy } from "@/i18n/projects";
import { PROJECTS } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";

type ProjectFilter = "all" | "live" | "synthetic";

export function ProjectsCatalog() {
  const { lang } = useI18n();
  const copy = projectsCopy[lang].catalog;
  const [filter, setFilter] = useState<ProjectFilter>("all");

  const sorted = [...PROJECTS].sort((a, b) => a.order - b.order);
  const filtered =
    filter === "all"
      ? sorted
      : sorted.filter((project) => project.status === filter);

  const counts = {
    all: sorted.length,
    live: sorted.filter((p) => p.status === "live").length,
    synthetic: sorted.filter((p) => p.status === "synthetic").length,
  };

  const filterButtons: Array<{ key: ProjectFilter; label: string }> = [
    { key: "all", label: `${copy.filters.all} (${counts.all})` },
    { key: "live", label: `${copy.filters.live} (${counts.live})` },
    { key: "synthetic", label: `${copy.filters.synthetic} (${counts.synthetic})` },
  ];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <header className="max-w-3xl space-y-4">
        <p className="mono-label text-[var(--primary)]">{copy.eyebrow}</p>
        <h1 className="font-display text-4xl font-black uppercase tracking-tight text-[var(--text)] sm:text-6xl">
          {copy.heading}
        </h1>
        <p className="text-base leading-relaxed text-[var(--text-mute)]">
          {copy.subtitle}
        </p>

        <div className="flex items-start gap-2.5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 text-xs leading-relaxed text-[var(--text-mute)] sm:text-sm">
          <ShieldCheck
            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ok)]"
            aria-hidden="true"
          />
          <span>{copy.syntheticNotice}</span>
        </div>
      </header>

      {/* Filter Controls */}
      <div
        role="group"
        aria-label={copy.filterGroupAriaLabel}
        className="mt-8 flex flex-wrap gap-2"
      >
        {filterButtons.map((btn) => {
          const active = filter === btn.key;
          return (
            <button
              key={btn.key}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(btn.key)}
              className={`inline-flex min-h-11 items-center rounded-full border px-4 font-mono text-xs font-semibold transition-colors ${
                active
                  ? "border-[#061642] bg-[#289DF8] text-white shadow-sm"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-mute)] hover:border-[var(--primary)] hover:text-[var(--text)]"
              }`}
            >
              {btn.label}
            </button>
          );
        })}
      </div>

      {/* Cards Grid */}
      <section className="mt-6 grid grid-cols-1 gap-6">
        {filtered.map((project, index) => {
          const card = (
            <ProjectCard
              project={project}
              pagePath="/projects"
              source="projects_catalog"
              labels={{
                liveBadge: copy.liveBadge,
                syntheticBadge: copy.syntheticBadge,
                previewSql: copy.previewSql,
                hideSql: copy.hideSql,
                readCaseStudy: copy.readCaseStudy,
                openLiveAnalytics: copy.openLiveAnalytics,
                lineageLabel: copy.lineageLabel,
              }}
            />
          );
          if (index === 0) {
            return <div key={project.slug}>{card}</div>;
          }
          return (
            <ScrollReveal key={project.slug} delay={index * 0.08}>
              {card}
            </ScrollReveal>
          );
        })}
      </section>
    </div>
  );
}
