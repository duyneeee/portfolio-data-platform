"use client";

import { useRef, type PointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { ArrowUpRight, FileDown, Terminal } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import { homeCopy } from "@/i18n/home";
import { PROFILE } from "@/data/profile";
import { trackEvent } from "@/lib/tracker";
import type { AnalyticsResponse } from "@/types/telemetry";

interface HeroSectionProps {
  analytics: AnalyticsResponse | null;
  loaded: boolean;
  onReplayIntro?: () => void;
}

export function HeroSection({
  analytics,
  loaded,
  onReplayIntro,
}: HeroSectionProps) {
  const { lang } = useI18n();
  const copy = homeCopy[lang].hero;
  const prefersReducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 72]);
  const portraitScrollY = useTransform(scrollYProgress, [0, 1], [0, 32]);

  // Kinetic mouse tracking for 3D orbital stage (pointerType mouse only, zero re-renders)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 22, mass: 0.5 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 22, mass: 0.5 });

  const stageRotateY = useTransform(smoothX, [-1, 1], [-5.5, 5.5]);
  const stageRotateX = useTransform(smoothY, [-1, 1], [3.5, -3.5]);
  const stageShiftX = useTransform(smoothX, [-1, 1], [-9, 9]);
  const orbitShiftX = useTransform(smoothX, [-1, 1], [15, -15]);
  const orbitShiftY = useTransform(smoothY, [-1, 1], [10, -10]);
  const chipsShiftX = useTransform(smoothX, [-1, 1], [-18, 18]);
  const chipsShiftY = useTransform(smoothY, [-1, 1], [-12, 12]);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const handleCvDownload = () => {
    void trackEvent({
      event_name: "cv_download",
      page_path: "/",
      target_id: "cv-pdf",
      metadata: { source: "hero" },
    });
  };

  const cleanEvents = analytics?.summary?.total_clean_events;
  const liveEventText =
    loaded && typeof cleanEvents === "number"
      ? `${cleanEvents.toLocaleString()} ${copy.liveMetricTitle}`
      : copy.liveMetricTitle;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-name-heading"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative isolate -mt-[68px] flex min-h-[92svh] w-full flex-col justify-between overflow-hidden bg-[#289DF8] pt-[68px] text-[#061642] md:h-[94svh] md:min-h-[700px] md:max-h-[900px] dark:bg-[#0B2A6B] dark:text-white"
    >
      {/* Sweeping ALTAVAL-inspired White Wave & Subtle Diagonal Pipeline Line */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <path
          d="M 1440 0 L 1440 900 L 0 900 L 0 775 C 320 740, 560 650, 790 480 C 980 340, 1080 155, 1275 40 C 1345 0, 1400 0, 1440 0 Z"
          className="fill-[var(--bg)]"
        />
        <path
          d="M 1440 560 C 1290 520, 1170 610, 1020 680 C 820 775, 590 820, 320 900 L 1440 900 Z"
          className="fill-[#289DF8]/18 dark:fill-[#38A7FF]/20"
        />
        <line
          x1="120"
          y1="0"
          x2="1320"
          y2="465"
          stroke="#061642"
          strokeOpacity="0.32"
          strokeWidth="2.5"
          strokeDasharray="6 4"
        />
        {!prefersReducedMotion && (
          <motion.circle
            r="5.5"
            fill="#FFE800"
            stroke="#061642"
            strokeWidth="2"
            initial={{ cx: 120, cy: 0 }}
            animate={{ cx: 1320, cy: 465 }}
            transition={{
              duration: 5.5,
              repeat: Infinity,
              repeatType: "loop",
              ease: "linear",
            }}
          />
        )}
      </svg>

      {/* LAYER 1 (BACK): Monumental 3-word Poster Typography */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: textY }}
        className="relative z-10 mx-auto w-full max-w-7xl px-3 pt-4 text-center sm:px-6 sm:pt-8 lg:pt-10"
      >
        <h1
          id="hero-name-heading"
          className="font-display select-none font-black uppercase leading-[0.84] tracking-[-0.025em]"
        >
          <span className="sr-only">
            Tran Duc Duy — Data Analyst to Analytics Engineer
          </span>
          <span
            aria-hidden="true"
            className="block text-[clamp(3.35rem,17.5vw,5.4rem)] md:hidden"
          >
            <span className="block text-[#FFE800] drop-shadow-[0_4px_0_rgba(6,22,66,0.22)]">
              TRAN DUC
            </span>
            <span className="block text-[#061642] dark:text-white">DUY</span>
          </span>

          <span
            aria-hidden="true"
            className="hidden whitespace-nowrap text-[clamp(5.2rem,13.6vw,12.75rem)] md:block"
          >
            <span className="text-[#FFE800] drop-shadow-[0_5px_0_rgba(6,22,66,0.2)]">
              TRAN DUC
            </span>{" "}
            <span className="text-[#061642] dark:text-[#38A7FF]">DUY</span>
          </span>
        </h1>
      </motion.div>

      {/* LAYER 2 (MIDDLE): Kinetic 3D Orbital Stage + Real Cutout Portrait (#stage) */}
      <motion.div
        id="stage"
        style={prefersReducedMotion ? undefined : { y: portraitScrollY }}
        className="pointer-events-none relative z-20 mx-auto -mt-8 flex h-[46svh] w-full max-w-sm items-end justify-center md:absolute md:inset-x-0 md:bottom-0 md:mt-0 md:h-[78%] md:max-w-2xl"
      >
        {/* Orbital Rings reacting to pointer depth */}
        <motion.div
          aria-hidden="true"
          style={
            prefersReducedMotion
              ? undefined
              : { x: orbitShiftX, y: orbitShiftY }
          }
          className="absolute inset-0 flex items-center justify-center"
        >
          {/* Outer Yellow Dashed Orbit with orbital beacon dots */}
          <div className="animate-orbital-spin relative h-[76%] aspect-square rounded-full border-2 border-dashed border-[#FFE800]/75 md:h-[82%]">
            <span className="absolute -top-1.5 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-[#061642] bg-[#FFE800]" />
            <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-[#061642] bg-[#289DF8]" />
          </div>

          {/* Inner Navy Counter-Orbit */}
          <div className="animate-orbital-spin-reverse absolute h-[58%] aspect-square rounded-full border border-[#061642]/28 dark:border-[#62B8FF]/40 md:h-[62%]">
            <span className="absolute right-0 top-1/2 h-2.5 w-2.5 -translate-y-1/2 translate-x-1/2 rounded-full bg-[#061642] dark:bg-[#FFE800]" />
          </div>
        </motion.div>

        {/* Orbiting Data Blocks around Portrait (desktop only to keep mobile crisp) */}
        <motion.div
          aria-hidden="true"
          style={
            prefersReducedMotion
              ? undefined
              : { x: chipsShiftX, y: chipsShiftY }
          }
          className="absolute inset-0 hidden md:block"
        >
          <div className="animate-orbital-float absolute left-2 top-[24%] rounded-xl border-2 border-[#061642] bg-white/95 px-3 py-1.5 font-mono text-[11px] font-bold tracking-wider text-[#061642] shadow-[4px_4px_0_#061642] dark:border-[#38A7FF] dark:bg-[#061642]/92 dark:text-white">
            <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-[#289DF8]" />
            {copy.orbitChips.starSchema}
          </div>

          <div
            style={{ animationDelay: "1.2s" }}
            className="animate-orbital-float absolute right-0 top-[20%] rounded-xl border-2 border-[#061642] bg-[#FFE800] px-3 py-1.5 font-mono text-[11px] font-bold tracking-wider text-[#061642] shadow-[4px_4px_0_#061642]"
          >
            <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-[#059669]" />
            {copy.orbitChips.dbtPass}
          </div>

          <div
            style={{ animationDelay: "2.4s" }}
            className="animate-orbital-float absolute right-4 bottom-[34%] rounded-xl border-2 border-[#061642] bg-[#061642] px-3 py-1.5 font-mono text-[11px] font-bold tracking-wider text-white shadow-[4px_4px_0_#289DF8]"
          >
            <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-[#34D399]" />
            {copy.orbitChips.zeroPii}
          </div>
        </motion.div>

        {/* Real Cutout Portrait with smooth 3D pointer tilt */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : {
                  rotateY: stageRotateY,
                  rotateX: stageRotateX,
                  x: stageShiftX,
                  transformPerspective: 1000,
                }
          }
          className="relative h-full w-full max-w-md md:max-w-xl"
        >
          <Image
            src="/images/portrait-cutout.png"
            alt="Tran Duc Duy standing portrait"
            fill
            priority
            sizes="(max-width: 768px) 85vw, 576px"
            className="object-contain object-bottom drop-shadow-[0_24px_32px_rgba(6,22,66,0.28)]"
          />
        </motion.div>
      </motion.div>

      {/* LAYER 3 (FRONT): Asymmetric Poster Corner Anchors */}
      <div className="pointer-events-none relative z-30 mx-auto w-full max-w-7xl px-4 pb-6 sm:px-6 sm:pb-8 md:mt-auto lg:px-8">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          {/* Bottom-left Anchor: Role, Location, Crisp Intro, CV & Replay Intro */}
          <div className="pointer-events-auto max-w-sm rounded-2xl border-2 border-[#061642] bg-white/95 p-4 text-[#061642] shadow-[5px_5px_0_#061642] backdrop-blur-sm dark:border-[#38A7FF]/45 dark:bg-[#061642]/92 dark:text-white dark:shadow-[5px_5px_0_#289DF8] sm:p-5">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0F73D1] dark:text-[#62B8FF]">
              {copy.eyebrow}
            </p>
            <p className="mt-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#3E527D] dark:text-slate-300">
              {copy.location}
            </p>
            <p className="mt-2.5 text-sm font-medium leading-snug text-[#061642] dark:text-slate-100">
              {copy.intro}
            </p>

            <div className="mt-3.5 flex flex-wrap items-center gap-2">
              <a
                href={PROFILE.cvPath}
                download="Tran-Duc-Duy-CV.pdf"
                onClick={handleCvDownload}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#061642] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#289DF8] dark:bg-[#289DF8] dark:text-white dark:hover:bg-[#FFE800] dark:hover:text-[#061642]"
              >
                <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.secondaryCta}</span>
              </a>

              <Link
                href="/projects"
                className="inline-flex min-h-11 items-center rounded-full border border-[#061642]/25 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-[#061642] transition-colors hover:border-[#061642] hover:bg-[#F0F6FC] dark:border-white/25 dark:text-white dark:hover:bg-white/10"
              >
                {copy.architectureSpecs}
              </Link>

              {onReplayIntro && (
                <button
                  type="button"
                  onClick={onReplayIntro}
                  title={copy.replayIntro}
                  aria-label={copy.replayIntro}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[#061642]/20 bg-[#F0F6FC] px-3 py-2 font-mono text-[11px] font-semibold text-[#061642] transition-colors hover:border-[#061642] hover:bg-[#FFE800] dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:bg-[#38A7FF]"
                >
                  <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">{copy.replayIntro}</span>
                </button>
              )}
            </div>
          </div>

          {/* Bottom-right Anchor: Live Telemetry Readout + Oversized Yellow Circular CTA Sticker */}
          <div className="pointer-events-auto flex items-end justify-between gap-4 md:justify-end">
            <div className="rounded-2xl border-2 border-[#061642] bg-white/95 px-4 py-3 text-left text-[#061642] shadow-[4px_4px_0_#061642] dark:border-[#38A7FF]/45 dark:bg-[#061642]/92 dark:text-white dark:shadow-[4px_4px_0_#289DF8] sm:text-right">
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#059669] dark:text-[#34D399]">
                <span className="h-2 w-2 rounded-full bg-[#059669] dark:bg-[#34D399]" />
                {liveEventText}
              </p>
              <p className="mt-0.5 font-display text-xl font-black uppercase tracking-tight sm:text-2xl">
                {copy.liveTestsLabel}
              </p>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#3E527D] dark:text-slate-300">
                {copy.zeroPiiLabel}
              </p>
            </div>

            <Link
              href="/analytics"
              aria-label={copy.primaryCta}
              className="group relative flex h-28 w-28 shrink-0 flex-col items-center justify-center rounded-full border-2 border-[#061642] bg-[#FFE800] p-2 text-center text-[#061642] shadow-[6px_6px_0_#061642] transition-transform duration-200 hover:-translate-y-1 hover:rotate-3 hover:scale-105 sm:h-36 sm:w-36"
            >
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest">
                {copy.stickerTop}
              </span>
              <span className="font-display text-xl font-black uppercase leading-none tracking-tight sm:text-2xl">
                {copy.stickerBottom}
              </span>
              <ArrowUpRight
                className="mt-1 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-5 sm:w-5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
