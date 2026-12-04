"use client";

import dynamic from "next/dynamic";
import { analyticsCopy } from "@/i18n/analytics";
import { useI18n, type Language } from "@/i18n/I18nProvider";
import type { AnalyticsResponse } from "@/types/telemetry";

interface AnalyticsChartsLoaderProps {
  lang: Language;
  data: AnalyticsResponse;
  isLoading: boolean;
}

function ChartsSkeleton() {
  const { lang } = useI18n();
  const loadingText = analyticsCopy[lang].charts.loading;

  return (
    <div
      role="status"
      aria-label={loadingText}
      className="grid gap-5 lg:grid-cols-2"
    >
      <span className="sr-only">{loadingText}</span>
      {[0, 1, 2, 3].map((item) => (
        <div
          key={item}
          className="bento-card flex h-80 flex-col justify-between p-5 sm:p-6"
        >
          <div className="space-y-2">
            <div className="h-5 w-44 animate-pulse rounded-md bg-[var(--surface-2)]" />
            <div className="h-3.5 w-64 animate-pulse rounded-md bg-[var(--surface-2)]/70" />
          </div>
          <div className="h-52 w-full animate-pulse rounded-xl bg-[var(--surface-2)]/50" />
        </div>
      ))}
    </div>
  );
}

const LazyAnalyticsCharts = dynamic(() => import("./AnalyticsCharts"), {
  ssr: false,
  loading: () => <ChartsSkeleton />,
});

export function AnalyticsChartsLoader({
  lang,
  data,
  isLoading,
}: AnalyticsChartsLoaderProps) {
  return (
    <div aria-busy={isLoading}>
      <LazyAnalyticsCharts lang={lang} data={data} />
    </div>
  );
}
