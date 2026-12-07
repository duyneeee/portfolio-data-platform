"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { Activity, ArrowUpRight, FolderKanban, ShieldCheck } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import { homeCopy } from "@/i18n/home";
import type { AnalyticsResponse } from "@/types/telemetry";

interface InteractiveFoldersSectionProps {
  analytics: AnalyticsResponse | null;
  loaded: boolean;
}

interface FolderItem {
  id: string;
  count: string;
  title: string;
  caption: string;
  previews: [string, string, string];
  href: string;
  external?: boolean;
  accent: string;
  icon: typeof FolderKanban;
}

function FolderCard({ item }: { item: FolderItem }) {
  const [hovered, setHovered] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();
  const Icon = item.icon;

  // Slightly peek out at rest so touch users still enjoy layered cards; fan wide on hover
  const cardTransforms = [
    hovered && !prefersReducedMotion
      ? { x: -38, y: -42, rotate: -10, scale: 1 }
      : { x: -16, y: -20, rotate: -5, scale: 0.96 },
    hovered && !prefersReducedMotion
      ? { x: 0, y: -52, rotate: 0, scale: 1.03 }
      : { x: 0, y: -26, rotate: 0, scale: 0.98 },
    hovered && !prefersReducedMotion
      ? { x: 38, y: -40, rotate: 10, scale: 1 }
      : { x: 16, y: -20, rotate: 5, scale: 0.96 },
  ];

  const innerContent = (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative flex flex-col pt-12"
    >
      {/* Back Folder Shell + Tab */}
      <div className="relative">
        {/* Top-left folder tab */}
        <div className="h-5 w-28 rounded-t-xl border-2 border-b-0 border-white/25 bg-[#0C215A]" />

        {/* Folder Interior + Fanning Preview Cards */}
        <div className="relative h-44 rounded-b-2xl rounded-tr-2xl border-2 border-white/25 bg-[#0C215A] p-4 shadow-xl">
          {/* Fanning Mini Cards emerging from inside folder */}
          <div className="pointer-events-none absolute inset-x-4 top-2 flex justify-center">
            {item.previews.map((label, idx) => (
              <motion.div
                key={label}
                initial={false}
                animate={cardTransforms[idx]}
                transition={{ type: "spring", stiffness: 280, damping: 22 }}
                className="absolute flex h-24 w-32 flex-col justify-between rounded-xl border-2 border-[#061642] bg-white p-2.5 text-[#061642] shadow-md"
                style={{ zIndex: idx === 1 ? 3 : 2 }}
              >
                <span
                  className="h-1.5 w-8 rounded-full"
                  style={{ backgroundColor: item.accent }}
                />
                <p className="font-mono text-[10px] font-bold leading-tight text-[#061642]">
                  {label}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Front Pocket Flap overlapping cards */}
          <div className="absolute inset-x-0 bottom-0 z-10 flex h-24 flex-col justify-between rounded-b-[14px] rounded-t-xl border-t-2 border-white/20 bg-gradient-to-br from-[#132E78] to-[#081A4B] p-4 transition-colors group-hover:from-[#173891] group-hover:to-[#0C215A]">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-baseline gap-2.5">
                <span
                  className="font-display text-4xl font-black leading-none"
                  style={{ color: item.accent }}
                >
                  {item.count}
                </span>
                <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-white">
                  {item.title}
                </h3>
              </div>

              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-colors group-hover:bg-[#FFE800] group-hover:text-[#061642]">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <p className="truncate text-xs text-slate-300">{item.caption}</p>
              <Icon className="h-4 w-4 shrink-0 text-[#7CC4FF]" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className="block rounded-2xl focus-visible:outline-none"
      >
        {innerContent}
      </a>
    );
  }

  return (
    <Link href={item.href} className="block rounded-2xl focus-visible:outline-none">
      {innerContent}
    </Link>
  );
}

export function InteractiveFoldersSection({
  analytics,
  loaded,
}: InteractiveFoldersSectionProps) {
  const { lang } = useI18n();
  const copy = homeCopy[lang].folders;

  const cleanEvents = analytics?.summary?.total_clean_events;
  const eventCountLabel =
    loaded && typeof cleanEvents === "number"
      ? cleanEvents.toLocaleString()
      : "15+";

  const items: FolderItem[] = [
    {
      id: "case-studies",
      count: copy.items.caseStudies.count,
      title: copy.items.caseStudies.title,
      caption: copy.items.caseStudies.caption,
      previews: copy.items.caseStudies.previews,
      href: "/projects",
      accent: "#289DF8",
      icon: FolderKanban,
    },
    {
      id: "dbt-tests",
      count: copy.items.dbtModels.count,
      title: copy.items.dbtModels.title,
      caption: copy.items.dbtModels.caption,
      previews: copy.items.dbtModels.previews,
      href: "/dbt-docs/index.html",
      external: true,
      accent: "#FFE800",
      icon: ShieldCheck,
    },
    {
      id: "live-telemetry",
      count: eventCountLabel,
      title: copy.items.liveTelemetry.title,
      caption: !loaded
        ? copy.items.liveTelemetry.captionLoading
        : analytics?.cached
          ? copy.items.liveTelemetry.captionCached
          : copy.items.liveTelemetry.captionLive,
      previews: copy.items.liveTelemetry.previews,
      href: "/analytics",
      accent: "#34D399",
      icon: Activity,
    },
  ];

  return (
    <section
      aria-labelledby="folders-heading"
      className="bg-[#061642] py-16 text-white sm:py-20"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl space-y-1.5">
            <p className="mono-label font-semibold text-[#FFE800]">
              {copy.eyebrow}
            </p>
            <h2
              id="folders-heading"
              className="font-display text-3xl font-black uppercase tracking-tight text-white sm:text-5xl"
            >
              {copy.heading}
            </h2>
            <p className="text-sm text-slate-300 sm:text-base">
              {copy.subtitle}
            </p>
          </div>

          <span className="rounded-full border border-white/20 bg-white/8 px-3.5 py-1.5 font-mono text-xs text-[#7CC4FF]">
            {copy.hoverHint}
          </span>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {items.map((item) => (
            <FolderCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
