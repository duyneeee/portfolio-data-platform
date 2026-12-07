"use client";

import { BookOpen, Lock, ShieldCheck } from "lucide-react";
import { analyticsCopy } from "@/i18n/analytics";
import type { Language } from "@/i18n/I18nProvider";

interface SemanticDefinitionsProps {
  lang: Language;
}

export function SemanticDefinitions({ lang }: SemanticDefinitionsProps) {
  const semantic = analyticsCopy[lang].semanticLayer;
  const privacy = analyticsCopy[lang].privacyFooter;

  return (
    <div className="space-y-6">
      {/* Semantic Layer Definitions Table */}
      <section
        aria-labelledby="semantic-layer-heading"
        className="bento-card p-5 sm:p-6"
      >
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <BookOpen
              className="h-4 w-4 shrink-0 text-[var(--primary)]"
              aria-hidden="true"
            />
            <h2
              id="semantic-layer-heading"
              className="font-display text-2xl font-black uppercase tracking-tight text-[var(--text)] sm:text-3xl"
            >
              {semantic.sectionTitle}
            </h2>
          </div>
          <p className="max-w-2xl text-sm text-[var(--text-mute)]">
            {semantic.sectionSubtitle}
          </p>
        </div>

        <div className="mt-5 overflow-x-auto rounded-2xl border border-[var(--border)] bg-[var(--bg)]">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead className="bg-[var(--surface-2)] font-mono text-xs uppercase text-[var(--text-mute)]">
              <tr className="border-b border-[var(--border)]">
                <th className="px-4 py-3 font-medium">{semantic.colMetric}</th>
                <th className="px-4 py-3 font-medium">{semantic.colSource}</th>
                <th className="px-4 py-3 font-medium">
                  {semantic.colDefinition}
                </th>
              </tr>
            </thead>
            <tbody>
              {semantic.rows.map((row) => (
                <tr
                  key={row.metric}
                  className="border-b border-[var(--border)]/60 last:border-b-0"
                >
                  <td className="px-4 py-3 font-semibold text-[var(--text)]">
                    {row.metric}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-[var(--primary)]">
                    {row.source}
                  </td>
                  <td className="px-4 py-3 text-[var(--text-mute)]">
                    {row.definition}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Privacy & Anti-Noise Footer Card */}
      <section
        aria-labelledby="privacy-footer-heading"
        className="bento-card p-5 sm:p-6"
      >
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <Lock
              className="h-4 w-4 shrink-0 text-[var(--ok)]"
              aria-hidden="true"
            />
            <h2
              id="privacy-footer-heading"
              className="font-display text-2xl font-black uppercase tracking-tight text-[var(--text)] sm:text-3xl"
            >
              {privacy.title}
            </h2>
          </div>
          <p className="text-sm text-[var(--text-mute)]">{privacy.subtitle}</p>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {privacy.items.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-[var(--border)] bg-[var(--bg)]/70 p-4"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck
                  className="h-4 w-4 shrink-0 text-[var(--ok)]"
                  aria-hidden="true"
                />
                <h3 className="text-sm font-semibold text-[var(--text)]">
                  {item.title}
                </h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-mute)]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
