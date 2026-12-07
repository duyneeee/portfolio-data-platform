import { SQL_SOURCES } from "@/data/sql-sources.generated";
import type { Language } from "@/i18n/I18nProvider";

export type ArchitectureNodeId =
  | "browser"
  | "api"
  | "raw"
  | "stg"
  | "mart"
  | "charts";

export type MedallionLayerId = "raw" | "stg" | "mart";

export interface AnalyticsDictionary {
  header: {
    eyebrow: string;
    title: string;
    subtitle: string;
    liveBadge: string;
    cachedBadge: string;
    degradedNotice: string;
    refreshLabel: string;
    refreshingLabel: string;
    lastUpdatedPrefix: string;
    neverUpdated: string;
  };
  modeToggle: {
    dataSourceLabel: string;
    sampleOption: string;
    liveOption: string;
    sampleBanner: string;
    liveRichBanner: string;
    switchToLive: string;
    switchToSample: string;
    viewTabs: {
      executive: string;
      engineering: string;
    };
    inspectFullSpecsCta: string;
    backToExecutiveCta: string;
    specsSummaryPill: string;
  };
  insights: {
    sectionTitle: string;
    sectionSubtitle: string;
    topChannelTitle: string;
    topChannelShareSuffix: string;
    topChannelFallback: string;
    peakWindowTitle: string;
    peakWindowEventsSuffix: string;
    peakWindowFallback: string;
    conversionTitle: string;
    conversionTopProjectPrefix: string;
    conversionFallback: string;
  };
  architecture: {
    sectionTitle: string;
    sectionSubtitle: string;
    sendTestEvent: string;
    sendingTestEvent: string;
    testEventSentOk: string;
    testEventDeduplicated: string;
    testEventFailed: string;
    hintClickNode: string;
    pauseFlow: string;
    playFlow: string;
    prevStage: string;
    nextStage: string;
    inspectorTitle: string;
    closeInspector: string;
    sqlHeading: string;
    sampleHeading: string;
    noSamples: string;
    copySql: string;
    copiedSql: string;
    nodes: Record<
      ArchitectureNodeId,
      {
        title: string;
        subtitle: string;
        badge: string;
        description: string;
        sqlTitle: string;
        sql: string;
      }
    >;
    nodeMetrics: {
      eventsFired: string;
      endpointStatus: string;
      rawRows: string;
      botsFiltered: string;
      retriesAbsorbed: string;
      cleanRows: string;
      sessions: string;
      aggRows: string;
      realtime: string;
      dailyBatch: string;
      healthy: string;
      degraded: string;
      awaitingSample: string;
    };
  };
  receipt: {
    title: string;
    subtitle: string;
    empty: string;
    sessionPrefix: string;
    countSingular: string;
    countPlural: string;
    columns: {
      session: string;
      event: string;
      path: string;
      target: string;
      time: string;
      status: string;
    };
    statuses: {
      pending: string;
      accepted: string;
      deduplicated: string;
      failed: string;
    };
  };
  medallion: {
    sectionTitle: string;
    sectionSubtitle: string;
    tabListLabel: string;
    tabs: Record<
      MedallionLayerId,
      {
        label: string;
        layerTag: string;
        grain: string;
        description: string;
        sql: string;
      }
    >;
    anonymizedNote: string;
    noRows: string;
    columns: {
      sessionTag: string;
      eventName: string;
      pagePath: string;
      targetId: string;
      source: string;
      device: string;
      country: string;
      timeVn: string;
      botFlag: string;
      sessionStartVn: string;
      durationSec: string;
      pageViews: string;
      projectClick: string;
      cvDownload: string;
    };
    yes: string;
    no: string;
  };
  dq: {
    sectionTitle: string;
    sectionSubtitle: string;
    openDbtDocs: string;
    overallPass: string;
    overallWarn: string;
    runtimeGroupTitle: string;
    invariantGroupTitle: string;
    statusPass: string;
    statusWarn: string;
    statusActive: string;
    statusScheduled: string;
    checks: {
      freshness: {
        label: string;
        detail: string;
        noData: string;
        emptyTag: string;
      };
      futureTimestamps: {
        label: string;
        detail: string;
      };
      pagePathWhitelist: {
        label: string;
        detail: string;
      };
      sessionIdFormat: {
        label: string;
        detail: string;
      };
      volumeAnomaly: {
        label: string;
        detail: string;
      };
      duplicateIds: {
        label: string;
        detail: string;
      };
      nullSessions: {
        label: string;
        detail: string;
      };
      invalidEvents: {
        label: string;
        detail: string;
      };
      botsFiltered: {
        label: string;
        internalSuffix: string;
      };
      dailyAgg: {
        label: string;
        detail: string;
        rowsLabel: string;
        lastRunLabel: string;
        pendingCron: string;
      };
    };
  };
  kpis: {
    sectionTitle: string;
    latencyLabel: string;
    latencyAwaiting: string;
    retriesLabel: string;
    viewsPerSessionPrefix: string;
    ctrPrefix: string;
    cvConvPrefix: string;
    outboundSuffix: string;
    totalCleanEvents: {
      label: string;
      hint: string;
    };
    totalSessions: {
      label: string;
      hint: string;
    };
    pageViews: {
      label: string;
      hint: string;
    };
    projectClicks: {
      label: string;
      hint: string;
    };
    cvDownloads: {
      label: string;
      hint: string;
    };
    medianEngagedDuration: {
      label: string;
      hint: string;
      bouncePrefix: string;
      unit: string;
    };
  };
  charts: {
    sectionTitle: string;
    sectionSubtitle: string;
    viewChart: string;
    viewTable: string;
    loading: string;
    emptyState: string;
    dailyTrend: {
      title: string;
      subtitle: string;
      seriesViews: string;
      seriesSessions: string;
      seriesClicks: string;
      colDate: string;
    };
    trafficSources: {
      title: string;
      subtitle: string;
      seriesEvents: string;
      seriesSessions: string;
      colSource: string;
      centerTotalLabel: string;
    };
    hourlyActivity: {
      title: string;
      subtitle: string;
      seriesEvents: string;
      seriesSessions: string;
      colHour: string;
      peakBadge: string;
    };
    deviceBreakdown: {
      title: string;
      subtitle: string;
      seriesEvents: string;
      colDevice: string;
    };
    funnelAndProjects: {
      title: string;
      subtitle: string;
      funnelTab: string;
      projectsTab: string;
      seriesCount: string;
      seriesClicks: string;
      colStep: string;
      colProject: string;
      conversionLabel: string;
    };
  };
  semanticLayer: {
    sectionTitle: string;
    sectionSubtitle: string;
    colMetric: string;
    colSource: string;
    colDefinition: string;
    rows: Array<{
      metric: string;
      source: string;
      definition: string;
    }>;
  };
  privacyFooter: {
    title: string;
    subtitle: string;
    items: Array<{
      title: string;
      detail: string;
    }>;
  };
}

export const analyticsCopy: Record<Language, AnalyticsDictionary> = {
  en: {
    header: {
      eyebrow: "NEAR-REAL-TIME TELEMETRY & DBT OBSERVABILITY",
      title: "Live Portfolio Analytics",
      subtitle:
        "Near-real-time (<=30s CDN cache) Medallion telemetry flowing from this browser via POST /api/events into Supabase PostgreSQL models managed by dbt Core.",
      liveBadge: "LIVE (<=30s)",
      cachedBadge: "cached fallback",
      degradedNotice:
        "Live backend is temporarily unreachable or warming up. Displaying the latest cached snapshot cleanly.",
      refreshLabel: "Refresh",
      refreshingLabel: "Refreshing...",
      lastUpdatedPrefix: "Snapshot",
      neverUpdated: "cold baseline",
    },
    modeToggle: {
      dataSourceLabel: "Dataset",
      sampleOption: "Demo Benchmark (30d)",
      liveOption: "Live Telemetry",
      sampleBanner:
        "Displaying a 30-day portfolio benchmark dataset so charts & insights showcase full analytical depth while live traffic is still warming up.",
      liveRichBanner:
        "Connected to live Supabase telemetry views (near-real-time <=30s CDN cache).",
      switchToLive: "View Live Telemetry",
      switchToSample: "Compare Demo Benchmark",
      viewTabs: {
        executive: "Executive Dashboard",
        engineering: "Engineering Specs & SQL",
      },
      inspectFullSpecsCta: "Inspect Full SQL, dbt DQ Assertions & Semantic Layer",
      backToExecutiveCta: "Back to Executive Dashboard",
      specsSummaryPill: "33/33 dbt Core tests passing · 0 PII stored · RLS locked",
    },
    insights: {
      sectionTitle: "Key Analyst Takeaways",
      sectionSubtitle:
        "Executive insights automatically synthesized from the active telemetry cohort.",
      topChannelTitle: "Top Acquisition Channel",
      topChannelShareSuffix: "of sessions",
      topChannelFallback: "Awaiting attribution samples to compute channel share.",
      peakWindowTitle: "Peak Activity Window (UTC+7)",
      peakWindowEventsSuffix: "events logged",
      peakWindowFallback: "Awaiting time-stamped events to identify peak hours.",
      conversionTitle: "Recruiter Funnel & Top Case Study",
      conversionTopProjectPrefix: "Most inspected",
      conversionFallback: "Click any project or send a test event to compute funnel rates.",
    },
    architecture: {
      sectionTitle: "Live Pipeline Flow & Interactive SQL",
      sectionSubtitle:
        "Watch data packets stream from Browser to Gold Mart, or click any stage to open its SQL model & live rows in a modal.",
      sendTestEvent: "Send test event",
      sendingTestEvent: "Sending event...",
      testEventSentOk: "Event accepted (202) and live telemetry refreshed.",
      testEventDeduplicated: "Event deduplicated (202) via event_id PK.",
      testEventFailed:
        "Event could not reach Supabase; recorded locally in session receipt.",
      hintClickNode: "Click any stage node above to inspect its SQL model & anonymized rows",
      pauseFlow: "Pause flow",
      playFlow: "Play flow",
      prevStage: "Prev stage",
      nextStage: "Next stage",
      inspectorTitle: "Node Inspector",
      closeInspector: "Close inspector",
      sqlHeading: "Transformation / Contract",
      sampleHeading: "Latest Anonymized Rows",
      noSamples: "No anonymized sample rows recorded yet.",
      copySql: "Copy SQL",
      copiedSql: "Copied",
      nodes: {
        browser: {
          title: "Browser",
          subtitle: "Client Tracker",
          badge: "beacon",
          description:
            "Generates UUID v4 event_id & tab-scoped sessionStorage session_id (no cookies), attaches is_internal when ?internal=1 is enabled, and sends non-blocking telemetry.",
          sqlTitle: "Client Payload Contract (web/src/lib/tracker.ts)",
          sql: `// Emitted by browser on route changes & interactions
{
  "event_id": "crypto.randomUUID()",
  "session_id": "sess_<12-hex>",
  "event_name": "project_click",
  "page_path": "/analytics",
  "target_id": "live-architecture-demo",
  "client_ts": "2026-12-05T12:00:00.000Z",
  "metadata": { "viewport_w": 1440 }
}`,
        },
        api: {
          title: "/api/events",
          subtitle: "Zod + Best-Effort Limit",
          badge: "UTC API",
          description:
            "Validates 8 KB payload with Zod, applies per-instance in-memory sliding-window rate limit (40 req/10s trade-off), hashes IP with SHA-256 + salt, flags bots, and logs measured RPC latency.",
          sqlTitle: "Server Enrichment + RPC Call (sql/supabase/03_mart.sql)",
          sql: SQL_SOURCES.rpcIngest,
        },
        raw: {
          title: "raw.web_events",
          subtitle: "Bronze Append-Only",
          badge: "Bronze RLS",
          description:
            "RLS-protected Bronze table storing every valid event with UUID primary key idempotency and duplicate retry counter. Public anon role has zero access.",
          sqlTitle: "Bronze DDL & RLS (sql/supabase/01_raw.sql)",
          sql: SQL_SOURCES.rawDdl,
        },
        stg: {
          title: "stg.vw_web_events_clean",
          subtitle: "Silver (dbt View)",
          badge: "Silver dbt",
          description:
            "Managed by dbt Core. Relies on Bronze PK for event_id uniqueness (no redundant DISTINCT ON), filters bots, load/integrity tests, and owner ?internal=1 traffic, and converts UTC to Asia/Ho_Chi_Minh.",
          sqlTitle: "dbt Silver Model (dbt/models/staging/stg_web_events_clean.sql)",
          sql: SQL_SOURCES.stgClean,
        },
        mart: {
          title: "mart.vw_fact_sessions / agg_daily_kpi",
          subtitle: "Gold (dbt Views + Batch)",
          badge: "Gold Mart",
          description:
            "Combines near-real-time session views (including is_single_event for bounce rate & median engaged duration) with physical daily incremental table mart.agg_daily_kpi built by GitHub Actions dbt cron.",
          sqlTitle: "dbt Gold Session Model (dbt/models/marts/mart_fact_sessions.sql)",
          sql: SQL_SOURCES.martSessions,
        },
        charts: {
          title: "Charts & Snapshot",
          subtitle: "GET /api/analytics",
          badge: "s-maxage=30",
          description:
            "Serves anonymized KPIs, failable Data Quality assertions, measured p50/p95 ingest latency, and series via service-role RPC with cached fallback.",
          sqlTitle: "dbt Gold DQ View (dbt/models/marts/mart_data_quality.sql)",
          sql: SQL_SOURCES.martDataQuality,
        },
      },
      nodeMetrics: {
        eventsFired: "this tab",
        endpointStatus: "status",
        rawRows: "raw rows",
        botsFiltered: "bots filtered",
        retriesAbsorbed: "retries absorbed",
        cleanRows: "clean rows",
        sessions: "tab sessions",
        aggRows: "daily rows",
        realtime: "near-real-time <=30s",
        dailyBatch: "agg: daily batch (00:05)",
        healthy: "healthy",
        degraded: "cached",
        awaitingSample: "awaiting sample",
      },
    },
    receipt: {
      title: "Current Session Data Receipt",
      subtitle:
        "Live monospace audit log of events emitted from your current browser tab.",
      empty:
        "No events captured in this tab yet. Navigate or click 'Send test event' above.",
      sessionPrefix: "SESSION",
      countSingular: "event",
      countPlural: "events",
      columns: {
        session: "Session",
        event: "Event",
        path: "Path",
        target: "Target",
        time: "Time (UTC)",
        status: "Status",
      },
      statuses: {
        pending: "sending",
        accepted: "202 accepted",
        deduplicated: "202 deduplicated",
        failed: "failed",
      },
    },
    medallion: {
      sectionTitle: "Medallion Layer Inspector (Repo-Synced SQL)",
      sectionSubtitle:
        "Every snippet below is auto-generated directly from sql/supabase/ and dbt/models/ in CI alongside anonymized sample rows.",
      tabListLabel: "Medallion data layers",
      tabs: {
        raw: {
          label: "raw.web_events",
          layerTag: "BRONZE",
          grain: "Grain: 1 ingested event (append-only, includes bots & internal)",
          description:
            "Append-only landing table protected by RLS. IP addresses are pre-hashed on the server; /api/analytics never returns ip_hash or user_agent.",
          sql: SQL_SOURCES.rawDdl,
        },
        stg: {
          label: "stg.vw_web_events_clean",
          layerTag: "SILVER · dbt",
          grain: "Grain: 1 human non-internal event (UTC+7)",
          description:
            "dbt view filtering crawlers, synthetic load/integrity tests, and owner ?internal=1 traffic, normalizing referrer buckets, and converting ingested_at to Asia/Ho_Chi_Minh.",
          sql: SQL_SOURCES.stgClean,
        },
        mart: {
          label: "mart.vw_fact_sessions",
          layerTag: "GOLD · dbt",
          grain: "Grain: 1 ephemeral browser-tab session (session_id)",
          description:
            "Session-grain dbt view computing duration_sec, is_single_event (for bounce rate & median engaged duration), conversion flags, and first-touch attribution.",
          sql: SQL_SOURCES.martSessions,
        },
      },
      anonymizedNote:
        "Privacy guarantee: session_tag shows only the trailing 4 uppercase characters of session_id. Zero ip_hash, user_agent, or email values are ever returned.",
      noRows: "No anonymized rows available in this layer yet.",
      columns: {
        sessionTag: "Tag",
        eventName: "Event",
        pagePath: "Path",
        targetId: "Target",
        source: "Source",
        device: "Device",
        country: "Country",
        timeVn: "VN Time (UTC+7)",
        botFlag: "Bot",
        sessionStartVn: "Start (UTC+7)",
        durationSec: "Duration",
        pageViews: "Views",
        projectClick: "Project Click",
        cvDownload: "CV Download",
      },
      yes: "Yes",
      no: "No",
    },
    dq: {
      sectionTitle: "Data Quality Assertions & dbt Core",
      sectionSubtitle:
        "Separates failable runtime checks from defense-in-depth schema invariants, paired with 33 automated dbt tests.",
      openDbtDocs: "Open dbt Docs & Lineage",
      overallPass: "All Assertions Passing",
      overallWarn: "Attention Required",
      runtimeGroupTitle: "Failable Runtime Quality Checks",
      invariantGroupTitle: "Defense-in-Depth Schema Invariants & Batch Rollup",
      statusPass: "PASS",
      statusWarn: "FAIL",
      statusActive: "ACTIVE",
      statusScheduled: "DAILY DBT",
      checks: {
        freshness: {
          label: "Source Freshness SLA",
          detail: "Warn >48h, error >168h",
          noData: "no events yet",
          emptyTag: "EMPTY",
        },
        futureTimestamps: {
          label: "Future Timestamp Guard",
          detail: "client_ts > ingested_at + 5 min (expected 0)",
        },
        pagePathWhitelist: {
          label: "Route Whitelist Check",
          detail: "page_path outside known app routes (expected 0)",
        },
        sessionIdFormat: {
          label: "Session ID Format",
          detail: "Must match ^sess_[a-zA-Z0-9_-]{4,40}$ (expected 0)",
        },
        volumeAnomaly: {
          label: "24h Volume Anomaly",
          detail: "Last 24h clean events vs 7-day daily average",
        },
        duplicateIds: {
          label: "PK Uniqueness (Invariant)",
          detail: "Enforced by raw PK event_id; monitored defense-in-depth (expected 0)",
        },
        nullSessions: {
          label: "Non-Null Session Key",
          detail: "Schema NOT NULL + Zod check (expected 0)",
        },
        invalidEvents: {
          label: "Closed 4-Event Contract",
          detail: "CHECK constraint + Zod enum invariant (expected 0)",
        },
        botsFiltered: {
          label: "Noise Filtered (Bot + Owner)",
          internalSuffix: "owner internal",
        },
        dailyAgg: {
          label: "mart.agg_daily_kpi (dbt)",
          detail: "Incremental dbt build at 00:05 UTC+7 via GitHub Actions",
          rowsLabel: "partitioned days",
          lastRunLabel: "last build",
          pendingCron: "awaiting first cron run",
        },
      },
    },
    kpis: {
      sectionTitle: "Key Telemetry Metrics",
      latencyLabel: "Measured Ingest RPC",
      latencyAwaiting: "awaiting live sample",
      retriesLabel: "Duplicate Retries Absorbed",
      viewsPerSessionPrefix: "avg",
      ctrPrefix: "CTR",
      cvConvPrefix: "CV rate",
      outboundSuffix: "outbound",
      totalCleanEvents: {
        label: "Clean Events",
        hint: "Human, non-internal Silver events",
      },
      totalSessions: {
        label: "Tab Sessions",
        hint: "Tab-scoped sessionStorage IDs (not unique people)",
      },
      pageViews: {
        label: "Page Views",
        hint: "page_view events (UTC+7)",
      },
      projectClicks: {
        label: "Project Clicks",
        hint: "Case study & live demo interactions",
      },
      cvDownloads: {
        label: "CV Downloads",
        hint: "Recruiter PDF download triggers",
      },
      medianEngagedDuration: {
        label: "Median Engaged Duration",
        hint: "sessions > 1 event",
        bouncePrefix: "Bounce",
        unit: "s",
      },
    },
    charts: {
      sectionTitle: "Interactive Telemetry Charts",
      sectionSubtitle:
        "Colorblind-safe blue & yellow series with accessible data table toggles on every chart.",
      viewChart: "Chart",
      viewTable: "Data Table",
      loading: "Loading telemetry charts...",
      emptyState: "No aggregated data points available yet.",
      dailyTrend: {
        title: "Daily Page Views & Tab Sessions (UTC+7)",
        subtitle: "Last 30 Vietnam calendar days from mart.vw_fact_web_events",
        seriesViews: "Page Views",
        seriesSessions: "Tab Sessions",
        seriesClicks: "Project Clicks",
        colDate: "Date (UTC+7)",
      },
      trafficSources: {
        title: "Traffic Sources Donut",
        subtitle: "First-touch attribution share across sessions",
        seriesEvents: "Events",
        seriesSessions: "Tab Sessions",
        colSource: "Source",
        centerTotalLabel: "sessions",
      },
      hourlyActivity: {
        title: "Hourly Activity Distribution (UTC+7)",
        subtitle: "24-hour visitor rhythm highlighting top 3 peak hours in yellow",
        seriesEvents: "Events",
        seriesSessions: "Tab Sessions",
        colHour: "Hour (UTC+7)",
        peakBadge: "Peak hours highlighted",
      },
      deviceBreakdown: {
        title: "Device Breakdown",
        subtitle: "User-Agent device classification at ingestion",
        seriesEvents: "Events",
        colDevice: "Device",
      },
      funnelAndProjects: {
        title: "Recruiter Funnel & Top Projects",
        subtitle: "Step-by-step conversion funnel and top clicked case studies",
        funnelTab: "Recruiter Funnel",
        projectsTab: "Top Projects",
        seriesCount: "Tab Sessions",
        seriesClicks: "Clicks",
        colStep: "Funnel Step",
        colProject: "Target ID",
        conversionLabel: "of sessions",
      },
    },
    semanticLayer: {
      sectionTitle: "Metric Definitions & Trade-offs (Semantic Layer)",
      sectionSubtitle:
        "Single source of truth for how metrics are computed in dbt SQL models—including explicit measurement limitations and serverless trade-offs.",
      colMetric: "Metric / Contract",
      colSource: "SQL / Code Origin",
      colDefinition: "Formal Definition & Caveats",
      rows: [
        {
          metric: "Page View (Event)",
          source: "mart.vw_fact_web_events",
          definition:
            "A single clean human event where event_name = 'page_view' (excludes bots, test runs, and owner ?internal=1 traffic). Not equal to a visit/session.",
        },
        {
          metric: "Tab Session (Visit Proxy)",
          source: "mart.vw_fact_sessions",
          definition:
            "Grouped by ephemeral sessionStorage session_id per browser tab—cleared when the tab closes. Measures tab sessions, not deduplicated unique visitors.",
        },
        {
          metric: "Median Engaged Duration & Bounce Rate",
          source: "mart.vw_fact_sessions",
          definition:
            "Single-event tabs have MAX - MIN = 0s and would distort a naive mean. We report Single-Event Bounce Rate (%) separately and compute Median (p50) duration only on engaged sessions (> 1 event).",
        },
        {
          metric: "Owner / Internal Traffic Exclusion",
          source: "stg.vw_web_events_clean",
          definition:
            "Visiting with ?internal=1 or toggling Owner Mode in ⌘K tags metadata.is_internal = true, keeping raw auditability while excluding self-visits from stg & mart KPIs.",
        },
        {
          metric: "Near-Real-Time (<=30s) vs Daily Batch",
          source: "GET /api/analytics · dbt",
          definition:
            "Views reflect new events within <=30s CDN cache (s-maxage=30); physical mart.agg_daily_kpi updates via daily GitHub Actions dbt build at 00:05 UTC+7.",
        },
        {
          metric: "Serverless Rate Limit Trade-off (2A)",
          source: "web/src/lib/rate-limit.ts",
          definition:
            "In-memory sliding window (40 req / 10s per hashed IP) is per-serverless-instance best-effort to remain zero-dependency on Free Tier; scaling across instances would upgrade to Upstash Redis or Vercel WAF.",
        },
      ],
    },
    privacyFooter: {
      title: "Privacy-First & Anti-Noise Architecture",
      subtitle:
        "Designed for transparent analytics engineering without invasive tracking or PII exposure.",
      items: [
        {
          title: "Tab-Scoped Session ID",
          detail:
            "Stored only in ephemeral tab sessionStorage; cleared when the tab closes. Zero cross-site cookies or persistent user IDs.",
        },
        {
          title: "Salted SHA-256 IP Hash",
          detail:
            "Client IP is hashed server-side with a private secret salt strictly for per-instance rate limiting; raw IP is never stored.",
        },
        {
          title: "Edge Guardrails & Trade-off",
          detail:
            "8 KB max payload, strict Zod whitelist validation, and per-instance sliding-window rate limiting (40 req / 10s; upgrade path: Redis/WAF).",
        },
        {
          title: "Row-Level Security & dbt",
          detail:
            "raw, stg, and mart schemas revoke all permissions from PUBLIC and anon; dbt Core runs schema + runtime DQ tests daily.",
        },
      ],
    },
  },
  vi: {
    header: {
      eyebrow: "GIÁM SÁT TELEMETRY CẬN THỜI GIAN THỰC & DBT",
      title: "Live Portfolio Analytics",
      subtitle:
        "Luồng dữ liệu Medallion cận thời gian thực (cache CDN <=30s) từ trình duyệt qua POST /api/events vào các model PostgreSQL quản lý bởi dbt Core.",
      liveBadge: "LIVE (<=30s)",
      cachedBadge: "dữ liệu cache",
      degradedNotice:
        "Backend tạm thời chậm hoặc chưa kết nối được. Hệ thống đang hiển thị bản snapshot cache gần nhất.",
      refreshLabel: "Làm mới",
      refreshingLabel: "Đang tải...",
      lastUpdatedPrefix: "Snapshot",
      neverUpdated: "dữ liệu nền",
    },
    modeToggle: {
      dataSourceLabel: "Nguồn dữ liệu",
      sampleOption: "Số liệu Mẫu (30 ngày)",
      liveOption: "Telemetry Thật",
      sampleBanner:
        "Đang hiển thị bộ dữ liệu mẫu 30 ngày để thể hiện trọn vẹn biểu đồ & insight phân tích khi lượng truy cập thật còn ít.",
      liveRichBanner:
        "Đang hiển thị dữ liệu thật từ Supabase (cache CDN <=30s cận thời gian thực).",
      switchToLive: "Xem Telemetry Thật",
      switchToSample: "Xem Bộ Mẫu 30 ngày",
      viewTabs: {
        executive: "Dashboard Tổng quan",
        engineering: "Kỹ thuật & SQL Chi tiết",
      },
      inspectFullSpecsCta: "Mở Đặc tả SQL đầy đủ, Data Quality & Định nghĩa Chỉ số",
      backToExecutiveCta: "Quay lại Dashboard Tổng quan",
      specsSummaryPill: "33/33 bài test dbt Core ĐẠT · 0 PII · Khóa RLS",
    },
    insights: {
      sectionTitle: "Insight Trọng tâm (Analyst Takeaways)",
      sectionSubtitle:
        "Các nhận định hành động được tổng hợp tự động từ tập dữ liệu đang chọn.",
      topChannelTitle: "Kênh Thu hút Chủ lực",
      topChannelShareSuffix: "tổng số phiên",
      topChannelFallback: "Chờ thêm dữ liệu nguồn truy cập để phân tích tỷ trọng.",
      peakWindowTitle: "Khung giờ Vàng (UTC+7)",
      peakWindowEventsSuffix: "sự kiện ghi nhận",
      peakWindowFallback: "Chờ thêm sự kiện theo giờ để xác định khung giờ cao điểm.",
      conversionTitle: "Phễu Chuyển đổi & Dự án Nổi bật",
      conversionTopProjectPrefix: "Được xem nhiều nhất",
      conversionFallback: "Thử bấm vào dự án hoặc gửi event thử để tính tỷ lệ phễu.",
    },
    architecture: {
      sectionTitle: "Luồng Pipeline Chuyển động & SQL Theo Tầng",
      sectionSubtitle:
        "Theo dõi hạt dữ liệu chạy từ Browser đến Gold Mart, hoặc bấm trực tiếp vào từng tầng để mở modal xem SQL ngắn và dòng mẫu.",
      sendTestEvent: "Gửi một event thử",
      sendingTestEvent: "Đang gửi event...",
      testEventSentOk: "Event đã được ghi nhận (202) và cập nhật số liệu thật.",
      testEventDeduplicated: "Event được chống trùng (202) qua khóa chính event_id.",
      testEventFailed:
        "Không thể kết nối Supabase; sự kiện đã được ghi nhận tại biên lai phiên.",
      hintClickNode: "Bấm vào bất kỳ tầng nào phía trên để mở modal xem SQL & dòng mẫu",
      pauseFlow: "Tạm dừng luồng",
      playFlow: "Chạy luồng",
      prevStage: "Tầng trước",
      nextStage: "Tầng sau",
      inspectorTitle: "Trình kiểm tra Node",
      closeInspector: "Đóng trình kiểm tra",
      sqlHeading: "Logic Biến đổi / Hợp đồng Dữ liệu",
      sampleHeading: "Các dòng mẫu mới nhất (Đã ẩn danh)",
      noSamples: "Chưa có dòng dữ liệu mẫu nào được ghi nhận.",
      copySql: "Sao chép SQL",
      copiedSql: "Đã chép",
      nodes: {
        browser: {
          title: "Browser",
          subtitle: "Client Tracker",
          badge: "beacon",
          description:
            "Tạo UUID v4 event_id & session_id theo tab trong sessionStorage (không cookie), tự gắn is_internal khi bật ?internal=1 và gửi telemetry không chặn UI.",
          sqlTitle: "Cấu trúc Payload Client (web/src/lib/tracker.ts)",
          sql: `// Gửi tự động khi chuyển trang hoặc tương tác
{
  "event_id": "crypto.randomUUID()",
  "session_id": "sess_<12-hex>",
  "event_name": "project_click",
  "page_path": "/analytics",
  "target_id": "live-architecture-demo",
  "client_ts": "2026-12-05T12:00:00.000Z",
  "metadata": { "viewport_w": 1440 }
}`,
        },
        api: {
          title: "/api/events",
          subtitle: "Zod + Rate Limit Nội bộ",
          badge: "UTC API",
          description:
            "Kiểm tra giới hạn 8 KB bằng Zod, rate limit theo từng instance (40 req/10s — đánh đổi Serverless), băm IP SHA-256 + salt, lọc bot và đo độ trễ RPC thật.",
          sqlTitle: "Server Enrichment & RPC (sql/supabase/03_mart.sql)",
          sql: SQL_SOURCES.rpcIngest,
        },
        raw: {
          title: "raw.web_events",
          subtitle: "Bronze Append-Only",
          badge: "Bronze RLS",
          description:
            "Bảng Bronze bảo vệ bởi RLS, chống trùng trực tiếp bằng PK UUID và đếm số lần retry được hấp thụ. Role anon bị chặn hoàn toàn.",
          sqlTitle: "Bronze DDL & RLS (sql/supabase/01_raw.sql)",
          sql: SQL_SOURCES.rawDdl,
        },
        stg: {
          title: "stg.vw_web_events_clean",
          subtitle: "Silver (dbt View)",
          badge: "Silver dbt",
          description:
            "Quản lý bởi dbt Core. Tận dụng PK tầng raw (bỏ DISTINCT ON thừa), lọc bot, test tải và traffic chủ web (?internal=1), quy đổi giờ sang Asia/Ho_Chi_Minh.",
          sqlTitle: "dbt Silver Model (dbt/models/staging/stg_web_events_clean.sql)",
          sql: SQL_SOURCES.stgClean,
        },
        mart: {
          title: "mart.vw_fact_sessions / agg_daily_kpi",
          subtitle: "Gold (dbt Views + Batch)",
          badge: "Gold Mart",
          description:
            "Kết hợp view phiên cận thời gian thực (tách is_single_event để tính bounce rate & median engaged) với bảng vật lý mart.agg_daily_kpi chạy incremental mỗi ngày qua dbt.",
          sqlTitle: "dbt Gold Session Model (dbt/models/marts/mart_fact_sessions.sql)",
          sql: SQL_SOURCES.martSessions,
        },
        charts: {
          title: "Biểu đồ & Snapshot",
          subtitle: "GET /api/analytics",
          badge: "s-maxage=30",
          description:
            "Phục vụ KPI ẩn danh, kiểm tra DQ có khả năng fail thật, độ trễ p50/p95 đo được và biểu đồ qua service-role RPC kèm cache dự phòng.",
          sqlTitle: "dbt Gold DQ View (dbt/models/marts/mart_data_quality.sql)",
          sql: SQL_SOURCES.martDataQuality,
        },
      },
      nodeMetrics: {
        eventsFired: "tab này",
        endpointStatus: "trạng thái",
        rawRows: "dòng raw",
        botsFiltered: "bot đã lọc",
        retriesAbsorbed: "retry hấp thụ",
        cleanRows: "dòng sạch",
        sessions: "phiên theo tab",
        aggRows: "ngày tổng hợp",
        realtime: "cận thời gian thực <=30s",
        dailyBatch: "agg: batch ngày (00:05)",
        healthy: "ổn định",
        degraded: "cache",
        awaitingSample: "chờ mẫu đo",
      },
    },
    receipt: {
      title: "Biên lai Dữ liệu Phiên hiện tại",
      subtitle:
        "Nhật ký monospace trực tiếp ghi lại mọi sự kiện vừa phát sinh trong tab trình duyệt này.",
      empty:
        "Chưa có sự kiện nào trong tab này. Hãy chuyển trang hoặc bấm 'Gửi một event thử' ở trên.",
      sessionPrefix: "SESSION",
      countSingular: "sự kiện",
      countPlural: "sự kiện",
      columns: {
        session: "Phiên",
        event: "Sự kiện",
        path: "Đường dẫn",
        target: "Đích",
        time: "Thời gian (UTC)",
        status: "Trạng thái",
      },
      statuses: {
        pending: "đang gửi",
        accepted: "202 đã nhận",
        deduplicated: "202 chống trùng",
        failed: "lỗi gửi",
      },
    },
    medallion: {
      sectionTitle: "Trình kiểm tra các tầng Medallion (Đồng bộ từ Repo)",
      sectionSubtitle:
        "Mọi đoạn SQL bên dưới được đồng bộ tự động từ sql/supabase/ và dbt/models/ trong CI, đi kèm dòng dữ liệu mẫu ẩn danh.",
      tabListLabel: "Các tầng dữ liệu Medallion",
      tabs: {
        raw: {
          label: "raw.web_events",
          layerTag: "BRONZE",
          grain: "Grain: 1 sự kiện đầu vào (append-only, gồm cả bot & internal)",
          description:
            "Bảng gốc chỉ thêm mới được bảo vệ bởi RLS. IP đã băm trên server; API không bao giờ trả ra ip_hash hoặc user_agent.",
          sql: SQL_SOURCES.rawDdl,
        },
        stg: {
          label: "stg.vw_web_events_clean",
          layerTag: "SILVER · dbt",
          grain: "Grain: 1 sự kiện người dùng thật (UTC+7)",
          description:
            "dbt view loại bỏ bot, test tải và traffic chủ web (?internal=1), chuẩn hóa nguồn truy cập và chuyển giờ sang Asia/Ho_Chi_Minh.",
          sql: SQL_SOURCES.stgClean,
        },
        mart: {
          label: "mart.vw_fact_sessions",
          layerTag: "GOLD · dbt",
          grain: "Grain: 1 phiên theo tab trình duyệt (session_id)",
          description:
            "dbt view cấp phiên tính thời lượng ở lại, is_single_event (cho bounce rate & median engaged), cờ chuyển đổi và nguồn chạm đầu tiên.",
          sql: SQL_SOURCES.martSessions,
        },
      },
      anonymizedNote:
        "Cam kết ẩn danh: session_tag chỉ hiển thị 4 ký tự in hoa cuối của session_id. Tuyệt đối không trả về ip_hash, user_agent hay email.",
      noRows: "Chưa có dòng dữ liệu mẫu nào ở tầng này.",
      columns: {
        sessionTag: "Mã phiên",
        eventName: "Sự kiện",
        pagePath: "Đường dẫn",
        targetId: "Đích",
        source: "Nguồn",
        device: "Thiết bị",
        country: "Quốc gia",
        timeVn: "Giờ VN (UTC+7)",
        botFlag: "Bot",
        sessionStartVn: "Bắt đầu (UTC+7)",
        durationSec: "Thời lượng",
        pageViews: "Lượt xem",
        projectClick: "Click Dự án",
        cvDownload: "Tải CV",
      },
      yes: "Có",
      no: "Không",
    },
    dq: {
      sectionTitle: "Kiểm tra Chất lượng Dữ liệu & dbt Core",
      sectionSubtitle:
        "Tách bạch các kiểm tra có thể fail ở runtime khỏi các bất biến schema phòng thủ nhiều lớp, kết hợp 33 bài test tự động của dbt.",
      openDbtDocs: "Mở dbt Docs & Lineage",
      overallPass: "Tất cả kiểm tra đều đạt",
      overallWarn: "Cần chú ý",
      runtimeGroupTitle: "Kiểm tra Runtime có thể Fail thật",
      invariantGroupTitle: "Bất biến Schema (Phòng thủ nhiều lớp) & Batch Rollup",
      statusPass: "ĐẠT",
      statusWarn: "LỖI",
      statusActive: "ĐANG BẬT",
      statusScheduled: "DBT NGÀY",
      checks: {
        freshness: {
          label: "Độ tươi Dữ liệu (SLA)",
          detail: "Cảnh báo >48h, lỗi >168h",
          noData: "chưa có sự kiện",
          emptyTag: "TRỐNG",
        },
        futureTimestamps: {
          label: "Chặn Timestamp Tương lai",
          detail: "client_ts > ingested_at + 5 phút (kỳ vọng 0)",
        },
        pagePathWhitelist: {
          label: "Whitelist Đường dẫn Trang",
          detail: "page_path nằm ngoài route hợp lệ (kỳ vọng 0)",
        },
        sessionIdFormat: {
          label: "Định dạng session_id",
          detail: "Khớp ^sess_[a-zA-Z0-9_-]{4,40}$ (kỳ vọng 0)",
        },
        volumeAnomaly: {
          label: "Bất thường Khối lượng 24h",
          detail: "Đối chiếu sự kiện 24h với trung bình 7 ngày",
        },
        duplicateIds: {
          label: "Duy nhất PK (Bất biến)",
          detail: "Đã khóa bằng PK tầng raw; giám sát lớp thứ 2 (kỳ vọng 0)",
        },
        nullSessions: {
          label: "Khóa Phiên Không Rỗng",
          detail: "Ràng buộc NOT NULL + Zod (kỳ vọng 0)",
        },
        invalidEvents: {
          label: "Hợp đồng 4 Event Cố định",
          detail: "CHECK constraint + Zod enum (kỳ vọng 0)",
        },
        botsFiltered: {
          label: "Nhiễu đã lọc (Bot + Chủ web)",
          internalSuffix: "nội bộ",
        },
        dailyAgg: {
          label: "mart.agg_daily_kpi (dbt)",
          detail: "Chạy dbt build hàng ngày lúc 00:05 UTC+7 qua GitHub Actions",
          rowsLabel: "ngày đã tổng hợp",
          lastRunLabel: "chạy gần nhất",
          pendingCron: "chờ lượt cron đầu tiên",
        },
      },
    },
    kpis: {
      sectionTitle: "Chỉ số Telemetry Trọng tâm",
      latencyLabel: "Độ trễ Ingest RPC đo thật",
      latencyAwaiting: "chờ mẫu đo live",
      retriesLabel: "Retry trùng lặp đã hấp thụ",
      viewsPerSessionPrefix: "TB",
      ctrPrefix: "CTR",
      cvConvPrefix: "Tải CV",
      outboundSuffix: "liên hệ ngoài",
      totalCleanEvents: {
        label: "Sự kiện Sạch",
        hint: "Sự kiện người dùng thật, không tính nội bộ",
      },
      totalSessions: {
        label: "Phiên theo Tab",
        hint: "sessionStorage theo tab (không phải số người duy nhất)",
      },
      pageViews: {
        label: "Lượt xem Trang",
        hint: "Sự kiện page_view (UTC+7)",
      },
      projectClicks: {
        label: "Click Dự án",
        hint: "Tương tác Case Study & Live Demo",
      },
      cvDownloads: {
        label: "Lượt tải CV",
        hint: "Số lần nhấn tải PDF CV",
      },
      medianEngagedDuration: {
        label: "Trung vị Thời lượng Tương tác",
        hint: "phiên > 1 sự kiện",
        bouncePrefix: "Bounce",
        unit: "s",
      },
    },
    charts: {
      sectionTitle: "Biểu đồ Phân tích Trực quan",
      sectionSubtitle:
        "Bảng màu xanh dương & vàng thân thiện người mù màu, kèm nút chuyển sang bảng dữ liệu cho trình đọc màn hình.",
      viewChart: "Biểu đồ",
      viewTable: "Bảng số liệu",
      loading: "Đang tải biểu đồ telemetry...",
      emptyState: "Chưa có điểm dữ liệu tổng hợp nào.",
      dailyTrend: {
        title: "Xu hướng Lượt xem & Phiên theo ngày (UTC+7)",
        subtitle: "30 ngày gần nhất theo lịch Việt Nam từ mart.vw_fact_web_events",
        seriesViews: "Lượt xem",
        seriesSessions: "Phiên theo tab",
        seriesClicks: "Click Dự án",
        colDate: "Ngày (UTC+7)",
      },
      trafficSources: {
        title: "Donut Nguồn Truy cập",
        subtitle: "Tỷ trọng phân bổ nguồn chạm đầu tiên theo phiên",
        seriesEvents: "Sự kiện",
        seriesSessions: "Phiên theo tab",
        colSource: "Nguồn",
        centerTotalLabel: "phiên",
      },
      hourlyActivity: {
        title: "Phân bổ Hoạt động theo Giờ (UTC+7)",
        subtitle: "Biểu đồ cột 24 giờ — làm nổi bật 3 giờ cao điểm bằng màu vàng",
        seriesEvents: "Sự kiện",
        seriesSessions: "Phiên theo tab",
        colHour: "Khung giờ (UTC+7)",
        peakBadge: "Giờ cao điểm nổi bật",
      },
      deviceBreakdown: {
        title: "Phân bổ Thiết bị",
        subtitle: "Phân loại từ User-Agent tại cổng tiếp nhận",
        seriesEvents: "Sự kiện",
        colDevice: "Thiết bị",
      },
      funnelAndProjects: {
        title: "Phễu Nhà tuyển dụng & Dự án Nổi bật",
        subtitle: "Tỷ lệ chuyển đổi từng bước phễu và các dự án được bấm nhiều nhất",
        funnelTab: "Phễu Chuyển đổi",
        projectsTab: "Top Dự án",
        seriesCount: "Số phiên tab",
        seriesClicks: "Lượt click",
        colStep: "Bước phễu",
        colProject: "Target ID",
        conversionLabel: "trên tổng phiên",
      },
    },
    semanticLayer: {
      sectionTitle: "Định nghĩa Chỉ số & Đánh đổi (Semantic Layer)",
      sectionSubtitle:
        "Chuẩn hóa công thức ngay trong dbt SQL để các chỉ số luôn nhất quán, đi kèm giới hạn đo lường và trade-off Serverless.",
      colMetric: "Chỉ số / Hợp đồng",
      colSource: "Nguồn SQL / Code",
      colDefinition: "Định nghĩa Chuẩn & Lưu ý",
      rows: [
        {
          metric: "Page View (Lượt xem trang)",
          source: "mart.vw_fact_web_events",
          definition:
            "Một sự kiện người dùng thật có event_name = 'page_view' (đã loại bot, test và traffic chủ web ?internal=1). Khác với khái niệm Visit/Session.",
        },
        {
          metric: "Tab Session (Phiên theo tab)",
          source: "mart.vw_fact_sessions",
          definition:
            "Nhóm theo session_id trong sessionStorage của từng tab — tự xóa khi đóng tab. Đo số phiên mở tab, không phải số người dùng duy nhất.",
        },
        {
          metric: "Median Engaged Duration & Bounce Rate",
          source: "mart.vw_fact_sessions",
          definition:
            "Phiên chỉ có 1 sự kiện có MAX - MIN = 0s sẽ kéo tụt trung bình cộng. Hệ thống tách riêng Tỷ lệ Bounce (1 sự kiện) và tính Trung vị (p50) trên các phiên có > 1 sự kiện.",
        },
        {
          metric: "Loại trừ Traffic Chủ web (?internal=1)",
          source: "stg.vw_web_events_clean",
          definition:
            "Truy cập kèm ?internal=1 hoặc bật Chế độ Chủ web trong ⌘K sẽ gắn metadata.is_internal = true — giữ audit ở raw nhưng loại khỏi mọi KPI stg & mart.",
        },
        {
          metric: "Cận thời gian thực (<=30s) vs Batch ngày",
          source: "GET /api/analytics · dbt",
          definition:
            "Các view cập nhật trong vòng <=30s nhờ CDN cache (s-maxage=30); bảng vật lý mart.agg_daily_kpi được build định kỳ lúc 00:05 UTC+7 bằng dbt trong GitHub Actions.",
        },
        {
          metric: "Đánh đổi Rate Limit Serverless (2A)",
          source: "web/src/lib/rate-limit.ts",
          definition:
            "Sliding window in-memory (40 req / 10s mỗi IP đã băm) hoạt động độc lập theo từng Serverless instance để giữ kiến trúc 0-dependency miễn phí; khi cần chặn toàn cục sẽ nâng cấp Upstash Redis hoặc Vercel WAF.",
        },
      ],
    },
    privacyFooter: {
      title: "Kiến trúc Bảo vệ Riêng tư & Chống nhiễu",
      subtitle:
        "Quan sát đầy đủ luồng dữ liệu minh bạch mà không theo dõi định danh hay lưu thông tin nhạy cảm (PII).",
      items: [
        {
          title: "Session ID theo Tab",
          detail:
            "Chỉ lưu tạm trong sessionStorage của tab hiện tại, tự xóa khi đóng tab. Không dùng cookie theo dõi.",
        },
        {
          title: "Băm IP bằng Salted SHA-256",
          detail:
            "IP được băm một chiều cùng chuỗi bí mật trên server để giới hạn tần suất; IP gốc không bao giờ được lưu.",
        },
        {
          title: "Kiểm soát & Đánh đổi tại API",
          detail:
            "Giới hạn 8 KB, Zod whitelist chặt chẽ và rate limit in-memory theo instance (40 req/10s; hướng nâng cấp: Redis/WAF).",
        },
        {
          title: "Bảo mật RLS & dbt Core",
          detail:
            "Các schema raw, stg, mart thu hồi toàn bộ quyền của PUBLIC và anon; dbt Core kiểm thử schema & runtime DQ hàng ngày.",
        },
      ],
    },
  },
};
