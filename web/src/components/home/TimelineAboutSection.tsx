"use client";

import { Check, MapPin } from "lucide-react";
import { useI18n, pickLocalized } from "@/i18n/I18nProvider";
import { homeCopy } from "@/i18n/home";
import { CAREER_TIMELINE, PROFILE } from "@/data/profile";

export function TimelineAboutSection() {
  const { lang } = useI18n();
  const copy = homeCopy[lang].timeline;

  return (
    <section
      aria-labelledby="timeline-heading"
      className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6"
    >
      <div className="mb-6 max-w-2xl space-y-1.5">
        <p className="mono-label text-[var(--primary)]">{copy.eyebrow}</p>
        <h2
          id="timeline-heading"
          className="text-2xl font-bold text-[var(--text)] sm:text-4xl"
        >
          {copy.heading}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* About + Principles */}
        <article className="bento-card min-w-0 space-y-5 p-6 lg:col-span-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
              {copy.aboutTitle}
            </h3>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-mute)]">
              <MapPin className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
              {pickLocalized(PROFILE.location, lang)}
            </span>
          </div>

          <p className="text-sm leading-relaxed text-[var(--text)] sm:text-base">
            {pickLocalized(PROFILE.bio, lang)}
          </p>

          <div className="space-y-3 pt-1">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-mute)]">
              {copy.principlesTitle}
            </p>
            <ul className="space-y-2.5">
              {copy.principles.map((principle) => (
                <li
                  key={principle}
                  className="flex items-start gap-2.5 text-sm text-[var(--text-mute)]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ok)]"
                    aria-hidden="true"
                  />
                  <span>{principle}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>

        {/* DA -> AE Timeline */}
        <div className="bento-card min-w-0 p-6 lg:col-span-7">
          <h3 className="mb-5 border-b border-[var(--border)] pb-3 font-mono text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
            {copy.progressionTitle}
          </h3>

          <ol className="relative space-y-6 border-l border-[var(--border)] pl-5 sm:pl-6">
            {CAREER_TIMELINE.map((item, idx) => (
              <li key={item.period} className="relative space-y-2">
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--surface)] sm:-left-[29px]"
                  style={{
                    backgroundColor:
                      idx === 0 ? "var(--ok)" : "var(--primary)",
                  }}
                />

                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-0.5 font-mono text-xs font-semibold text-[var(--primary)]">
                    {item.period}
                  </span>
                  <span className="font-mono text-xs text-[var(--text-mute)]">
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
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--primary)]"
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
