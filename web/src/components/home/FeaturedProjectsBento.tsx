"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import { homeCopy } from "@/i18n/home";
import { PROJECTS } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";

export function FeaturedProjectsBento() {
  const { lang } = useI18n();
  const copy = homeCopy[lang].featuredProjects;

  const featured = PROJECTS.filter((p) => p.featured).sort(
    (a, b) => a.order - b.order,
  );

  return (
    <section
      aria-labelledby="featured-projects-heading"
      className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6"
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl space-y-1.5">
          <p className="mono-label text-[var(--primary)]">{copy.eyebrow}</p>
          <h2
            id="featured-projects-heading"
            className="text-2xl font-bold text-[var(--text)] sm:text-4xl"
          >
            {copy.heading}
          </h2>
          <p className="text-sm text-[var(--text-mute)] sm:text-base">
            {copy.subtitle}
          </p>
        </div>

        <Link
          href="/projects"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 font-mono text-xs font-semibold text-[var(--primary)] transition-colors hover:border-[var(--primary)] hover:bg-[var(--surface-2)]"
        >
          <span>{copy.viewAll}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {featured.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            pagePath="/"
            source="home_bento"
            featuredSpan={index === 0}
            labels={{
              liveBadge: copy.liveBadge,
              syntheticBadge: copy.syntheticBadge,
              previewSql: copy.previewSql,
              hideSql: copy.hideSql,
              readCaseStudy: copy.readCaseStudy,
              openLiveAnalytics: copy.openLiveDashboard,
              lineageLabel: copy.lineageLabel,
            }}
          />
        ))}
      </div>
    </section>
  );
}
