"use client";

import { ArrowDown, ArrowRight, CheckCircle2 } from "lucide-react";
import { useI18n, pickLocalized } from "@/i18n/I18nProvider";
import { homeCopy } from "@/i18n/home";
import { STACK_MAP } from "@/data/profile";

export function StackMapSection() {
  const { lang } = useI18n();
  const copy = homeCopy[lang].stackMap;

  return (
    <section
      aria-labelledby="stack-map-heading"
      className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6"
    >
      <div className="mb-6 max-w-2xl space-y-1.5">
        <p className="mono-label text-[var(--primary)]">{copy.eyebrow}</p>
        <h2
          id="stack-map-heading"
          className="text-2xl font-bold text-[var(--text)] sm:text-4xl"
        >
          {copy.heading}
        </h2>
        <p className="text-sm text-[var(--text-mute)] sm:text-base">
          {copy.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {STACK_MAP.map((layer, layerIndex) => (
          <div key={layer.id} className="relative flex min-w-0 flex-col">
            <article className="bento-card flex h-full min-w-0 flex-col justify-between gap-4 p-5 sm:p-6">
              <div className="space-y-1 border-b border-[var(--border)] pb-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-[var(--primary)]">
                    {pickLocalized(layer.title, lang)}
                  </h3>
                  {layerIndex < STACK_MAP.length - 1 && (
                    <ArrowRight
                      className="hidden h-4 w-4 text-[var(--text-mute)] lg:block"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <p className="text-xs text-[var(--text-mute)]">
                  {pickLocalized(layer.subtitle, lang)}
                </p>
              </div>

              <div className="flex flex-1 flex-col gap-3">
                {layer.tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)]/65 p-3.5"
                  >
                    <p className="font-mono text-sm font-semibold text-[var(--text)]">
                      {tool.name}
                    </p>
                    <p className="mt-1 text-xs text-[var(--text-mute)]">
                      {pickLocalized(tool.role, lang)}
                    </p>
                    <div className="mt-2.5 flex items-start gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-2 text-xs text-[var(--text)]">
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--ok)]"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="font-mono text-[11px] uppercase text-[var(--primary)]">
                          {copy.proofPrefix}{" "}
                        </strong>
                        {pickLocalized(tool.proof, lang)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </article>

            {layerIndex < STACK_MAP.length - 1 && (
              <div
                className="flex justify-center py-2 text-[var(--text-mute)] lg:hidden"
                aria-hidden="true"
              >
                <ArrowDown className="h-4 w-4" />
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
