"use client";

import { useI18n, pickLocalized } from "@/i18n/I18nProvider";
import { homeCopy } from "@/i18n/home";
import { CAREER_TIMELINE, PROFILE } from "@/data/profile";
import { MapPin } from "lucide-react";

export function TimelineSection() {
  const { lang } = useI18n();
  const copy = homeCopy[lang].timeline;

  return (
    <section
      aria-labelledby="timeline-heading"
      className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl space-y-1.5">
          <p className="mono-label font-semibold text-[var(--primary)]">
            {copy.eyebrow}
          </p>
          <h2
            id="timeline-heading"
            className="font-display text-3xl font-black uppercase tracking-tight text-[var(--text)] sm:text-5xl"
          >
            {copy.heading}
          </h2>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-4 py-1.5 font-mono text-xs font-semibold text-[var(--text)]">
          <MapPin className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
          {pickLocalized(PROFILE.location, lang)}
        </span>
      </div>

      {/* Clean 2-Column Editorial Numbered Layout (Video 0:13-0:19) */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
        {/* Left Column: Operating Principles */}
        <div className="space-y-6">
          <div className="border-b-2 border-[var(--ink)] pb-3 dark:border-[#38A7FF]/45">
            <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[var(--text)]">
              {copy.principlesTitle}
            </h3>
          </div>

          <ol className="space-y-4">
            {copy.principles.map((principle, idx) => (
              <li
                key={principle}
                className="bento-card flex items-start gap-4 p-4 sm:p-5"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#289DF8] font-mono text-xs font-bold text-white">
                  0{idx + 1}
                </span>
                <p className="text-sm leading-relaxed text-[var(--text)] sm:text-base">
                  {principle}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* Right Column: Career Progression */}
        <div className="space-y-6">
          <div className="border-b-2 border-[var(--ink)] pb-3 dark:border-[#38A7FF]/45">
            <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[var(--text)]">
              {copy.progressionTitle}
            </h3>
          </div>

          <ol className="relative space-y-6 border-l-2 border-[var(--border-strong)] pl-6">
            {CAREER_TIMELINE.map((item, idx) => (
              <li key={item.period} className="relative space-y-2.5">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[37px] top-0.5 flex h-6 w-6 items-center justify-center rounded-full font-mono text-[11px] font-bold text-white ${
                    idx === 0 ? "bg-[#059669]" : "bg-[#061642] dark:bg-[#289DF8]"
                  }`}
                >
                  {idx + 1}
                </span>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#FFE800] px-3 py-0.5 font-mono text-xs font-bold text-[#061642]">
                    {item.period}
                  </span>
                  <span className="font-mono text-xs font-semibold text-[var(--primary)]">
                    {pickLocalized(item.organization, lang)}
                  </span>
                </div>

                <h4 className="text-lg font-bold text-[var(--text)]">
                  {pickLocalized(item.title, lang)}
                </h4>

                <p className="text-sm leading-relaxed text-[var(--text-mute)]">
                  {pickLocalized(item.summary, lang)}
                </p>

                <ul className="space-y-1.5 pt-1">
                  {item.highlights.map((hl) => (
                    <li
                      key={hl.en}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-mute)] sm:text-sm"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#289DF8]"
                      />
                      <span>{pickLocalized(hl, lang)}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
