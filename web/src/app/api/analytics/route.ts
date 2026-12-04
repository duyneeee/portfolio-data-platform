import { NextResponse } from "next/server";
import {
  getFallbackAnalyticsSnapshot,
  setCachedAnalyticsSnapshot,
} from "@/lib/analytics-cache";
import { getSupabaseServerClient } from "@/lib/supabase-server";
import type { AnalyticsResponse } from "@/types/telemetry";

export const dynamic = "force-dynamic";

const CACHE_HEADERS = {
  "Cache-Control": "public, s-maxage=30, stale-while-revalidate=60",
};

export async function GET() {
  const supabase = getSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json(getFallbackAnalyticsSnapshot(), {
      status: 200,
      headers: CACHE_HEADERS,
    });
  }

  try {
    const { data, error } = await supabase.rpc("rpc_get_analytics_snapshot");

    if (error || !data || typeof data !== "object") {
      return NextResponse.json(getFallbackAnalyticsSnapshot(), {
        status: 200,
        headers: CACHE_HEADERS,
      });
    }

    const rawSnapshot = data as AnalyticsResponse;
    const cleanSnapshot: AnalyticsResponse = {
      status: rawSnapshot.status === "healthy" ? "healthy" : "degraded",
      cached: false,
      generated_at: rawSnapshot.generated_at ?? new Date().toISOString(),
      summary: rawSnapshot.summary,
      data_quality: rawSnapshot.data_quality,
      daily_trend: Array.isArray(rawSnapshot.daily_trend)
        ? rawSnapshot.daily_trend
        : [],
      traffic_sources: Array.isArray(rawSnapshot.traffic_sources)
        ? rawSnapshot.traffic_sources
        : [],
      device_breakdown: Array.isArray(rawSnapshot.device_breakdown)
        ? rawSnapshot.device_breakdown
        : [],
      top_projects: Array.isArray(rawSnapshot.top_projects)
        ? rawSnapshot.top_projects
        : [],
      funnel: Array.isArray(rawSnapshot.funnel) ? rawSnapshot.funnel : [],
      samples: {
        raw: Array.isArray(rawSnapshot.samples?.raw)
          ? rawSnapshot.samples.raw
          : [],
        stg: Array.isArray(rawSnapshot.samples?.stg)
          ? rawSnapshot.samples.stg
          : [],
        mart: Array.isArray(rawSnapshot.samples?.mart)
          ? rawSnapshot.samples.mart
          : [],
      },
    };

    setCachedAnalyticsSnapshot(cleanSnapshot);

    return NextResponse.json(cleanSnapshot, {
      status: 200,
      headers: CACHE_HEADERS,
    });
  } catch {
    return NextResponse.json(getFallbackAnalyticsSnapshot(), {
      status: 200,
      headers: CACHE_HEADERS,
    });
  }
}
