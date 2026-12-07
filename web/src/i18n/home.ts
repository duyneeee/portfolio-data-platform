import type { Language } from "@/i18n/I18nProvider";

export interface HomeDictionary {
  hero: {
    eyebrow: string;
    location: string;
    roleBefore: string;
    roleHighlight: string;
    roleAfter: string;
    intro: string;
    plainSummary: string;
    primaryCta: string;
    stickerTop: string;
    stickerBottom: string;
    secondaryCta: string;
    liveMetricTitle: string;
    liveTestsLabel: string;
    zeroPiiLabel: string;
    pipelineChecking: string;
    pipelineHealthy: string;
    pipelineCached: string;
    lastEventLabel: string;
    justNow: string;
    secondsAgo: string;
    minutesAgo: string;
    hoursAgo: string;
    daysAgo: string;
    readyLabel: string;
    architectureSpecs: string;
    replayIntro: string;
    orbitChips: {
      starSchema: string;
      dbtPass: string;
      zeroPii: string;
    };
  };
  intro: {
    terminalTitle: string;
    shellUser: string;
    heading: string;
    subtitle: string;
    lines: [string, string, string, string];
    enterButton: string;
    skipHint: string;
  };
  aboutSpread: {
    eyebrow: string;
    heading: string;
    hiIm: string;
    displayName: string;
    roleTag: string;
    xrayLabel: string;
    viewProjects: string;
    viewAnalytics: string;
    downloadCv: string;
  };
  folders: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    hoverHint: string;
    items: {
      caseStudies: {
        count: string;
        title: string;
        caption: string;
        previews: [string, string, string];
      };
      dbtModels: {
        count: string;
        title: string;
        caption: string;
        previews: [string, string, string];
      };
      liveTelemetry: {
        title: string;
        captionLoading: string;
        captionLive: string;
        captionCached: string;
        previews: [string, string, string];
      };
    };
  };
  marquee: string[];
  showcase: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    tabs: {
      projects: string;
      stack: string;
      telemetry: string;
    };
    telemetryPanel: {
      title: string;
      subtitle: string;
      cleanEvents: string;
      sessions: string;
      dqPassing: string;
      piiStored: string;
      latencyLabel: string;
      openAnalytics: string;
      openDbtDocs: string;
    };
  };
  featuredProjects: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    viewAll: string;
    liveBadge: string;
    syntheticBadge: string;
    previewSql: string;
    hideSql: string;
    readCaseStudy: string;
    openLiveDashboard: string;
    lineageLabel: string;
  };
  stackMap: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    proofPrefix: string;
  };
  timeline: {
    eyebrow: string;
    heading: string;
    aboutTitle: string;
    principlesTitle: string;
    principles: string[];
    progressionTitle: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    availabilityBadge: string;
    emailLabel: string;
    emailAction: string;
    emailCopyAction: string;
    emailCopied: string;
    linkedinLabel: string;
    linkedinAction: string;
    githubLabel: string;
    githubAction: string;
    cvLabel: string;
    cvAction: string;
  };
}

export const homeCopy: Record<Language, HomeDictionary> = {
  en: {
    hero: {
      eyebrow: "DATA ANALYST → ANALYTICS ENGINEER",
      location: "HO CHI MINH CITY · VIETNAM",
      roleBefore: "Data Analyst →",
      roleHighlight: "Analytics",
      roleAfter: "Engineer",
      intro:
        "Governed Medallion SQL pipelines, 33 automated dbt Core tests, and Star Schema BI models—instrumented live on this portfolio.",
      plainSummary:
        "I turn messy raw numbers from apps and spreadsheets into clean, verified tables and clear dashboards so teams share one source of truth.",
      primaryCta: "Explore Live /analytics",
      stickerTop: "LIVE",
      stickerBottom: "ANALYTICS",
      secondaryCta: "Download CV (PDF)",
      liveMetricTitle: "CLEAN EVENTS",
      liveTestsLabel: "33 DBT TESTS",
      zeroPiiLabel: "ZERO-PII · UTC+7",
      pipelineChecking: "checking pipeline",
      pipelineHealthy: "pipeline healthy",
      pipelineCached: "pipeline cached",
      lastEventLabel: "last event",
      justNow: "just now",
      secondsAgo: "s ago",
      minutesAgo: "m ago",
      hoursAgo: "h ago",
      daysAgo: "d ago",
      readyLabel: "ready",
      architectureSpecs: "Architecture specs",
      replayIntro: "Replay intro",
      orbitChips: {
        starSchema: "STAR SCHEMA · BI",
        dbtPass: "33/33 DBT PASS",
        zeroPii: "0 PII · LIVE",
      },
    },
    intro: {
      terminalTitle: "Portfolio boot terminal",
      shellUser: "tran_duc_duy@analytics-platform ~",
      heading: "TRAN DUC DUY",
      subtitle: "Data Analyst → Analytics Engineer · Live Telemetry Platform",
      lines: [
        "> init portfolio.tran_duc_duy --role=\"Data Analyst -> Analytics Engineer\"",
        "> connect medallion.pipeline [bronze -> silver -> gold] ...... READY",
        "> verify dbt_core_tests (33/33) · zero_pii_contract .......... PASS",
        "> status: insights ready · press [ENTER] to explore",
      ],
      enterButton: "Enter Portfolio",
      skipHint: "Press Enter or Esc to continue",
    },
    aboutSpread: {
      eyebrow: "Profile & Positioning",
      heading: "About Me",
      hiIm: "Hi, I'm",
      displayName: "Tran Duc Duy",
      roleTag: "Data Analyst → Analytics Engineer",
      xrayLabel: "Hover portrait · Live Medallion layer lens",
      viewProjects: "View Projects",
      viewAnalytics: "Live /analytics",
      downloadCv: "Download CV (PDF)",
    },
    folders: {
      eyebrow: "Interactive Artifacts",
      heading: "Open the data platform folders",
      subtitle:
        "Hover each folder to fan out real deliverables, then click to inspect the production SQL, dbt lineage, or live telemetry.",
      hoverHint: "Hover or tap to fan out",
      items: {
        caseStudies: {
          count: "03",
          title: "Case Studies",
          caption: "7-part Medallion, Star Schema & Cohort breakdowns",
          previews: [
            "Portfolio Telemetry",
            "Retail Star Schema",
            "SaaS Cohort BI",
          ],
        },
        dbtModels: {
          count: "33",
          title: "dbt Core Tests",
          caption: "Automated schema, freshness & lineage checks",
          previews: [
            "raw.web_events (RLS)",
            "stg_web_events_clean",
            "mart_agg_daily_kpi",
          ],
        },
        liveTelemetry: {
          title: "Live Clean Events",
          captionLoading: "Querying live Supabase mart views...",
          captionLive: "Near-real-time human events · Zero PII",
          captionCached: "Cached snapshot active · Zero PII",
          previews: [
            "POST /api/events",
            "SHA-256 IP Hash",
            "Session Receipt",
          ],
        },
      },
    },
    marquee: [
      "TRAN DUC DUY",
      "ANALYTICS ENGINEER",
      "MEDALLION SQL",
      "DBT CORE",
      "STAR SCHEMA",
      "LIVE TELEMETRY",
    ],
    showcase: {
      eyebrow: "Portfolio Workbench",
      heading: "Projects, Stack & Live Metrics",
      subtitle:
        "Switch between production case studies, the concrete engineering stack, and live self-instrumented telemetry.",
      tabs: {
        projects: "Case Studies",
        stack: "Architecture Stack",
        telemetry: "Live Telemetry",
      },
      telemetryPanel: {
        title: "Self-Instrumented Portfolio Telemetry",
        subtitle:
          "Every page view and interaction on this site flows through POST /api/events into Supabase Postgres 17 and dbt Core models.",
        cleanEvents: "Clean Events",
        sessions: "Sessions",
        dqPassing: "DQ Passing",
        piiStored: "PII Stored",
        latencyLabel: "Ingest Latency",
        openAnalytics: "Open Full /analytics Studio",
        openDbtDocs: "Open dbt Docs & Lineage",
      },
    },
    featuredProjects: {
      eyebrow: "Featured Case Studies",
      heading: "Data models, contracts & trade-offs",
      subtitle:
        "Inspect the SQL transformations behind each project directly on the cards, or open the full 7-part engineering breakdown.",
      viewAll: "View all 3 case studies",
      liveBadge: "LIVE PLATFORM",
      syntheticBadge: "SYNTHETIC CASE STUDY",
      previewSql: "Preview SQL",
      hideSql: "Hide SQL",
      readCaseStudy: "Read 7-part case study",
      openLiveDashboard: "Open /analytics",
      lineageLabel: "Lineage",
    },
    stackMap: {
      eyebrow: "Architecture Stack Map",
      heading: "Ingest → Transform → Serve",
      subtitle:
        "No arbitrary skill percentage bars—every tool is paired with concrete, inspectable implementation proof.",
      proofPrefix: "Proof:",
    },
    timeline: {
      eyebrow: "Experience & Principles",
      heading: "Bridging BI storytelling and reliable data engineering",
      aboutTitle: "Engineering mindset",
      principlesTitle: "Core operating principles",
      principles: [
        "Push business rules & unit conversions upstream into SQL models—never bury them in ad-hoc spreadsheets.",
        "Assign incremental watermarks (ingested_at) in server UTC and standardize reporting outputs to UTC+7.",
        "Treat data quality assertions and idempotency as first-class schema contracts, not afterthoughts.",
        "Always pair technical models with plain-English KPI definitions so business teams share one truth.",
      ],
      progressionTitle: "DA → AE Timeline",
    },
    contact: {
      eyebrow: "Connect",
      heading: "Open to Data Analyst & Analytics Engineer roles",
      subtitle:
        "Want to walk through the dbt Core models, Medallion SQL, or Star Schema case studies? Reach out directly—every outbound click is logged anonymously on /analytics.",
      availabilityBadge: "Ho Chi Minh City · Hybrid / Remote",
      emailLabel: "Email",
      emailAction: "Send email",
      emailCopyAction: "Copy",
      emailCopied: "Copied!",
      linkedinLabel: "LinkedIn",
      linkedinAction: "Connect on LinkedIn",
      githubLabel: "GitHub",
      githubAction: "Inspect source code",
      cvLabel: "Resume / CV",
      cvAction: "Download CV (PDF)",
    },
  },
  vi: {
    hero: {
      eyebrow: "DATA ANALYST → ANALYTICS ENGINEER",
      location: "TP. HỒ CHÍ MINH · VIỆT NAM",
      roleBefore: "Data Analyst →",
      roleHighlight: "Analytics",
      roleAfter: "Engineer",
      intro:
        "Thiết kế pipeline SQL chuẩn Medallion, 33 kiểm thử dbt Core tự động và mô hình Star Schema BI — vận hành thật ngay trên portfolio này.",
      plainSummary:
        "Tôi biến dữ liệu thô từ ứng dụng và file báo cáo thành các bảng dữ liệu sạch, được kiểm tra tự động và dashboard rõ ràng để mọi bộ phận dùng chung một con số.",
      primaryCta: "Khám phá Live /analytics",
      stickerTop: "LIVE",
      stickerBottom: "ANALYTICS",
      secondaryCta: "Tải CV (PDF)",
      liveMetricTitle: "SỰ KIỆN SẠCH",
      liveTestsLabel: "33 TEST DBT",
      zeroPiiLabel: "ZERO-PII · UTC+7",
      pipelineChecking: "đang kiểm tra pipeline",
      pipelineHealthy: "pipeline ổn định",
      pipelineCached: "đang dùng cache",
      lastEventLabel: "event gần nhất",
      justNow: "vừa xong",
      secondsAgo: "s trước",
      minutesAgo: "m trước",
      hoursAgo: "h trước",
      daysAgo: "d trước",
      readyLabel: "sẵn sàng",
      architectureSpecs: "Đặc tả kiến trúc",
      replayIntro: "Xem lại Intro",
      orbitChips: {
        starSchema: "STAR SCHEMA · BI",
        dbtPass: "33/33 DBT PASS",
        zeroPii: "0 PII · LIVE",
      },
    },
    intro: {
      terminalTitle: "Màn hình khởi động Portfolio",
      shellUser: "tran_duc_duy@analytics-platform ~",
      heading: "TRAN DUC DUY",
      subtitle: "Data Analyst → Analytics Engineer · Nền tảng Telemetry Thực tế",
      lines: [
        "> init portfolio.tran_duc_duy --role=\"Data Analyst -> Analytics Engineer\"",
        "> connect medallion.pipeline [bronze -> silver -> gold] ...... SẴN SÀNG",
        "> verify dbt_core_tests (33/33) · zero_pii_contract .......... ĐẠT",
        "> status: dữ liệu sẵn sàng · nhấn [ENTER] để khám phá",
      ],
      enterButton: "Bước vào",
      skipHint: "Nhấn Enter hoặc Esc để vào trang",
    },
    aboutSpread: {
      eyebrow: "Hồ sơ & Định vị",
      heading: "Về Tôi",
      hiIm: "Xin chào, tôi là",
      displayName: "Trần Đức Duy",
      roleTag: "Data Analyst → Analytics Engineer",
      xrayLabel: "Rê chuột qua ảnh · Soi lớp dữ liệu Medallion",
      viewProjects: "Xem Dự án",
      viewAnalytics: "Live /analytics",
      downloadCv: "Tải CV (PDF)",
    },
    folders: {
      eyebrow: "Tài sản Hệ thống",
      heading: "Mở các thư mục dữ liệu thực tế",
      subtitle:
        "Rê chuột để xem nhanh từng nhóm tài liệu, nhấn vào để kiểm tra SQL vận hành, dbt lineage hoặc telemetry trực tiếp.",
      hoverHint: "Rê chuột hoặc chạm để xòe thẻ",
      items: {
        caseStudies: {
          count: "03",
          title: "Case Study",
          caption: "Phân tích 7 phần về Medallion, Star Schema & Cohort",
          previews: [
            "Portfolio Telemetry",
            "Retail Star Schema",
            "SaaS Cohort BI",
          ],
        },
        dbtModels: {
          count: "33",
          title: "Kiểm thử dbt Core",
          caption: "Kiểm tra schema, độ tươi dữ liệu & lineage tự động",
          previews: [
            "raw.web_events (RLS)",
            "stg_web_events_clean",
            "mart_agg_daily_kpi",
          ],
        },
        liveTelemetry: {
          title: "Sự kiện Sạch Trực tiếp",
          captionLoading: "Đang truy vấn Supabase mart views...",
          captionLive: "Sự kiện người dùng cận thời gian thực · 0 PII",
          captionCached: "Đang dùng snapshot cache · 0 PII",
          previews: [
            "POST /api/events",
            "SHA-256 IP Hash",
            "Biên lai Phiên",
          ],
        },
      },
    },
    marquee: [
      "TRAN DUC DUY",
      "ANALYTICS ENGINEER",
      "MEDALLION SQL",
      "DBT CORE",
      "STAR SCHEMA",
      "LIVE TELEMETRY",
    ],
    showcase: {
      eyebrow: "Không gian Thực hành",
      heading: "Dự án, Công nghệ & Telemetry",
      subtitle:
        "Chuyển đổi giữa Case Study 7 phần, bản đồ công nghệ có bằng chứng thực thi và số liệu vận hành trực tiếp.",
      tabs: {
        projects: "Case Study",
        stack: "Bản đồ Công nghệ",
        telemetry: "Live Telemetry",
      },
      telemetryPanel: {
        title: "Telemetry Tự Thu Thập Của Portfolio",
        subtitle:
          "Mỗi lượt xem trang và thao tác trên web đi qua POST /api/events vào Supabase Postgres 17 và các model dbt Core.",
        cleanEvents: "Sự kiện sạch",
        sessions: "Phiên truy cập",
        dqPassing: "Kiểm tra DQ",
        piiStored: "Trường PII",
        latencyLabel: "Độ trễ Nạp",
        openAnalytics: "Mở Studio /analytics Đầy Đủ",
        openDbtDocs: "Mở dbt Docs & Lineage",
      },
    },
    featuredProjects: {
      eyebrow: "Dự án tiêu biểu",
      heading: "Mô hình dữ liệu, Data Contract & Trade-off",
      subtitle:
        "Xem nhanh đoạn SQL biến đổi ngay trên từng thẻ dự án, hoặc mở trang Case Study 7 phần đầy đủ.",
      viewAll: "Xem tất cả 3 Case Study",
      liveBadge: "HỆ THỐNG CHẠY THẬT",
      syntheticBadge: "CASE STUDY MÔ PHỎNG",
      previewSql: "Xem SQL",
      hideSql: "Ẩn SQL",
      readCaseStudy: "Đọc Case Study 7 phần",
      openLiveDashboard: "Mở /analytics",
      lineageLabel: "Luồng dữ liệu",
    },
    stackMap: {
      eyebrow: "Bản đồ Công nghệ",
      heading: "Thu thập → Biến đổi → Phục vụ",
      subtitle:
        "Không dùng thanh % kỹ năng cảm tính — mỗi công cụ đều đi kèm bằng chứng triển khai cụ thể.",
      proofPrefix: "Bằng chứng:",
    },
    timeline: {
      eyebrow: "Hành trình & Nguyên tắc",
      heading: "Kết nối tư duy phân tích BI với kỹ thuật dữ liệu chuẩn mực",
      aboutTitle: "Tư duy kỹ thuật",
      principlesTitle: "Nguyên tắc làm việc cốt lõi",
      principles: [
        "Đẩy quy tắc nghiệp vụ và quy đổi đơn vị lên tầng SQL dùng chung — không giấu logic trong file Excel rời.",
        "Gắn mốc thời gian watermark (ingested_at) theo server UTC và chuẩn hóa hiển thị báo cáo theo giờ Việt Nam (UTC+7).",
        "Xem kiểm tra chất lượng dữ liệu (DQ) và tính idempotent là hợp đồng bắt buộc ngay từ lúc thiết kế schema.",
        "Luôn đi kèm giải thích định nghĩa KPI bằng ngôn ngữ dễ hiểu để đội ngũ kinh doanh thống nhất một nguồn số liệu.",
      ],
      progressionTitle: "Lộ trình DA → AE",
    },
    contact: {
      eyebrow: "Kết nối",
      heading: "Sẵn sàng cho vị trí Data Analyst & Analytics Engineer",
      subtitle:
        "Bạn muốn trao đổi sâu hơn về dbt Core, Medallion SQL hay các Case Study Star Schema? Hãy liên hệ ngay — mỗi lượt nhấn liên kết đều được ghi nhận ẩn danh trên /analytics.",
      availabilityBadge: "TP. Hồ Chí Minh · Hybrid / Remote",
      emailLabel: "Email",
      emailAction: "Mở email",
      emailCopyAction: "Sao chép",
      emailCopied: "Đã chép!",
      linkedinLabel: "LinkedIn",
      linkedinAction: "Kết nối LinkedIn",
      githubLabel: "GitHub",
      githubAction: "Xem mã nguồn",
      cvLabel: "Hồ sơ / CV",
      cvAction: "Tải CV (PDF)",
    },
  },
};
