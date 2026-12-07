"use client";

import { useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { Activity, ArrowRight, FileDown } from "lucide-react";
import { useI18n, pickLocalized } from "@/i18n/I18nProvider";
import { homeCopy } from "@/i18n/home";
import { PROFILE } from "@/data/profile";
import { trackEvent } from "@/lib/tracker";

export function AboutSpreadSection() {
  const { lang } = useI18n();
  const copy = homeCopy[lang].aboutSpread;
  const heroCopy = homeCopy[lang].hero;
  const prefersReducedMotion = usePrefersReducedMotion();

  const [spotlight, setSpotlight] = useState<{
    active: boolean;
    x: number;
    y: number;
  }>({ active: false, x: 50, y: 45 });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ active: true, x, y });
  };

  const handleCv = () => {
    void trackEvent({
      event_name: "cv_download",
      page_path: "/",
      target_id: "cv-pdf",
      metadata: { source: "about_spread" },
    });
  };

  return (
    <section
      id="about"
      aria-labelledby="about-spread-heading"
      className="scroll-mt-20 border-b border-[var(--border)] bg-[var(--bg)] py-16 sm:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="mb-12 text-center">
          <p className="mono-label font-semibold text-[var(--primary)]">
            {copy.eyebrow}
          </p>
          <h2
            id="about-spread-heading"
            className="font-display mt-2 text-5xl font-black uppercase tracking-tight text-[var(--text)] sm:text-7xl"
          >
            {copy.heading}
          </h2>
        </div>

        {/* 3-Column Editorial Spread (Inspired by Ekawahyu About Me) */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_minmax(280px,360px)_1fr] lg:gap-10">
          {/* Left Column: Hi, I'm + Name + Primary Blue Pill */}
          <div className="space-y-5 text-center lg:text-left">
            <div className="space-y-1">
              <p className="font-display text-4xl font-bold tracking-tight text-[#289DF8] sm:text-5xl">
                {copy.hiIm}
              </p>
              <h3 className="font-display text-5xl font-black uppercase leading-[0.92] tracking-tight text-[var(--text)] sm:text-6xl">
                {copy.displayName}
              </h3>
            </div>

            <p className="inline-flex items-center rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-4 py-1.5 font-mono text-xs font-semibold text-[var(--text)]">
              {copy.roleTag}
            </p>

            <div className="pt-2">
              <a
                href={PROFILE.cvPath}
                download="Tran-Duc-Duy-CV.pdf"
                onClick={handleCv}
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#289DF8] px-6 py-3 text-sm font-bold text-white shadow-[4px_4px_0_var(--ink)] transition-transform hover:-translate-y-0.5 hover:bg-[#0F73D1]"
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                <span>{copy.downloadCv}</span>
              </a>
            </div>
          </div>

          {/* Center Column: Cutout Portrait + Interactive Analytics X-Ray Spotlight */}
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
            className="group relative mx-auto aspect-[4/5] w-full max-w-[340px] overflow-hidden rounded-[2rem] border-2 border-[var(--ink)] bg-[#F0F6FC] shadow-[8px_8px_0_var(--ink)] dark:border-[#38A7FF]/45 dark:bg-[#0B1F54] dark:shadow-[8px_8px_0_#289DF8]"
          >
            {/* Subtle base ring behind cutout */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <div className="h-56 w-56 rounded-full border border-dashed border-[#289DF8]/45" />
            </div>

            {/* Interactive Cursor-Following Blueprint X-Ray Layer behind silhouette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-200"
              style={{
                opacity: spotlight.active && !prefersReducedMotion ? 1 : 0,
                background: `radial-gradient(circle 130px at ${spotlight.x}% ${spotlight.y}%, rgba(40,157,248,0.28), rgba(255,232,0,0.16) 45%, transparent 72%)`,
              }}
            >
              <svg
                viewBox="0 0 340 425"
                className="h-full w-full"
                style={{
                  maskImage: `radial-gradient(circle 125px at ${spotlight.x}% ${spotlight.y}%, black 40%, transparent 100%)`,
                  WebkitMaskImage: `radial-gradient(circle 125px at ${spotlight.x}% ${spotlight.y}%, black 40%, transparent 100%)`,
                }}
              >
                <g
                  fill="none"
                  stroke="#0F73D1"
                  strokeWidth="1.2"
                  strokeOpacity="0.65"
                >
                  <circle cx="170" cy="210" r="120" strokeDasharray="6 4" />
                  <circle cx="170" cy="210" r="82" />
                  <line x1="20" y1="210" x2="320" y2="210" strokeDasharray="3 3" />
                  <line x1="170" y1="30" x2="170" y2="395" strokeDasharray="3 3" />
                </g>
                <text
                  x="24"
                  y="44"
                  fill="#061642"
                  fontSize="11"
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  MODEL: mart_agg_daily_kpi
                </text>
                <text
                  x="24"
                  y="395"
                  fill="#0F73D1"
                  fontSize="11"
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  STATUS: 33/33 DBT PASS · 0 PII
                </text>
              </svg>
            </div>

            <Image
              src="/images/portrait-about.png"
              alt="Tran Duc Duy upper body portrait"
              fill
              sizes="(max-width: 768px) 85vw, 340px"
              className="relative z-10 object-contain object-bottom drop-shadow-[0_14px_22px_rgba(6,22,66,0.22)] transition-transform duration-300 group-hover:scale-[1.02]"
            />

            <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 flex justify-center">
              <span className="rounded-full border border-[#061642]/20 bg-white/90 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#061642] backdrop-blur-sm dark:border-white/20 dark:bg-[#061642]/85 dark:text-white">
                {copy.xrayLabel}
              </span>
            </div>
          </div>

          {/* Right Column: Engineering Bio + Secondary Pill CTAs */}
          <div className="space-y-5 text-center lg:text-left">
            <p className="text-base leading-relaxed text-[var(--text)] sm:text-lg">
              {pickLocalized(PROFILE.bio, lang)}
            </p>
            <p className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-4 text-sm leading-relaxed text-[var(--text-mute)]">
              {heroCopy.plainSummary}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1 lg:justify-start">
              <Link
                href="/projects"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-[var(--ink)] bg-[var(--surface)] px-5 py-2.5 text-sm font-bold text-[var(--ink)] transition-colors hover:bg-[#FFE800] hover:text-[#061642] dark:border-[#38A7FF] dark:text-white dark:hover:bg-[#38A7FF]"
              >
                <span>{copy.viewProjects}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/analytics"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-5 py-2.5 text-sm font-semibold text-[var(--primary)] transition-colors hover:border-[var(--primary)]"
              >
                <Activity className="h-4 w-4 text-[var(--ok)]" aria-hidden="true" />
                <span>{copy.viewAnalytics}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
