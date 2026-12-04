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
  architecture: {
    sectionTitle: string;
    sectionSubtitle: string;
    sendTestEvent: string;
    sendingTestEvent: string;
    testEventSentOk: string;
    testEventDeduplicated: string;
    testEventFailed: string;
    hintClickNode: string;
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
      cleanRows: string;
      sessions: string;
      aggRows: string;
      realtime: string;
      dailyBatch: string;
      healthy: string;
      degraded: string;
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
    overallPass: string;
    overallWarn: string;
    statusPass: string;
    statusWarn: string;
    statusActive: string;
    statusScheduled: string;
    checks: {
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
        detail: string;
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
    avgDuration: {
      label: string;
      hint: string;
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
      eyebrow: "LIVE TELEMETRY OBSERVABILITY",
      title: "Live Portfolio Analytics",
      subtitle:
        "Real-time Medallion telemetry flowing from this browser through POST /api/events into Supabase PostgreSQL views.",
      liveBadge: "LIVE",
      cachedBadge: "cached fallback",
      degradedNotice:
        "Live backend is temporarily unreachable or warming up. Displaying the latest cached snapshot cleanly.",
      refreshLabel: "Refresh",
      refreshingLabel: "Refreshing...",
      lastUpdatedPrefix: "Snapshot",
      neverUpdated: "cold baseline",
    },
    architecture: {
      sectionTitle: "Live Pipeline Architecture",
      sectionSubtitle:
        "Click any stage to inspect its SQL transformation and anonymized sample rows, or fire a live test event end-to-end.",
      sendTestEvent: "Send test event",
      sendingTestEvent: "Sending event...",
      testEventSentOk: "Event accepted (202) and pipeline refreshed.",
      testEventDeduplicated: "Event deduplicated (202) via event_id PK.",
      testEventFailed:
        "Event could not reach Supabase; recorded locally in session receipt.",
      hintClickNode: "Select any node to inspect SQL & samples",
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
          badge: "sendBeacon",
          description:
            "Generates UUID v4 event_id & sessionStorage session_id (no cookies) and dispatches non-blocking telemetry.",
          sqlTitle: "Client Payload Contract (web/src/lib/tracker.ts)",
          sql: `// Emitted by browser on route changes & interactions
{
  "event_id": "crypto.randomUUID()",
  "session_id": "sess_<12-hex>",
  "event_name": "project_click",
  "page_path": "/analytics",
  "target_id": "live-architecture-demo",
  "client_ts": "2026-12-04T12:00:00.000Z"
}`,
        },
        api: {
          title: "/api/events",
          subtitle: "Zod + Rate Limit",
          badge: "server UTC",
          description:
            "Validates 8 KB payload with Zod, applies per-IP sliding-window rate limit (40 req/10s), hashes IP with SHA-256 + salt, and flags crawlers.",
          sqlTitle: "Server Enrichment + RPC Call (web/src/app/api/events/route.ts)",
          sql: `-- Server-only enrichment before Supabase RPC
ip_hash     := SHA256(client_ip || IP_HASH_SALT);
is_bot      := user_agent ~* '(bot|crawl|spider|lighthouse|...)';
ingested_at := NOW() AT TIME ZONE 'UTC';

SELECT public.rpc_ingest_web_event(p_event := enriched_jsonb);`,
        },
        raw: {
          title: "raw.web_events",
          subtitle: "Bronze Append-Only",
          badge: "ON CONFLICT DO NOTHING",
          description:
            "RLS-protected Bronze table storing every valid event with UUID primary key idempotency. Public anon role has zero access.",
          sqlTitle: "Bronze Idempotent Insert (sql/supabase/01_raw.sql & 03_mart.sql)",
          sql: `INSERT INTO raw.web_events (
  event_id, session_id, event_name, page_path,
  target_id, referrer, country_code, device_type,
  ip_hash, is_bot, client_ts, ingested_at, metadata
)
VALUES (...)
ON CONFLICT (event_id) DO NOTHING
RETURNING event_id;`,
        },
        stg: {
          title: "stg.vw_web_events_clean",
          subtitle: "Silver Deduplicated",
          badge: "UTC+7 + no PII",
          description:
            "Deduplicates by event_id, filters out bots and synthetic load tests, normalizes traffic_source, converts timestamps to Asia/Ho_Chi_Minh, and drops ip_hash/user_agent.",
          sqlTitle: "Silver Cleaning View (sql/supabase/02_stg.sql)",
          sql: `SELECT DISTINCT ON (event_id)
  event_id, session_id,
  RIGHT(UPPER(session_id), 4) AS session_tag,
  event_name, page_path, target_id,
  CASE
    WHEN referrer ~* 'linkedin\\.com' THEN 'LinkedIn'
    WHEN referrer ~* 'github\\.com'   THEN 'GitHub'
    WHEN NULLIF(BTRIM(referrer), '') IS NULL THEN 'Direct'
    ELSE 'Other'
  END AS traffic_source,
  (ingested_at AT TIME ZONE 'Asia/Ho_Chi_Minh') AS event_ts_vn
FROM raw.web_events
WHERE is_bot = FALSE
  AND COALESCE((metadata->>'is_load_test')::boolean, FALSE) = FALSE
ORDER BY event_id, ingested_at ASC;`,
        },
        mart: {
          title: "mart.vw_fact_sessions / agg_daily_kpi",
          subtitle: "Gold Analytics Layer",
          badge: "realtime + daily",
          description:
            "Combines realtime sessionization (mart.vw_fact_sessions) with physical daily rollups (mart.agg_daily_kpi) refreshed by GitHub Actions cron.",
          sqlTitle: "Gold Sessionization & Daily Upsert (sql/supabase/03_mart.sql)",
          sql: `-- Realtime session grain
SELECT
  session_id,
  RIGHT(UPPER(session_id), 4) AS session_tag,
  EXTRACT(EPOCH FROM (MAX(ingested_at) - MIN(ingested_at)))::int AS duration_sec,
  BOOL_OR(event_name = 'project_click') AS has_project_click,
  BOOL_OR(event_name = 'cv_download')   AS has_cv_download
FROM stg.vw_web_events_clean
GROUP BY session_id;`,
        },
        charts: {
          title: "Charts & Snapshot",
          subtitle: "GET /api/analytics",
          badge: "s-maxage=30",
          description:
            "Serves anonymized KPIs, Data Quality assertions, and series via service-role RPC with in-memory snapshot fallback.",
          sqlTitle: "Anonymized Snapshot RPC (public.rpc_get_analytics_snapshot)",
          sql: `-- Returns zero PII: only counts, trends, DQ checks & 4-char session_tag
SELECT jsonb_build_object(
  'status', 'healthy',
  'summary', v_summary,
  'data_quality', v_dq,
  'daily_trend', v_daily_trend,
  'samples', jsonb_build_object('raw', v_raw, 'stg', v_stg, 'mart', v_mart)
);`,
        },
      },
      nodeMetrics: {
        eventsFired: "this tab",
        endpointStatus: "status",
        rawRows: "raw rows",
        botsFiltered: "bots filtered",
        cleanRows: "clean rows",
        sessions: "sessions",
        aggRows: "daily rows",
        realtime: "view: realtime",
        dailyBatch: "agg: daily batch",
        healthy: "healthy",
        degraded: "cached",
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
      sectionTitle: "Medallion Layer Inspector",
      sectionSubtitle:
        "Inspect the actual SQL logic and strictly anonymized sample rows across Bronze (raw), Silver (stg), and Gold (mart).",
      tabListLabel: "Medallion data layers",
      tabs: {
        raw: {
          label: "raw.web_events",
          layerTag: "BRONZE",
          grain: "Grain: 1 ingested event (append-only, includes bots)",
          description:
            "Append-only landing table protected by RLS. IP addresses are pre-hashed on the server; API snapshot omits ip_hash and user_agent.",
          sql: `CREATE TABLE IF NOT EXISTS raw.web_events (
  event_id     UUID PRIMARY KEY,
  session_id   TEXT NOT NULL,
  event_name   TEXT NOT NULL CHECK (event_name IN ('page_view','project_click','cv_download','outbound_click')),
  page_path    TEXT NOT NULL,
  target_id    TEXT,
  device_type  TEXT NOT NULL DEFAULT 'unknown',
  ip_hash      TEXT NOT NULL, -- salted SHA-256, never exposed in /api/analytics
  is_bot       BOOLEAN NOT NULL DEFAULT FALSE,
  ingested_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);`,
        },
        stg: {
          label: "stg.vw_web_events_clean",
          layerTag: "SILVER",
          grain: "Grain: 1 deduplicated human event (UTC+7)",
          description:
            "Filters crawlers & load tests, deduplicates by event_id, maps referrer domains to canonical channels, and shifts timestamps to Asia/Ho_Chi_Minh.",
          sql: `CREATE OR REPLACE VIEW stg.vw_web_events_clean AS
SELECT DISTINCT ON (event_id)
  event_id,
  RIGHT(UPPER(session_id), 4) AS session_tag,
  event_name, page_path, target_id,
  CASE
    WHEN referrer IS NULL OR BTRIM(referrer) = '' THEN 'Direct'
    WHEN referrer ~* 'linkedin\\.com' THEN 'LinkedIn'
    WHEN referrer ~* 'github\\.com' THEN 'GitHub'
    WHEN referrer ~* '(facebook\\.com|fb\\.com)' THEN 'Facebook'
    ELSE 'Other'
  END AS traffic_source,
  (ingested_at AT TIME ZONE 'Asia/Ho_Chi_Minh') AS event_ts_vn
FROM raw.web_events
WHERE is_bot = FALSE
  AND LOWER(COALESCE(metadata->>'is_load_test', 'false')) NOT IN ('true','1')
ORDER BY event_id, ingested_at ASC;`,
        },
        mart: {
          label: "mart.vw_fact_sessions",
          layerTag: "GOLD",
          grain: "Grain: 1 visitor session (session_id)",
          description:
            "Session-grain fact view computing session duration, page views, conversion flags (project_click, cv_download), and first-touch attribution.",
          sql: `CREATE OR REPLACE VIEW mart.vw_fact_sessions AS
SELECT
  RIGHT(UPPER(session_id), 4) AS session_tag,
  MIN(event_ts_vn) AS session_start_vn,
  EXTRACT(EPOCH FROM (MAX(ingested_at) - MIN(ingested_at)))::int AS duration_sec,
  COUNT(*) FILTER (WHERE event_name = 'page_view')::int AS page_views,
  BOOL_OR(event_name = 'project_click') AS has_project_click,
  BOOL_OR(event_name = 'cv_download')   AS has_cv_download,
  (ARRAY_AGG(traffic_source ORDER BY ingested_at ASC))[1] AS traffic_source
FROM stg.vw_web_events_clean
GROUP BY session_id;`,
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
      sectionTitle: "Data Quality Assertions",
      sectionSubtitle:
        "Live SQL assertions evaluated by mart.vw_data_quality on every snapshot request.",
      overallPass: "All Integrity Checks Passing",
      overallWarn: "Attention Required",
      statusPass: "PASS",
      statusWarn: "FAIL",
      statusActive: "ACTIVE",
      statusScheduled: "DAILY CRON",
      checks: {
        duplicateIds: {
          label: "Duplicate event_id",
          detail: "COUNT(*) - COUNT(DISTINCT event_id) in raw.web_events (expected 0)",
        },
        nullSessions: {
          label: "Null / Blank session_id",
          detail: "Required session key completeness across raw events (expected 0)",
        },
        invalidEvents: {
          label: "Schema Taxonomy Violations",
          detail: "Events outside the 4-event closed contract (expected 0)",
        },
        botsFiltered: {
          label: "Crawler / Bot Traffic Isolated",
          detail: "Flagged at ingestion and excluded from Silver & Gold analytics",
        },
        dailyAgg: {
          label: "mart.agg_daily_kpi Rollup",
          detail: "Refreshed daily at 00:05 UTC+7 via GitHub Actions cron",
          rowsLabel: "partitioned days",
          lastRunLabel: "last upsert",
          pendingCron: "awaiting first cron run",
        },
      },
    },
    kpis: {
      sectionTitle: "Key Telemetry Metrics",
      totalCleanEvents: {
        label: "Clean Events",
        hint: "Human, deduplicated Silver events",
      },
      totalSessions: {
        label: "Visitor Sessions",
        hint: "Unique anonymized session_id",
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
      avgDuration: {
        label: "Avg Session Duration",
        hint: "Mean span from first to last event",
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
        title: "Daily Page Views & Sessions (UTC+7)",
        subtitle: "Last 30 Vietnam calendar days from mart.vw_fact_web_events",
        seriesViews: "Page Views",
        seriesSessions: "Sessions",
        seriesClicks: "Project Clicks",
        colDate: "Date (UTC+7)",
      },
      trafficSources: {
        title: "Traffic Sources",
        subtitle: "Normalized referrer attribution in Silver layer",
        seriesEvents: "Events",
        seriesSessions: "Sessions",
        colSource: "Source",
      },
      deviceBreakdown: {
        title: "Device Breakdown",
        subtitle: "User-Agent device classification at ingestion",
        seriesEvents: "Events",
        colDevice: "Device",
      },
      funnelAndProjects: {
        title: "Recruiter Funnel & Top Projects",
        subtitle: "Session conversion steps and top clicked project targets",
        funnelTab: "Recruiter Funnel",
        projectsTab: "Top Projects",
        seriesCount: "Sessions",
        seriesClicks: "Clicks",
        colStep: "Funnel Step",
        colProject: "Target ID",
      },
    },
    semanticLayer: {
      sectionTitle: "Metric Definitions (Semantic Layer)",
      sectionSubtitle:
        "Single source of truth for how metrics are computed in SQL views so numbers never drift across surfaces.",
      colMetric: "Metric / Concept",
      colSource: "SQL Origin",
      colDefinition: "Formal Definition",
      rows: [
        {
          metric: "Page View (Visit)",
          source: "mart.vw_fact_web_events",
          definition:
            "One deduplicated human event where event_name = 'page_view', excluding bots and synthetic load tests.",
        },
        {
          metric: "Visitor Session",
          source: "mart.vw_fact_sessions",
          definition:
            "Grouped by tab-scoped sessionStorage session_id; duration equals MAX(ingested_at) - MIN(ingested_at).",
        },
        {
          metric: "Bot & Noise Exclusion",
          source: "stg.vw_web_events_clean",
          definition:
            "Excludes known crawler User-Agents, empty UAs, and test flags (is_load_test / is_test) while keeping raw auditability.",
        },
        {
          metric: "Recruiter Conversion Funnel",
          source: "mart.vw_fact_sessions",
          definition:
            "Tracks session progression: Sessions -> Project Click -> CV Download -> Outbound Contact.",
        },
        {
          metric: "VN Timezone (UTC+7)",
          source: "stg.vw_web_events_clean",
          definition:
            "All calendar day rollups convert server UTC ingested_at via AT TIME ZONE 'Asia/Ho_Chi_Minh'.",
        },
      ],
    },
    privacyFooter: {
      title: "Privacy-First & Anti-Noise Architecture",
      subtitle:
        "Designed for full observability without invasive tracking or PII exposure.",
      items: [
        {
          title: "Anonymous Session ID",
          detail:
            "Stored only in ephemeral tab sessionStorage; cleared when the tab closes. No cross-site cookies.",
        },
        {
          title: "Salted SHA-256 IP Hash",
          detail:
            "Client IP is hashed server-side with a private secret salt strictly for in-memory rate limiting; raw IP is never stored.",
        },
        {
          title: "Edge Guardrails",
          detail:
            "8 KB max payload, strict Zod whitelist validation, and sliding-window rate limiting (40 req / 10s per hashed IP).",
        },
        {
          title: "Row-Level Security",
          detail:
            "raw, stg, and mart schemas revoke all permissions from PUBLIC and anon; Next.js reads anonymized JSON only via service-role RPC.",
        },
      ],
    },
  },
  vi: {
    header: {
      eyebrow: "GIÁM SÁT TELEMETRY TRỰC TIẾP",
      title: "Live Portfolio Analytics",
      subtitle:
        "Luồng dữ liệu Medallion thời gian thực từ trình duyệt qua POST /api/events vào các view Supabase PostgreSQL.",
      liveBadge: "LIVE",
      cachedBadge: "dữ liệu cache",
      degradedNotice:
        "Backend tạm thời chậm hoặc chưa kết nối được. Hệ thống đang hiển thị bản snapshot cache gần nhất.",
      refreshLabel: "Làm mới",
      refreshingLabel: "Đang tải...",
      lastUpdatedPrefix: "Snapshot",
      neverUpdated: "dữ liệu nền",
    },
    architecture: {
      sectionTitle: "Kiến trúc Pipeline Trực tiếp",
      sectionSubtitle:
        "Bấm vào từng nút để xem SQL biến đổi và dòng mẫu đã ẩn danh, hoặc gửi một sự kiện thử chạy xuyên suốt hệ thống.",
      sendTestEvent: "Gửi một event thử",
      sendingTestEvent: "Đang gửi event...",
      testEventSentOk: "Event đã được ghi nhận (202) và cập nhật số liệu.",
      testEventDeduplicated: "Event được chống trùng (202) qua khóa chính event_id.",
      testEventFailed:
        "Không thể kết nối Supabase; sự kiện đã được ghi nhận tại biên lai phiên.",
      hintClickNode: "Chọn từng nút để xem SQL & dữ liệu mẫu",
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
          badge: "sendBeacon",
          description:
            "Tạo UUID v4 event_id & session_id trong sessionStorage (không dùng cookie) và gửi telemetry không chặn UI.",
          sqlTitle: "Cấu trúc Payload Client (web/src/lib/tracker.ts)",
          sql: `// Gửi tự động khi chuyển trang hoặc tương tác
{
  "event_id": "crypto.randomUUID()",
  "session_id": "sess_<12-hex>",
  "event_name": "project_click",
  "page_path": "/analytics",
  "target_id": "live-architecture-demo",
  "client_ts": "2026-12-04T12:00:00.000Z"
}`,
        },
        api: {
          title: "/api/events",
          subtitle: "Zod + Rate Limit",
          badge: "server UTC",
          description:
            "Kiểm tra giới hạn 8 KB bằng Zod, giới hạn tần suất theo IP (40 req/10s), băm IP bằng SHA-256 + salt và gắn cờ bot.",
          sqlTitle: "Làm giàu phía Server & Gọi RPC (web/src/app/api/events/route.ts)",
          sql: `-- Xử lý phía server trước khi gọi Supabase RPC
ip_hash     := SHA256(client_ip || IP_HASH_SALT);
is_bot      := user_agent ~* '(bot|crawl|spider|lighthouse|...)';
ingested_at := NOW() AT TIME ZONE 'UTC';

SELECT public.rpc_ingest_web_event(p_event := enriched_jsonb);`,
        },
        raw: {
          title: "raw.web_events",
          subtitle: "Bronze Append-Only",
          badge: "ON CONFLICT DO NOTHING",
          description:
            "Bảng Bronze bảo vệ bởi RLS, lưu mọi sự kiện hợp lệ với khóa chính UUID chống trùng lặp. Role anon bị chặn hoàn toàn.",
          sqlTitle: "Ghi Idempotent tầng Bronze (sql/supabase/01_raw.sql & 03_mart.sql)",
          sql: `INSERT INTO raw.web_events (
  event_id, session_id, event_name, page_path,
  target_id, referrer, country_code, device_type,
  ip_hash, is_bot, client_ts, ingested_at, metadata
)
VALUES (...)
ON CONFLICT (event_id) DO NOTHING
RETURNING event_id;`,
        },
        stg: {
          title: "stg.vw_web_events_clean",
          subtitle: "Silver Đã làm sạch",
          badge: "UTC+7 + không PII",
          description:
            "Khử trùng theo event_id, lọc bot & load test, chuẩn hóa nguồn truy cập, quy đổi múi giờ Asia/Ho_Chi_Minh và loại bỏ ip_hash/user_agent.",
          sqlTitle: "View làm sạch tầng Silver (sql/supabase/02_stg.sql)",
          sql: `SELECT DISTINCT ON (event_id)
  event_id, session_id,
  RIGHT(UPPER(session_id), 4) AS session_tag,
  event_name, page_path, target_id,
  CASE
    WHEN referrer ~* 'linkedin\\.com' THEN 'LinkedIn'
    WHEN referrer ~* 'github\\.com'   THEN 'GitHub'
    WHEN NULLIF(BTRIM(referrer), '') IS NULL THEN 'Direct'
    ELSE 'Other'
  END AS traffic_source,
  (ingested_at AT TIME ZONE 'Asia/Ho_Chi_Minh') AS event_ts_vn
FROM raw.web_events
WHERE is_bot = FALSE
  AND COALESCE((metadata->>'is_load_test')::boolean, FALSE) = FALSE
ORDER BY event_id, ingested_at ASC;`,
        },
        mart: {
          title: "mart.vw_fact_sessions / agg_daily_kpi",
          subtitle: "Gold Phục vụ BI",
          badge: "realtime + daily",
          description:
            "Kết hợp tổng hợp phiên theo thời gian thực (mart.vw_fact_sessions) và bảng tổng hợp ngày vật lý (mart.agg_daily_kpi) chạy qua GitHub Actions cron.",
          sqlTitle: "Phiên làm việc & Upsert ngày tầng Gold (sql/supabase/03_mart.sql)",
          sql: `-- Grain cấp phiên truy cập
SELECT
  session_id,
  RIGHT(UPPER(session_id), 4) AS session_tag,
  EXTRACT(EPOCH FROM (MAX(ingested_at) - MIN(ingested_at)))::int AS duration_sec,
  BOOL_OR(event_name = 'project_click') AS has_project_click,
  BOOL_OR(event_name = 'cv_download')   AS has_cv_download
FROM stg.vw_web_events_clean
GROUP BY session_id;`,
        },
        charts: {
          title: "Biểu đồ & Snapshot",
          subtitle: "GET /api/analytics",
          badge: "s-maxage=30",
          description:
            "Trả về KPI, kiểm tra Data Quality và chuỗi thời gian đã ẩn danh qua RPC quyền service_role kèm bộ nhớ đệm dự phòng.",
          sqlTitle: "RPC Snapshot ẩn danh (public.rpc_get_analytics_snapshot)",
          sql: `-- Không trả PII: chỉ trả tổng hợp, xu hướng, DQ & 4 ký tự cuối session_tag
SELECT jsonb_build_object(
  'status', 'healthy',
  'summary', v_summary,
  'data_quality', v_dq,
  'daily_trend', v_daily_trend,
  'samples', jsonb_build_object('raw', v_raw, 'stg', v_stg, 'mart', v_mart)
);`,
        },
      },
      nodeMetrics: {
        eventsFired: "tab này",
        endpointStatus: "trạng thái",
        rawRows: "dòng raw",
        botsFiltered: "bot đã lọc",
        cleanRows: "dòng sạch",
        sessions: "phiên",
        aggRows: "ngày tổng hợp",
        realtime: "view: realtime",
        dailyBatch: "agg: batch ngày",
        healthy: "ổn định",
        degraded: "cache",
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
      sectionTitle: "Trình kiểm tra các tầng Medallion",
      sectionSubtitle:
        "Đối chiếu trực tiếp câu lệnh SQL và các dòng dữ liệu mẫu đã ẩn danh hoàn toàn qua 3 tầng Bronze (raw), Silver (stg), Gold (mart).",
      tabListLabel: "Các tầng dữ liệu Medallion",
      tabs: {
        raw: {
          label: "raw.web_events",
          layerTag: "BRONZE",
          grain: "Grain: 1 sự kiện đầu vào (append-only, gồm cả bot)",
          description:
            "Bảng gốc chỉ thêm mới được bảo vệ bởi RLS. IP đã băm trên server; API không bao giờ trả ra ip_hash hoặc user_agent.",
          sql: `CREATE TABLE IF NOT EXISTS raw.web_events (
  event_id     UUID PRIMARY KEY,
  session_id   TEXT NOT NULL,
  event_name   TEXT NOT NULL CHECK (event_name IN ('page_view','project_click','cv_download','outbound_click')),
  page_path    TEXT NOT NULL,
  target_id    TEXT,
  device_type  TEXT NOT NULL DEFAULT 'unknown',
  ip_hash      TEXT NOT NULL, -- salted SHA-256, không bao giờ trả qua API
  is_bot       BOOLEAN NOT NULL DEFAULT FALSE,
  ingested_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);`,
        },
        stg: {
          label: "stg.vw_web_events_clean",
          layerTag: "SILVER",
          grain: "Grain: 1 sự kiện người dùng đã khử trùng (UTC+7)",
          description:
            "Loại bỏ bot và dữ liệu test tải, khử trùng theo event_id, chuẩn hóa nguồn truy cập và chuyển giờ sang Asia/Ho_Chi_Minh.",
          sql: `CREATE OR REPLACE VIEW stg.vw_web_events_clean AS
SELECT DISTINCT ON (event_id)
  event_id,
  RIGHT(UPPER(session_id), 4) AS session_tag,
  event_name, page_path, target_id,
  CASE
    WHEN referrer IS NULL OR BTRIM(referrer) = '' THEN 'Direct'
    WHEN referrer ~* 'linkedin\\.com' THEN 'LinkedIn'
    WHEN referrer ~* 'github\\.com' THEN 'GitHub'
    WHEN referrer ~* '(facebook\\.com|fb\\.com)' THEN 'Facebook'
    ELSE 'Other'
  END AS traffic_source,
  (ingested_at AT TIME ZONE 'Asia/Ho_Chi_Minh') AS event_ts_vn
FROM raw.web_events
WHERE is_bot = FALSE
  AND LOWER(COALESCE(metadata->>'is_load_test', 'false')) NOT IN ('true','1')
ORDER BY event_id, ingested_at ASC;`,
        },
        mart: {
          label: "mart.vw_fact_sessions",
          layerTag: "GOLD",
          grain: "Grain: 1 phiên truy cập (session_id)",
          description:
            "Bảng sự kiện cấp phiên tính thời lượng ở lại, số lượt xem, cờ chuyển đổi (project_click, cv_download) và nguồn chạm đầu tiên.",
          sql: `CREATE OR REPLACE VIEW mart.vw_fact_sessions AS
SELECT
  RIGHT(UPPER(session_id), 4) AS session_tag,
  MIN(event_ts_vn) AS session_start_vn,
  EXTRACT(EPOCH FROM (MAX(ingested_at) - MIN(ingested_at)))::int AS duration_sec,
  COUNT(*) FILTER (WHERE event_name = 'page_view')::int AS page_views,
  BOOL_OR(event_name = 'project_click') AS has_project_click,
  BOOL_OR(event_name = 'cv_download')   AS has_cv_download,
  (ARRAY_AGG(traffic_source ORDER BY ingested_at ASC))[1] AS traffic_source
FROM stg.vw_web_events_clean
GROUP BY session_id;`,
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
      sectionTitle: "Kiểm tra Chất lượng Dữ liệu (Data Quality)",
      sectionSubtitle:
        "Các quy tắc kiểm định SQL chạy trực tiếp trên mart.vw_data_quality mỗi lần tải snapshot.",
      overallPass: "Tất cả kiểm tra đều đạt",
      overallWarn: "Cần chú ý",
      statusPass: "ĐẠT",
      statusWarn: "LỖI",
      statusActive: "ĐANG BẬT",
      statusScheduled: "CRON NGÀY",
      checks: {
        duplicateIds: {
          label: "Trùng lặp event_id",
          detail: "COUNT(*) - COUNT(DISTINCT event_id) trong raw.web_events (kỳ vọng 0)",
        },
        nullSessions: {
          label: "Thiếu / Rỗng session_id",
          detail: "Đảm bảo 100% sự kiện đầu vào có khóa phiên hợp lệ (kỳ vọng 0)",
        },
        invalidEvents: {
          label: "Vi phạm danh mục Event",
          detail: "Sự kiện nằm ngoài 4 loại trong Data Contract (kỳ vọng 0)",
        },
        botsFiltered: {
          label: "Bot / Crawler đã tách lọc",
          detail: "Gắn cờ ngay khi nạp và loại khỏi tầng Silver & Gold",
        },
        dailyAgg: {
          label: "Bảng tổng hợp mart.agg_daily_kpi",
          detail: "Cập nhật định kỳ lúc 00:05 UTC+7 qua GitHub Actions",
          rowsLabel: "ngày đã tổng hợp",
          lastRunLabel: "chạy gần nhất",
          pendingCron: "chờ lượt cron đầu tiên",
        },
      },
    },
    kpis: {
      sectionTitle: "Chỉ số Telemetry Trọng tâm",
      totalCleanEvents: {
        label: "Sự kiện Sạch",
        hint: "Sự kiện người dùng đã khử trùng (Silver)",
      },
      totalSessions: {
        label: "Phiên Truy cập",
        hint: "Số session_id ẩn danh duy nhất",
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
      avgDuration: {
        label: "Thời lượng Phiên TB",
        hint: "Khoảng cách từ sự kiện đầu đến cuối",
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
        seriesSessions: "Phiên",
        seriesClicks: "Click Dự án",
        colDate: "Ngày (UTC+7)",
      },
      trafficSources: {
        title: "Nguồn Truy cập",
        subtitle: "Chuẩn hóa từ referrer ở tầng Silver",
        seriesEvents: "Sự kiện",
        seriesSessions: "Phiên",
        colSource: "Nguồn",
      },
      deviceBreakdown: {
        title: "Phân bổ Thiết bị",
        subtitle: "Phân loại từ User-Agent tại cổng tiếp nhận",
        seriesEvents: "Sự kiện",
        colDevice: "Thiết bị",
      },
      funnelAndProjects: {
        title: "Phễu Nhà tuyển dụng & Dự án Nổi bật",
        subtitle: "Tỷ lệ chuyển đổi theo phiên và các mục tiêu được bấm nhiều nhất",
        funnelTab: "Phễu Chuyển đổi",
        projectsTab: "Top Dự án",
        seriesCount: "Số phiên",
        seriesClicks: "Lượt click",
        colStep: "Bước phễu",
        colProject: "Target ID",
      },
    },
    semanticLayer: {
      sectionTitle: "Định nghĩa Chỉ số (Semantic Layer)",
      sectionSubtitle:
        "Chuẩn hóa công thức ngay trong SQL views để các chỉ số luôn nhất quán trên mọi màn hình.",
      colMetric: "Chỉ số / Khái niệm",
      colSource: "Nguồn SQL",
      colDefinition: "Định nghĩa Chuẩn",
      rows: [
        {
          metric: "Page View (Lượt xem)",
          source: "mart.vw_fact_web_events",
          definition:
            "Một sự kiện người dùng đã khử trùng có event_name = 'page_view', đã loại bot và dữ liệu test.",
        },
        {
          metric: "Visitor Session (Phiên)",
          source: "mart.vw_fact_sessions",
          definition:
            "Nhóm theo session_id trong sessionStorage của tab; thời lượng = MAX(ingested_at) - MIN(ingested_at).",
        },
        {
          metric: "Loại trừ Bot & Nhiễu",
          source: "stg.vw_web_events_clean",
          definition:
            "Loại trừ crawler User-Agent, UA rỗng và cờ test (is_load_test / is_test) nhưng vẫn giữ log kiểm toán ở raw.",
        },
        {
          metric: "Phễu Nhà tuyển dụng",
          source: "mart.vw_fact_sessions",
          definition:
            "Theo dõi hành trình theo phiên: Truy cập -> Click Dự án -> Tải CV -> Liên hệ ngoài.",
        },
        {
          metric: "Múi giờ Việt Nam (UTC+7)",
          source: "stg.vw_web_events_clean",
          definition:
            "Mọi mốc ngày đều chuyển từ ingested_at UTC sang AT TIME ZONE 'Asia/Ho_Chi_Minh'.",
        },
      ],
    },
    privacyFooter: {
      title: "Kiến trúc Bảo vệ Riêng tư & Chống nhiễu",
      subtitle:
        "Quan sát đầy đủ luồng dữ liệu mà không theo dõi định danh hay lưu thông tin nhạy cảm (PII).",
      items: [
        {
          title: "Session ID Ẩn danh",
          detail:
            "Chỉ lưu tạm trong sessionStorage của tab hiện tại, tự xóa khi đóng tab. Không dùng cookie theo dõi.",
        },
        {
          title: "Băm IP bằng Salted SHA-256",
          detail:
            "IP được băm một chiều cùng chuỗi bí mật trên server để giới hạn tần suất; IP gốc không bao giờ được lưu.",
        },
        {
          title: "Kiểm soát tại Cổng API",
          detail:
            "Giới hạn payload 8 KB, kiểm tra whitelist chặt chẽ bằng Zod và rate limit 40 yêu cầu / 10 giây theo IP đã băm.",
        },
        {
          title: "Bảo mật Row-Level Security",
          detail:
            "Các schema raw, stg, mart thu hồi toàn bộ quyền của PUBLIC và anon; web chỉ đọc JSON ẩn danh qua service-role RPC.",
        },
      ],
    },
  },
};
