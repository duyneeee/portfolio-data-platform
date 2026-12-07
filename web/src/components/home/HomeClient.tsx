"use client";

import { useEffect, useState } from "react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { LandingIntroOverlay } from "@/components/home/LandingIntroOverlay";
import { HeroSection } from "@/components/home/HeroSection";
import { AboutSpreadSection } from "@/components/home/AboutSpreadSection";
import { TimelineSection } from "@/components/home/TimelineSection";
import { InteractiveFoldersSection } from "@/components/home/InteractiveFoldersSection";
import { PortfolioShowcaseSection } from "@/components/home/PortfolioShowcaseSection";
import { ContactSection } from "@/components/home/ContactSection";
import type { AnalyticsResponse } from "@/types/telemetry";

export function HomeClient() {
  const [analytics, setAnalytics] = useState<AnalyticsResponse | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [replayNonce, setReplayNonce] = useState(0);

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
      <LandingIntroOverlay replayNonce={replayNonce} />
      <HeroSection
        analytics={analytics}
        loaded={loaded}
        onReplayIntro={() => setReplayNonce((n) => n + 1)}
      />
      <ScrollReveal>
        <AboutSpreadSection />
      </ScrollReveal>
      <ScrollReveal>
        <TimelineSection />
      </ScrollReveal>
      <ScrollReveal>
        <InteractiveFoldersSection analytics={analytics} loaded={loaded} />
      </ScrollReveal>
      <ScrollReveal>
        <PortfolioShowcaseSection analytics={analytics} loaded={loaded} />
      </ScrollReveal>
      <ScrollReveal>
        <ContactSection />
      </ScrollReveal>
    </div>
  );
}
