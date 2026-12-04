"use client";

import { useEffect, useState } from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { EvidenceStrip } from "@/components/home/EvidenceStrip";
import { FeaturedProjectsBento } from "@/components/home/FeaturedProjectsBento";
import { StackMapSection } from "@/components/home/StackMapSection";
import { TimelineAboutSection } from "@/components/home/TimelineAboutSection";
import { ContactSection } from "@/components/home/ContactSection";
import type { AnalyticsResponse } from "@/types/telemetry";

export function HomeClient() {
  const [analytics, setAnalytics] = useState<AnalyticsResponse | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;

    const loadAnalytics = () => {
      fetch("/api/analytics", { cache: "no-store" })
        .then(async (res) => {
          if (!active) return;
          if (!res.ok) {
            setLoaded(true);
            return;
          }
          const json = (await res.json()) as AnalyticsResponse;
          if (!active) return;
          setAnalytics(json);
          setLoaded(true);
        })
        .catch(() => {
          if (!active) return;
          setLoaded(true);
        });
    };

    loadAnalytics();

    let refreshTimer: number | undefined;
    const onTelemetry = () => {
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(loadAnalytics, 900);
    };

    window.addEventListener("portfolio:telemetry", onTelemetry);
    return () => {
      active = false;
      window.removeEventListener("portfolio:telemetry", onTelemetry);
      window.clearTimeout(refreshTimer);
    };
  }, []);

  return (
    <div>
      <HeroSection analytics={analytics} loaded={loaded} />
      <EvidenceStrip analytics={analytics} loaded={loaded} />
      <FeaturedProjectsBento />
      <StackMapSection />
      <TimelineAboutSection />
      <ContactSection />
    </div>
  );
}
